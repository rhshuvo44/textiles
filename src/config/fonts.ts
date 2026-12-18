import { Montserrat, Playfair_Display, Rubik } from "next/font/google";

/**
 * Font loaders live in config so typography changes stay in one place.
 * `fontVariables` in `src/config/theme.ts` maps these variables to Tailwind.
 */
export const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-rubik",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-montserrat",
});
