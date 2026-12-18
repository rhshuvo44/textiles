/**
 * Brand design tokens used by Tailwind and daisyUI.
 *
 * The accessible text variants live in `src/app/globals.css` as CSS custom
 * properties; keep their hex values in sync with the tokens below.
 */
export const brandColors = {
  primary: "#00A9E9",
  primaryStrong: "#006B96",
  primaryDark: "#00577A",
  secondary: "#EC4899",
  secondaryStrong: "#BE185D",
  accent: "#10B981",
  accentStrong: "#047857",
  info: "#3B82F6",
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
  lightBg: "#F9FAFB",
  darkBg: "#111827",
  lightText: "#1F2937",
  darkText: "#F3F4F6",
} as const;

export const daisyThemes = {
  light: {
    primary: brandColors.primary,
    secondary: brandColors.secondary,
    accent: brandColors.accent,
    neutral: brandColors.lightBg,
    "base-100": "#FFFFFF",
    info: brandColors.info,
    success: brandColors.success,
    warning: brandColors.warning,
    error: "#B91C1C",
    lightBg: brandColors.lightBg,
    lightText: brandColors.lightText,
  },
  dark: {
    primary: brandColors.primary,
    secondary: "#F472B6",
    accent: "#22C55E",
    neutral: "#1F2937",
    "base-100": "#111827",
    info: "#60A5FA",
    success: "#22C55E",
    warning: "#FBBF24",
    error: "#F87171",
    darkBg: brandColors.darkBg,
    darkText: brandColors.darkText,
  },
} as const;

export const fontVariables = {
  body: "--font-rubik",
  heading: "--font-playfair",
  ui: "--font-montserrat",
} as const;
