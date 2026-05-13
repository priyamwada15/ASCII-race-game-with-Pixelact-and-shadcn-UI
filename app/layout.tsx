import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "ASCII race strip",
  description: "Endless racer demo with Pixelact UI and shadcn-style primitives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable}`}
      style={{ "--font-hind": "var(--font-sans)" } as CSSProperties}
    >
      <body className="antialiased">
        {children}
        <Toaster theme="dark" position="top-center" className="z-[200]" />
      </body>
    </html>
  );
}
