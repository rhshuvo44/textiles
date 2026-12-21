"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const AOSComponent = () => {
  const pathname = usePathname();
  const initialized = useRef(false);

  useEffect(() => {
    // Respect reduced-motion users: skip AOS entirely. The global reduced-
    // motion stylesheet keeps `[data-aos]` elements fully visible.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    AOS.init({
      once: true,
      duration: 600,
      easing: "ease-in-out",
      offset: 80,
    });
    initialized.current = true;
  }, []);

  // Re-scan the DOM after client-side navigation so newly mounted
  // sections with data-aos are observed and revealed.
  useEffect(() => {
    if (!initialized.current) return;
    const frame = requestAnimationFrame(() => AOS.refreshHard());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
};

export default AOSComponent;
