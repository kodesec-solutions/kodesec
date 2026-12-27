import localFont from "next/font/local";

/**
 * Handwriting for the motion player's notes and arrows. Self-hosted from app/fonts so the build
 * never depends on Google's CDN being reachable.
 */
export const hand = localFont({
  src: [
    { path: "../../app/fonts/caveat-500.woff2", weight: "500", style: "normal" },
    { path: "../../app/fonts/caveat-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-hand",
  display: "swap",
});
