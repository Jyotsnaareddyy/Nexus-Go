import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Go - Engineering Intelligence",
  description: "The operating system that understands the health, evolution, and future of your software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex bg-neutral-950 text-neutral-50 overflow-hidden">
        <Sidebar />
        <main className="flex-1 ml-64 h-screen overflow-y-auto selection:bg-indigo-500/30 relative">
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none z-0"></div>
          <div className="relative z-10 p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
