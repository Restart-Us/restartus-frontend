import { Inter, Plus_Jakarta_Sans, Open_Sans } from "next/font/google";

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
