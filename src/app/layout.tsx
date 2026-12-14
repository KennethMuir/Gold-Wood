import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://goldwood.co.ke"),
  title: {
    default: "Gold Wood | Furniture & Interiors",
    template: "%s | Gold Wood",
  },
  description:
    "Discover beautiful furniture for living, dining, bedrooms and offices. Explore Gold Wood furniture collections and custom-made furniture solutions.",
  keywords: [
    "Gold Wood",
    "Furniture Kenya",
    "Furniture Nairobi",
    "Custom Furniture Kenya",
    "Wooden Furniture",
    "Home Furniture",
    "Office Furniture",
  ],
  openGraph: {
    title: "Gold Wood | Furniture & Interiors",
    description:
      "Thoughtfully designed furniture. Beautifully crafted spaces.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}