import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/navigation/Navbar";
import GlobalCanvas from "@/components/canvas/GlobalCanvas";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Full-Stack Web Developer | Portfolio",
  description: "I build responsive interfaces, scalable backend systems, REST APIs, and production-ready web applications with a focus on performance, clean architecture, and modern user experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-[#030305] text-gray-100 antialiased selection:bg-cyan-500/30">
        <SmoothScroll>
          <GlobalCanvas />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
