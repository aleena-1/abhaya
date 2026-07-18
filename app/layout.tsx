import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://abhaya-tailoring-boutique.example"),
  title: "Abhaya Tailoring Boutique | Elegance Stitched For You",
  description:
    "A cinematic luxury boutique experience for Abhaya Tailoring Boutique in Hyderabad, India.",
  openGraph: {
    title: "Abhaya Tailoring Boutique",
    description: "Elegance stitched for you through custom sarees, blouses, lehengas, bridal wear, and handcrafted tailoring.",
    images: ["/og.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
