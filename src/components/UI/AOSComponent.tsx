"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const AOSComponent = () => {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 600,
      easing: "ease-in-out",
      offset: 80,
    });
  }, []);

  // Re-scan the DOM after client-side navigation so newly mounted
  // sections with data-aos are observed and revealed.
  useEffect(() => {
    const frame = requestAnimationFrame(() => AOS.refreshHard());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
};

export default AOSComponent;
