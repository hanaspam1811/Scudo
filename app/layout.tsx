import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCUDO Security - Elite Security Solutions",
  description: "Precision. Discipline. Total Protection. SCUDO provides integrated security solutions with elite protection services.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d4af37",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
