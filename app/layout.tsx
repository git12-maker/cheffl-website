import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cheffl - Premium AI Recipe Generation",
  description: "Premium AI-powered recipe generation and flavor finder app. Generate recipes from ingredients, scan food, and discover new flavors.",
  keywords: ["recipe", "AI", "cooking", "food", "recipes", "meal planning", "ingredients"],
  openGraph: {
    title: "Cheffl - Premium AI Recipe Generation",
    description: "Premium AI-powered recipe generation and flavor finder app.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
