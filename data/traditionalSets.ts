import { JewelleryProduct } from "@/types";

export interface TraditionalSetItem extends JewelleryProduct {
  typeTag: 'Temple' | 'Kundan Jadau' | 'Rani Haar Combo' | 'Maharashtrian' | 'South Indian Antique';
  craftOrigin: string;
  artisanalHours: number;
  purityGrade: '22K Solid Gold (916 BIS)' | '22K Antique Temple Gold' | 'Heritage 24K Kundan Foil';
  setIncludes: string[];
}

export const TRADITIONAL_SETS: TraditionalSetItem[] = [
  {
    id: "trad-set-01",
    name: "The Royal Jadau & Syndicate Polki Choker Suite",
    category: "traditional",
    subCategory: "Kundan & Jadau Sets",
    typeTag: "Kundan Jadau",
    price: 540000,
    originalPrice: 580000,
    rating: 5.0,
    reviewCount: 48,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "An imperial 22K gold Jadau choker embellished with natural syndicate uncut diamonds, hand-enamelled green Meenakari backing, and natural Basra pearl fringe.",
    story: "Hand-set by master Jaipuri artisans across 210 hours using authentic 24K gold foil (Kundan) setting.",
    karat: "22K Solid Gold (916 BIS)",
    gemstone: "Syndicate Polki (19.4 cts), Basra Pearls (45 cts), Colombian Emerald Beads",
    weight: "164.5 grams",
    badge: "Signature",
    inStock: true,
    metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
    craftOrigin: "Jaipur Atelier, Rajasthan",
    artisanalHours: 210,
    purityGrade: "22K Solid Gold (916 BIS)",
    setIncludes: [
      "Heavy Bridal Choker with adjustable silk dori",
      "Pair of 3.6-inch Chandbali Drop Earrings",
      "Crescent Flower Maang Tikka",
      "Velvet Keepsake Presentation Trunk"
    ],
    details: {
      craftsmanship: "Authentic Jadau inlay with floral Meenakari on the reverse.",
      gemstoneSpecs: "19.4 cts Polki Diamonds, 45 cts Natural Pearls.",
      hallmark: "BIS 916 Assayed with SGL Diamond Authenticity Card.",
      shipping: "Armored insured door-to-door delivery with live tracking."
    }
  },
  {
    id: "trad-set-02",
    name: "The 22K Temple Nagas Antique Gold Bridal Haar Suite",
    category: "traditional",
    subCategory: "Temple Jewellery Sets",
    typeTag: "Temple",
    price: 490000,
    originalPrice: 525000,
    rating: 4.9,
    reviewCount: 36,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
    hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Sacred temple nagas necklace chiseled with divine Goddess Lakshmi and Peacock repoussé motifs, surrounded by uncut kempu rubies and antique matte gold drops.",
    story: "Handcrafted in Madurai and Coimbatore, drawing from the architectural grandeur of Dravidian temple sanctums.",
    karat: "22K Temple Gold",
    gemstone: "Natural Burmese Kempu Rubies, Cabochon Emeralds",
    weight: "148.0 grams",
    badge: "Heritage Antique",
    inStock: true,
    metalsAvailable: ["22K Temple Gold", "22K Yellow Gold"],
    craftOrigin: "Madurai & Hyderabad Workshop",
    artisanalHours: 195,
    purityGrade: "22K Antique Temple Gold",
    setIncludes: [
      "Grand Temple Nagas Long Haar",
      "Goddess Lakshmi Short Choker",
      "Pair of Traditional Bell Jhumkas",
      "Temple Hairpin Brooch"
    ],
    details: {
      craftsmanship: "Deep Nakshi hand-repoussé relief carving with antique matte patina.",
      gemstoneSpecs: "12.8 cts Kempu Rubies, 8.4 cts Natural Emeralds.",
      hallmark: "BIS 916 Hallmarked Gold.",
      shipping: "Insured express courier in velvet trunk."
    }
  },
  {
    id: "trad-set-03",
    name: "The Royal Rani Haar & Choker Layered Combo",
    category: "traditional",
    subCategory: "Royal Rani Haar & Choker Combos",
    typeTag: "Rani Haar Combo",
    price: 780000,
    originalPrice: 840000,
    rating: 5.0,
    reviewCount: 52,
    image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
    hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "The complete bridal hierarchy: Seven-strand Basra pearl Satlada necklace coupled with an uncut Polki choker, matching chandelier earrings, and maang tikka.",
    story: "The quintessential Indian royal bridal ensemble, curated by Meghana to create a majestic multi-tiered silhouette over wedding lehengas.",
    karat: "22K Solid Gold",
    gemstone: "410 Basra Pearls, 28.5 cts Syndicate Polki, Colombian Emerald drops",
    weight: "224.0 grams",
    badge: "Bespoke Heirloom",
    inStock: true,
    metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
    craftOrigin: "Jaipur & Hyderabad Ateliers",
    artisanalHours: 280,
    purityGrade: "22K Solid Gold (916 BIS)",
    setIncludes: [
      "Seven-Strand Basra Pearl Rani Haar (28-inch)",
      "Imperial Polki & Emerald Bridal Choker (14-inch)",
      "Pair of Chandelier Jhumkas with Pearl Ear Chains",
      "Bridal Crescent Maang Tikka"
    ],
    details: {
      craftsmanship: "Individually hand-strung natural pearls with gold link separators.",
      gemstoneSpecs: "28.5 cts Polki, 410 Natural Pearls, 34 cts Emerald beads.",
      hallmark: "BIS 916 Hallmarked & GIA Pearl Dossier.",
      shipping: "Luxury armored transport."
    }
  },
  {
    id: "trad-set-04",
    name: "The Kolhapuri Saaj & Royal Thushi Composition",
    category: "traditional",
    subCategory: "Maharashtrian Traditional Saaj & Thushi",
    typeTag: "Maharashtrian",
    price: 320000,
    originalPrice: 345000,
    rating: 4.9,
    reviewCount: 29,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
    hoverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Authentic Maharashtrian heritage suite featuring the 21-motif Kolhapuri Saaj, a tightly woven gold-bead Thushi choker, and a traditional Brahmani pearl Nath.",
    story: "Each of the 21 leaves in the Kolhapuri Saaj represents an avatar of divinity, prosperity, and marital bliss.",
    karat: "22K Yellow Gold",
    gemstone: "Cabochon Rubies, Seed Pearls, Emerald Beads",
    weight: "92.4 grams",
    badge: "Heritage Antique",
    inStock: true,
    metalsAvailable: ["22K Yellow Gold"],
    craftOrigin: "Kolhapur & Pune Guilds",
    artisanalHours: 140,
    purityGrade: "22K Solid Gold (916 BIS)",
    setIncludes: [
      "21-Emblem Kolhapuri Saaj Necklace",
      "Traditional Gold Bead Thushi Choker",
      "Maharashtrian Basra Pearl Nath (Clip-on / Pierced)",
      "Pair of Bugadi Pearl Ear Ornaments"
    ],
    details: {
      craftsmanship: "Hand-linked gold beads and traditional filigree wirework.",
      gemstoneSpecs: "5.2 cts Rubies, Natural Freshwater Pearls.",
      hallmark: "BIS 916 Certified.",
      shipping: "Luxury velvet case delivery."
    }
  },
  {
    id: "trad-set-05",
    name: "The South Indian Antique Mango Mala & Kasu Mala Suite",
    category: "traditional",
    subCategory: "South Indian Antique Mango Mala & Kasu Mala Sets",
    typeTag: "South Indian Antique",
    price: 460000,
    originalPrice: 495000,
    rating: 5.0,
    reviewCount: 41,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85",
    hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Traditional South Indian bridal duo: Classic Manga Malai (Mango Paisley necklace) set with unheated kemp rubies and the 48-coin Goddess Lakshmi Kasu Mala.",
    story: "The mango paisley represents eternal fertility and auspiciousness in Vedic rituals.",
    karat: "22K Temple Gold",
    gemstone: "Natural Kemp Rubies, Cabochon Emeralds, Guttapusalu Pearls",
    weight: "138.6 grams",
    badge: "Signature",
    inStock: true,
    metalsAvailable: ["22K Temple Gold", "22K Yellow Gold"],
    craftOrigin: "Chettinad & Hyderabad Workshops",
    artisanalHours: 175,
    purityGrade: "22K Antique Temple Gold",
    setIncludes: [
      "Chettinad Manga Malai (Mango Paisley Necklace)",
      "48-Coin Goddess Lakshmi Kasu Mala",
      "Pair of Antique Kemp Jhumkas",
      "Temple Peacock Kada Bangle"
    ],
    details: {
      craftsmanship: "Repoussé stamped coins with hand-bezel set kemp rubies.",
      gemstoneSpecs: "14.6 cts Kemp Rubies, 120 Guttapusalu pearls.",
      hallmark: "BIS 916 Hallmarked.",
      shipping: "Insured courier with signature confirmation."
    }
  }
];
