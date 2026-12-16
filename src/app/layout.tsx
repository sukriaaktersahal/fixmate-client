// layout file for the application, defining global styles and metadata
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FixMate | Smart Repair Services",
  description:
    "Find trusted technicians for device and home appliance repair. Book services, track repairs, and pay after completion.",
};

// rootlayout function
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
