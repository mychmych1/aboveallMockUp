import { Poppins, Montserrat, Geist, Geist_Mono } from "next/font/google";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
});

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
