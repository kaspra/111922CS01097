import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/globals/Navbar";

export const metadata: Metadata = {
  title: "URL Shortener",
  description: "A simple URL shortener application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
