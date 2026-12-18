import type { NextConfig } from "next";

/**
 * This project uses a fully static build (`output: "export"`).
 *
 * Deployment model: `npm run build` produces the `out/` directory, which can be
 * served by any static host (Vercel, Netlify, GitHub Pages, S3/CDN, Nginx...).
 *
 * Because the site is exported statically, there is no Node.js server runtime:
 * Route Handlers (`app/api/**`) that rely on request-time POST handling are not
 * supported and are intentionally not part of this project.
 *
 * Environment variables are read by Next.js from `.env*` files automatically.
 * Do not forward secrets through the `env` option below; it inlines values into
 * the browser bundle. Only `NEXT_PUBLIC_*` values belong in client code.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Required by `output: "export"` because the Next.js Image Optimization API
    // is not available without a server runtime. See the audit for future work.
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
