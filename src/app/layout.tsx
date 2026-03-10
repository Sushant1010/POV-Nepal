import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "POV Nepal – Experience Nepal from a New Perspective",
  description:
    "Photos and videos of hiking, trekking, festivals, jatras, places, hotels, restaurants, nature, and events in Nepal. Showcase Nepal from a first-person point of view.",
  keywords: ["Nepal", "trekking", "hiking", "festivals", "travel", "POV Nepal"],
  openGraph: {
    title: "POV Nepal – Experience Nepal from a New Perspective",
    description: "Showcase Nepal from a first-person point of view.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-earth-cream dark:bg-gray-900 text-gray-900 dark:text-earth-stone min-h-screen flex flex-col`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
