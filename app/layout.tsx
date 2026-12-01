import type { Metadata } from "next";
import { DM_Serif_Display, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Clicked. — Business & tech advisory, and the software to build it",
  description:
    "Clicked is a business and tech advisory that also builds the software: websites, mobile and desktop apps, CRM, AI solutions and dashboards.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${dmSerif.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
