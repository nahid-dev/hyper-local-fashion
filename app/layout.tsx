import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LocationModal from "@/components/location/LocationModal";
import CartDrawer from "@/components/cart/CartDrawer";
import GoToTopBtn from "@/components/layout/GoToTopBtn";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HLF — Hyper-Local Fashion | Shop from Local Boutiques in Bangladesh",
  description:
    "Discover fashion from local boutiques in your neighbourhood. Shop curated styles from Dhaka, Chattogram, Sylhet and more — delivered in hours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Navbar */}
        <Navbar />
        <GoToTopBtn/>

        {children}

        <Footer />

        {/* Global modals & drawers — rendered once at root, state managed via Zustand */}
        <LocationModal />
        <CartDrawer />
      </body>
    </html>
  );
}
