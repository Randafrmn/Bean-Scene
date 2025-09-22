import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bean Scene - Premium Coffee Experience",
  description: "Discover the best flavours coffee you will ever have. We provide premium coffee experiences for our customers. Start your day with the perfect cup of coffee.",
  keywords: ["coffee", "premium coffee", "coffee shop", "bean scene", "morning coffee", "coffee beans"],
  authors: [{ name: "Bean Scene" }],
  openGraph: {
    title: "Bean Scene - Premium Coffee Experience",
    description: "Discover the best flavours coffee you will ever have. Start your day with the perfect cup of coffee.",
    type: "website",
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
        suppressHydrationWarning
        className={`${playfairDisplay.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
