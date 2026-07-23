import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Everyone Has to Do Bad Things",
  description: "A short visual story about the small bad equilibria hiding in ordinary competition.",
  icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
  openGraph: {
    title: "Everyone Has to Do Bad Things",
    description: "A short visual story about the small bad equilibria hiding in ordinary competition.",
    type: "website",
    images: [{ url: "/og.png", width: 1744, height: 918, alt: "Everyone Has to Do Bad Things" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Everyone Has to Do Bad Things",
    description: "A short visual story about the small bad equilibria hiding in ordinary competition.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
