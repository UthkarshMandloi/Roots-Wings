import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "roots&wings | find your roots build your wings",
  description:
    "An AI-powered student self-discovery and future exploration platform for interests, strengths, projects, and opportunities."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
