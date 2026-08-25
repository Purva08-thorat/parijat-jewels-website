import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PJ JEWELS by Meghana (पारिजात) | Official Luxury Indian Traditional Jewellery",
  description:
    "Official luxury Indian traditional jewellery e-commerce platform for PJ JEWELS by Meghana (पारिजात PJ Jewels). परंपरा आमची, विश्वास तुमचा — साज तुमचा, ओळख तुमची. Handcrafted bridal heirlooms, temple gold, Kolhapuri saaj, and polki chokers.",
  keywords: [
    "PJ Jewels by Meghana",
    "पारिजात PJ Jewels",
    "Parijat Jewels",
    "Luxury Indian Jewellery",
    "Kolhapuri Saaj",
    "Temple Nagas Gold",
    "Polki Choker",
    "Bridal Trousseau",
    "Basra Pearl Rani Haar",
    "Kundan Jadau",
    "Heirloom Jewellery India",
  ],
  authors: [{ name: "Meghana - PJ Jewels" }],
  openGraph: {
    title: "PJ JEWELS by Meghana (पारिजात) | Official Luxury Indian Jewellery",
    description: "परंपरा आमची, विश्वास तुमचा — साज तुमचा, ओळख तुमची. Timeless Beauty. Crafted with Trust.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#4A0E17] text-[#F4E8C1] min-h-screen antialiased selection:bg-[#D4AF37]/30 selection:text-[#FFF3B0]">
        {children}
      </body>
    </html>
  );
}
