import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://staging.thekeithhopkins.com"),
  title: "Renegade Staging | Free Event Quote",
  description:
    "Professional staging, bleachers, barricades and event access solutions. Request a free quote from Renegade Staging.",
  openGraph: {
    type: "website",
    title: "Renegade Staging | Free Event Quote",
    description:
      "Professional staging, bleachers, barricades and event access solutions. Request a free quote from Renegade Staging.",
    url: "https://staging.thekeithhopkins.com",
    siteName: "Renegade Staging",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1400,
        height: 781,
        alt: "Renegade Staging event infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Renegade Staging | Free Event Quote",
    description:
      "Professional staging, bleachers, barricades and event access solutions. Request a free quote from Renegade Staging.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
