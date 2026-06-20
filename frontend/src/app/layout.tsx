import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Our Courier | Booking & Tracking System",
  description: "Mini Courier Booking and Shipment Tracking System",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-950">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
