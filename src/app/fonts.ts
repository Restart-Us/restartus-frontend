import { Inter, Plus_Jakarta_Sans, Open_Sans } from "next/font/google";
import localFont from "next/font/local";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const plus_jakarta_sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: '--font-sans',
});

export const google_sans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: '--font-google-sans',
});

// Official Google Fonts Latin webfont; see fonts/OFL-GoogleSans.txt.
export const heading_google_sans = localFont({
  src: "./fonts/GoogleSans-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-google-sans-heading",
});
