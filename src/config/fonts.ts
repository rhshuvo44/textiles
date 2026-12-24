import { Montserrat, Playfair_Display, Rubik } from "next/font/google";

/**
 * Font loaders live in config so typography changes stay in one place.
 * These CSS variable names are consumed by the `@theme` font tokens in
 * `src/app/globals.css`.
 */
export const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-rubik-next",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair-next",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-montserrat-next",
});
