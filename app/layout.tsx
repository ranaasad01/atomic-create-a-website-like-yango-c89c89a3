import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Yango — Your City, Your Way",
    template: "%s | Yango",
  },
  description:
    "Fast, safe, and affordable rides at your fingertips. Book a ride, order food, or send packages with Yango — available 24/7 across 30+ cities.",
  keywords: ["ride hailing", "taxi app", "food delivery", "courier", "Yango"],
  openGraph: {
    title: "Yango — Your City, Your Way",
    description: "Fast, safe, and affordable rides at your fingertips.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yango — Your City, Your Way",
    description: "Fast, safe, and affordable rides at your fingertips.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
