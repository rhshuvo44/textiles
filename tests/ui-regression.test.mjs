import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createReadStream, existsSync } from "node:fs";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { after, before } from "node:test";

const outDir = path.resolve(import.meta.dirname, "..", "out");

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findBrowser() {
  if (!process.env.CI_BROWSER_TESTS_DISABLED) {
    const candidates = [
      process.env.CHROME_PATH,
      process.env.BROWSER_PATH,
    ].filter(Boolean);

    if (process.platform === "win32") {
      const roots = [
        process.env.PROGRAMFILES,
        process.env["PROGRAMFILES(X86)"],
        process.env.LOCALAPPDATA,
      ].filter(Boolean);
      for (const root of roots) {
        candidates.push(
          path.join(root, "Google", "Chrome", "Application", "chrome.exe"),
          path.join(root, "Microsoft", "Edge", "Application", "msedge.exe"),
        );
      }
    } else if (process.platform === "darwin") {
      candidates.push(
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
      );
    } else {
      candidates.push(
        "/usr/bin/google-chrome",
        "/usr/bin/google-chrome-stable",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
        "/usr/bin/microsoft-edge",
      );
    }

    return candidates.find((candidate) => existsSync(candidate)) ?? null;
  }
  return null;
}

const browserPath = findBrowser();
const skipReason = browserPath
  ? undefined
  : "No Chrome/Edge/Chromium executable found; set CHROME_PATH to run browser regression tests.";

let server;
let baseUrl;
let browserProcess;
let cdp;
let userDataDir;

class CdpClient {
  constructor(webSocketUrl) {
    this.webSocketUrl = webSocketUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    this.socket = new WebSocket(this.webSocketUrl);
    await new Promise((resolve, reject) => {
      const onOpen = () => {
        cleanup();
        resolve();
      };
      const onError = () => {
        cleanup();
        reject(new Error("Failed to connect to browser DevTools WebSocket"));
      };
      const cleanup = () => {
        this.socket.removeEventListener("open", onOpen);
        this.socket.removeEventListener("error", onError);
      };
      this.socket.addEventListener("open", onOpen);
      this.socket.addEventListener("error", onError);
    });

    this.socket.addEventListener("message", (event) => {
      const raw =
        typeof event.data === "string"
          ? event.data
          : Buffer.from(event.data).toString("utf8");
      const message = JSON.parse(raw);

      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) {
          pending.reject(
            new Error(
              `${message.error.message} (${message.error.code ?? "CDP error"})`,
            ),
          );
        } else {
          pending.resolve(message.result);
        }
        return;
      }

      if (message.method) {
        const handlers = this.listeners.get(message.method);
        if (handlers) {
          for (const handler of [...handlers]) handler(message.params);
        }
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, handler) {
    if (!this.listeners.has(method)) this.listeners.set(method, new Set());
    this.listeners.get(method).add(handler);
    return () => this.listeners.get(method)?.delete(handler);
  }

  waitForEvent(method, timeout = 10000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        off();
        reject(new Error(`Timed out waiting for ${method}`));
      }, timeout);
      const off = this.on(method, (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      });
    });
  }

  close() {
    try {
      this.socket?.close();
    } catch {
      // Ignore socket close failures during teardown.
    }
  }
}

async function startStaticServer() {
  assert.ok(
    existsSync(path.join(outDir, "index.html")),
    'Static export output not found in "out/". Run "npm run build" before "npm test".',
  );

  server = http.createServer(async (request, response) => {
    try {
      const requestUrl = new URL(request.url ?? "/", "http://127.0.0.1");
      const pathname = decodeURIComponent(requestUrl.pathname);
      const relativePath = pathname.replace(/^\/+/, "");
      let filePath = path.resolve(outDir, relativePath);

      if (filePath !== outDir && !filePath.startsWith(`${outDir}${path.sep}`)) {
        response.writeHead(403);
        response.end("Forbidden");
        return;
      }

      let fileStats = await stat(filePath).catch(() => null);
      if (fileStats?.isDirectory()) {
        filePath = path.join(filePath, "index.html");
        fileStats = await stat(filePath).catch(() => null);
      }

      if (!fileStats?.isFile()) {
        response.writeHead(404, {
          "content-type": "text/plain; charset=utf-8",
        });
        response.end("Not found");
        return;
      }

      response.writeHead(200, {
        "content-type":
          MIME_TYPES[path.extname(filePath).toLowerCase()] ??
          "application/octet-stream",
        "cache-control": "no-store",
      });
      createReadStream(filePath).pipe(response);
    } catch {
      response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      response.end("Internal test server error");
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
}

async function launchBrowser() {
  if (!browserPath) throw new Error(skipReason);
  userDataDir = await mkdtemp(path.join(tmpdir(), "textiles-ui-"));
  browserProcess = spawn(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-component-update",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  let stderr = "";
  browserProcess.stderr.on("data", (chunk) => {
    stderr = `${stderr}${chunk.toString()}`.slice(-4000);
  });

  const portFile = path.join(userDataDir, "DevToolsActivePort");
  const deadline = Date.now() + 15000;
  let port;

  while (Date.now() < deadline) {
    if (browserProcess.exitCode !== null) {
      throw new Error(
        `Browser exited early with code ${browserProcess.exitCode}: ${stderr}`,
      );
    }
    if (existsSync(portFile)) {
      const lines = (await readFile(portFile, "utf8")).trim().split(/\r?\n/);
      const parsedPort = Number(lines[0]);
      if (Number.isInteger(parsedPort) && parsedPort > 0) {
        port = parsedPort;
        break;
      }
    }
    await sleep(100);
  }

  if (!port) {
    throw new Error(`Browser did not expose a DevTools port. ${stderr}`);
  }

  let target;
  const targetDeadline = Date.now() + 5000;
  while (Date.now() < targetDeadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      target = targets.find(
        (entry) => entry.type === "page" && entry.webSocketDebuggerUrl,
      );
      if (target) break;
    } catch {
      // DevTools endpoint may still be starting.
    }
    await sleep(100);
  }

  if (!target) throw new Error("Browser did not expose a page target");

  cdp = new CdpClient(target.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Network.enable");
  await cdp.send("Network.setBlockedURLs", {
    urls: [
      "https://www.google.com/*",
      "https://maps.googleapis.com/*",
      "https://fonts.googleapis.com/*",
      "https://fonts.gstatic.com/*",
      "https://api.emailjs.com/*",
    ],
  });
}

async function ensureBrowser() {
  if (!cdp) await launchBrowser();
}

async function evaluate(expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (result.exceptionDetails) {
    throw new Error(
      result.exceptionDetails.exception?.description ??
        result.exceptionDetails.text ??
        "Browser evaluation failed",
    );
  }
  return result.result.value;
}

async function waitFor(expression, label = expression, timeout = 7000) {
  const deadline = Date.now() + timeout;
  let lastError;
  while (Date.now() < deadline) {
    try {
      if (await evaluate(expression)) return;
    } catch (error) {
      lastError = error;
    }
    await sleep(60);
  }
  throw new Error(
    `Timed out waiting for ${label}${lastError ? ` (${lastError.message})` : ""}`,
  );
}

async function setViewport(width, height, mobile = false) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
  });
}

async function navigate(pathname) {
  const loadEvent = cdp
    .waitForEvent("Page.loadEventFired", 10000)
    .catch(() => null);
  await cdp.send("Page.navigate", { url: `${baseUrl}${pathname}` });
  await loadEvent;
  await waitFor(
    "document.readyState === 'complete'",
    `document ready on ${pathname}`,
    10000,
  );
  await sleep(200);
}

async function click(selector) {
  const clicked = await evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return false;
    if (typeof element.focus === "function") element.focus();
    element.click();
    return true;
  })()`);
  if (!clicked) throw new Error(`Element not found for click: ${selector}`);
}

async function clickUntil(selector, predicate, label, timeout = 7000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    try {
      if (await evaluate(predicate)) return;
      if (
        await evaluate(
          `Boolean(document.querySelector(${JSON.stringify(selector)}))`,
        )
      ) {
        await click(selector);
      }
    } catch {
      // Retry until the element exists and has hydrated.
    }
    await sleep(120);
  }
  throw new Error(`Timed out clicking ${selector} until ${label}`);
}

async function setInput(selector, value) {
  const ok = await evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return false;
    const prototype = element instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value").set;
    setter.call(element, ${JSON.stringify(value)});
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
  assert.equal(ok, true, `Input not found: ${selector}`);
}

async function selectFirstRealOption(selector) {
  const selected = await evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return false;
    const option = Array.from(element.options).find((candidate) => candidate.value);
    if (!option) return false;
    const setter = Object.getOwnPropertyDescriptor(
      HTMLSelectElement.prototype,
      "value"
    ).set;
    setter.call(element, option.value);
    element.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
  assert.equal(selected, true, `Select with option not found: ${selector}`);
}

async function dismissToastsIfAny() {
  await evaluate(
    `document.querySelectorAll(".Toastify__toast").forEach((toast) => toast.remove())`,
  );
}

before(async () => {
  await startStaticServer();
});

after(async () => {
  cdp?.close();
  if (browserProcess && browserProcess.exitCode === null) {
    browserProcess.kill();
    await Promise.race([
      new Promise((resolve) => browserProcess.once("exit", resolve)),
      sleep(3000),
    ]);
  }
  if (userDataDir) {
    await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test(
  "mobile navigation opens, closes on Escape, and closes after navigating",
  { timeout: 30000, ...(skipReason ? { skip: skipReason } : {}) },
  async () => {
    await ensureBrowser();
    await setViewport(390, 844, true);
    await navigate("/");

    const toggle =
      'button[aria-label="Open navigation menu"], button[aria-label="Close navigation menu"]';
    await waitFor(
      `document.querySelector(${JSON.stringify(toggle)})?.getAttribute("aria-expanded") === "false"`,
      "mobile menu initially closed",
    );

    await clickUntil(
      toggle,
      `document.querySelector(${JSON.stringify(toggle)})?.getAttribute("aria-expanded") === "true"`,
      "mobile menu opens",
    );
    await waitFor(
      `getComputedStyle(document.querySelector("#mobile-navigation")).display !== "none"`,
      "mobile menu visible",
    );

    await evaluate(
      `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`,
    );
    await waitFor(
      `document.querySelector(${JSON.stringify(toggle)})?.getAttribute("aria-expanded") === "false"`,
      "mobile menu closes on Escape",
    );

    await clickUntil(
      toggle,
      `document.querySelector(${JSON.stringify(toggle)})?.getAttribute("aria-expanded") === "true"`,
      "mobile menu reopens",
    );
    await click('#mobile-navigation a[href="/about/"]');
    await waitFor(`location.pathname === "/about/"`, "navigation to /about/");
    await waitFor(
      `document.querySelector(${JSON.stringify(toggle)})?.getAttribute("aria-expanded") === "false"`,
      "mobile menu closes after navigation",
    );
    await waitFor(
      `document.querySelector('#mobile-navigation a[href="/about/"]')?.getAttribute("aria-current") === "page"`,
      "active mobile navigation link",
    );
  },
);

test(
  "theme preference toggles, persists across reload, and survives navigation",
  { timeout: 30000, ...(skipReason ? { skip: skipReason } : {}) },
  async () => {
    await ensureBrowser();
    await setViewport(1280, 900);
    await navigate("/");
    await evaluate(`localStorage.removeItem("theme")`);
    await navigate("/");

    const themeToggle = 'button[aria-label^="Switch to"]';
    await waitFor(
      `Boolean(document.querySelector(${JSON.stringify(themeToggle)}))`,
      "theme toggle present",
    );
    const initialTheme = await evaluate(
      `document.documentElement.getAttribute("data-theme")`,
    );
    const nextTheme = initialTheme === "dark" ? "light" : "dark";

    await clickUntil(
      themeToggle,
      `document.documentElement.getAttribute("data-theme") === ${JSON.stringify(nextTheme)}`,
      "theme toggles",
    );
    assert.equal(
      await evaluate(`localStorage.getItem("theme")`),
      nextTheme,
      "toggled theme should be stored in localStorage",
    );

    await navigate("/");
    assert.equal(
      await evaluate(`document.documentElement.getAttribute("data-theme")`),
      nextTheme,
      "theme should persist after reload",
    );

    await navigate("/about/");
    assert.equal(
      await evaluate(`document.documentElement.getAttribute("data-theme")`),
      nextTheme,
      "theme should persist on another route",
    );
    await evaluate(`localStorage.removeItem("theme")`);
  },
);

test(
  "gallery modal opens, switches thumbnails, closes on Escape, and restores focus",
  { timeout: 30000, ...(skipReason ? { skip: skipReason } : {}) },
  async () => {
    await ensureBrowser();
    await setViewport(1280, 900);
    await navigate("/gallery/cargo-pant/");

    const triggerSelector = 'button[aria-haspopup="dialog"]';
    await waitFor(
      `Boolean(document.querySelector(${JSON.stringify(triggerSelector)}))`,
      "gallery trigger present",
    );
    await clickUntil(
      triggerSelector,
      `Boolean(document.querySelector('[role="dialog"]'))`,
      "gallery modal opens",
    );
    await waitFor(
      `document.body.style.overflow === "hidden"`,
      "body scroll locked while modal open",
    );
    assert.match(
      await evaluate(
        `document.querySelector('[role="dialog"]').getAttribute("aria-label")`,
      ),
      /image gallery/,
    );

    const thumbnails = await evaluate(
      `document.querySelectorAll('[role="dialog"] button[aria-pressed]').length`,
    );
    assert.ok(thumbnails >= 2, "Expected at least two gallery thumbnails");
    const firstImageBefore = await evaluate(
      `document.querySelector('[role="dialog"] img').getAttribute("src")`,
    );
    await evaluate(
      `document.querySelectorAll('[role="dialog"] button[aria-pressed]')[1].click()`,
    );
    await waitFor(
      `document.querySelectorAll('[role="dialog"] button[aria-pressed]')[1].getAttribute("aria-pressed") === "true"`,
      "second thumbnail selected",
    );
    const firstImageAfter = await evaluate(
      `document.querySelector('[role="dialog"] img').getAttribute("src")`,
    );
    assert.notEqual(
      firstImageAfter,
      firstImageBefore,
      "Main gallery image should change after thumbnail selection",
    );

    await evaluate(
      `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`,
    );
    await waitFor(
      `!document.querySelector('[role="dialog"]')`,
      "gallery modal closes on Escape",
    );
    await waitFor(
      `document.body.style.overflow === ""`,
      "body scroll restored after Escape",
    );
    await waitFor(
      `document.activeElement?.getAttribute("aria-haspopup") === "dialog"`,
      "focus returns to gallery trigger",
    );

    await clickUntil(
      triggerSelector,
      `Boolean(document.querySelector('[role="dialog"]'))`,
      "gallery modal reopens",
    );
    await click('[role="dialog"] button[aria-label="Close dialog"]');
    await waitFor(
      `!document.querySelector('[role="dialog"]')`,
      "gallery modal closes via close button",
    );
  },
);

test(
  "contact form shows validation errors without sending email",
  { timeout: 30000, ...(skipReason ? { skip: skipReason } : {}) },
  async () => {
    await ensureBrowser();
    await setViewport(1280, 900);
    await navigate("/contact/");
    await dismissToastsIfAny();

    const form = 'form[aria-label="Contact form"]';
    const submit = `${form} button[type="submit"]`;
    const alerts = `${form} [role="alert"]`;
    await waitFor(
      `Boolean(document.querySelector(${JSON.stringify(submit)}))`,
      "contact form present",
    );

    await clickUntil(
      submit,
      `document.querySelectorAll(${JSON.stringify(alerts)}).length >= 5`,
      "contact required-field errors",
    );
    const emptyErrors = await evaluate(
      `Array.from(document.querySelectorAll(${JSON.stringify(alerts)})).map((node) => node.textContent.trim())`,
    );
    for (const expected of [
      "Name is required",
      "Email is required",
      "Phone is required",
      "Message is required",
      "-- Select Subject -- is required",
    ]) {
      assert.ok(
        emptyErrors.includes(expected),
        `Missing contact validation error: ${expected}`,
      );
    }

    await setInput("#fullName", "Test User");
    await setInput("#email", "not-an-email");
    await setInput("#phone", "0123456789");
    await setInput("#message", "Test message");
    await selectFirstRealOption("#subject");

    await clickUntil(
      submit,
      `Array.from(document.querySelectorAll(${JSON.stringify(alerts)})).some((node) => node.textContent.includes("Invalid email address"))`,
      "contact invalid-email error",
    );
    const contactSuccessToasts = await evaluate(
      `document.querySelectorAll(".Toastify__toast--success").length`,
    );
    assert.equal(
      contactSuccessToasts,
      0,
      "Invalid contact form must not show a success toast",
    );
  },
);

test(
  "quote form shows validation errors without sending email",
  { timeout: 30000, ...(skipReason ? { skip: skipReason } : {}) },
  async () => {
    await ensureBrowser();
    await setViewport(1280, 900);
    await navigate("/merchandising/");
    await dismissToastsIfAny();

    const form = 'form[aria-label="Request a quote form"]';
    const submit = `${form} button[type="submit"]`;
    const alerts = `${form} [role="alert"]`;
    await waitFor(
      `Boolean(document.querySelector(${JSON.stringify(submit)}))`,
      "quote form present",
    );

    await clickUntil(
      submit,
      `document.querySelectorAll(${JSON.stringify(alerts)}).length >= 9`,
      "quote required-field errors",
    );
    const emptyErrors = await evaluate(
      `Array.from(document.querySelectorAll(${JSON.stringify(alerts)})).map((node) => node.textContent.trim())`,
    );
    for (const expected of [
      "Name is required",
      "Email is required",
      "Phone is required",
      "Select Product Category is required",
      "Quantity is required",
      "Select Fabric Type is required",
      "Select Yarn Type is required",
      "Ratio is required",
      "GSM is required",
    ]) {
      assert.ok(
        emptyErrors.includes(expected),
        `Missing quote validation error: ${expected}`,
      );
    }

    await setInput("#name", "Test User");
    await setInput("#email", "not-an-email");
    await setInput("#phone", "0123456789");
    await selectFirstRealOption("#category");
    await setInput("#quantity", "100");
    await selectFirstRealOption("#fabric");
    await selectFirstRealOption("#yarn");
    await setInput("#ratio", "50");
    await setInput("#GSM", "180");

    await clickUntil(
      submit,
      `Array.from(document.querySelectorAll(${JSON.stringify(alerts)})).some((node) => node.textContent.includes("Invalid email address"))`,
      "quote invalid-email error",
    );
    const quoteSuccessToasts = await evaluate(
      `document.querySelectorAll(".Toastify__toast--success").length`,
    );
    assert.equal(
      quoteSuccessToasts,
      0,
      "Invalid quote form must not show a success toast",
    );
  },
);
