import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";

// The font files live in app/fonts, so a build never has to download them from Google.
const heading = localFont({ src: "./fonts/plus-jakarta-sans.woff2", weight: "600 800", variable: "--font-heading", display: "swap" });
const body = localFont({ src: "./fonts/dm-sans.woff2", weight: "400 700", variable: "--font-body", display: "swap" });
import TawkToScript from '@/components/TawkToScript';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Toaster from "@/components/ui/Toaster";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { pageMetadata, siteUrl } from "@/lib/seo";


const title = "Mairo Pedro Isaac | Full-Stack Developer";
const description =
  "Full-stack developer building websites, web apps and mobile apps that bring small and growing businesses more customers.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title, description, path: "" }),
  keywords: ["Full-Stack Developer", "Web Developer", "Website Developer", "Web Apps", "Mobile Apps", "Next.js", "React", "Django", "Node.js", "Freelance Developer"],
  authors: [{ name: "Mairo Pedro Isaac" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      // Black letters on light browser tabs, white letters on dark ones.
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-32-dark.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: dark)" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`bg-black ${heading.variable} ${body.variable}`}>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans bg-black text-white min-h-screen">
        <div className="fixed inset-0 bg-black -z-10" />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
        <SmoothScroll />
        <Toaster />
        <TawkToScript />
      </body>
    </html>
  );
}