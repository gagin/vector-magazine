import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Stolen Context — Vector № 2",
  description: "A screen-native Vector vignette about uncanny ads, hidden prior context, collaborative filtering, attention and coincidence.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "The Stolen Context",
    description: "The match is real. The route is missing.",
    type: "article",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "The Stolen Context — the match is real, the route is missing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Stolen Context",
    description: "The match is real. The route is missing.",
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
