import { JewelleryProduct } from "@/types";

export interface GallerySampleItem extends JewelleryProduct {
  galleryCategoryId: 'traditional-sets' | 'bridal-suites' | 'chokers' | 'occasion-wear' | 'everyday-minimal';
  sampleNumber: string;
  purityBadge: string;
  artisanHours: number;
  originGuild: string;
  dimensionSpecs: string;
  instagramTag: string;
}

export interface CategoryGalleryData {
  id: 'traditional-sets' | 'bridal-suites' | 'chokers' | 'occasion-wear' | 'everyday-minimal';
  anchorId: string;
  title: string;
  tagline: string;
  description: string;
  accentBadge: string;
  coverImage: string;
  samples: GallerySampleItem[];
}

export const JEWELLERY_GALLERIES: CategoryGalleryData[] = [
  // 1. TRADITIONAL SETS & TEMPLE JEWELLERY
  {
    id: "traditional-sets",
    anchorId: "traditional-sets",
    title: "Traditional Sets & Temple Jewellery",
    tagline: "Sacred Dravidian & Maharashtrian Guilds",
    description: "Centuries of devotional gold craftsmanship, from hand-repoussé Goddess Lakshmi motifs to authentic 21-emblem Kolhapuri Saaj suites.",
    accentBadge: "Heritage Masterpiece",
    coverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1200&q=85",
    samples: [
      {
        id: "trad-01",
        name: "22K Goddess Lakshmi Antique Gold Temple Choker",
        category: "traditional",
        subCategory: "Temple Jewellery Sets",
        price: 460000,
        originalPrice: 495000,
        rating: 5.0,
        reviewCount: 38,
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Intricately chiseled 22K temple gold choker featuring repoussé Lakshmi motifs, flanked by sacred dancing peacocks and natural Burmese ruby cabochons.",
        story: "Crafted in Madurai following 4th-century temple sculpting scriptures.",
        karat: "22K Antique Temple Gold (916 BIS)",
        gemstone: "Burmese Kempu Rubies (14.2 cts), Natural Basra Seed Pearls",
        weight: "128.4 grams",
        badge: "Temple Heritage",
        inStock: true,
        metalsAvailable: ["22K Temple Gold", "22K Yellow Gold"],
        galleryCategoryId: "traditional-sets",
        sampleNumber: "Sample 01",
        purityBadge: "22K BIS 916 Assayed",
        artisanHours: 165,
        originGuild: "Madurai Temple Goldsmiths",
        dimensionSpecs: "14.5 inch collar with adjustable gold thread dori",
        instagramTag: "@pj_jewels_by_meghana #TempleHeirloom",
        details: {
          craftsmanship: "Hand-repoussé relief work with antique matte finish.",
          gemstoneSpecs: "14.2 cts unheated rubies, natural Basra pearls.",
          hallmark: "BIS 916 with hallmark laser etching.",
          shipping: "Armored insured door-to-door transit."
        }
      },
      {
        id: "trad-02",
        name: "Handcrafted Maharashtrian Kolhapuri Saaj & Thushi",
        category: "traditional",
        subCategory: "Maharashtrian Traditional Saaj & Thushi",
        price: 340000,
        originalPrice: 370000,
        rating: 4.9,
        reviewCount: 29,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "The auspicious 21-emblem Saaj necklace representing divine avatars, paired with a tightly hand-woven gold-bead Thushi choker and natural pearl Brahmani Nath.",
        story: "Preserved across generations in the royal courts of Kolhapur.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Cabochon Rubies, Natural Seed Pearls",
        weight: "98.5 grams",
        badge: "Regional Royal",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold"],
        galleryCategoryId: "traditional-sets",
        sampleNumber: "Sample 02",
        purityBadge: "22K BIS 916",
        artisanHours: 140,
        originGuild: "Kolhapur & Pune Guild",
        dimensionSpecs: "24 inch Saaj necklace + 13 inch Thushi",
        instagramTag: "@pj_jewels_by_meghana #KolhapuriSaaj",
        details: {
          craftsmanship: "21 hand-cast motifs connected by delicate gold ringlets.",
          gemstoneSpecs: "6.5 cts Rubies, Natural Basra seed pearls.",
          hallmark: "BIS 916 Hallmarked.",
          shipping: "Complimentary armored delivery."
        }
      },
      {
        id: "trad-03",
        name: "Antique Mango Mala with Matching Jhumkas",
        category: "traditional",
        subCategory: "South Indian Antique Mango Mala & Kasu Mala Sets",
        price: 490000,
        originalPrice: 530000,
        rating: 5.0,
        reviewCount: 42,
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Classic Chettinad Manga Malai set with 36 paisley paisleys, bezel-set uncut kempu stones, and matching grand peacock bell Jhumkas.",
        story: "Symbolizes fertility, auspicious prosperity, and enduring royal lineage.",
        karat: "22K Antique Temple Gold",
        gemstone: "Natural Kemp Rubies, Emerald drops",
        weight: "142.0 grams",
        badge: "Bespoke Classic",
        inStock: true,
        metalsAvailable: ["22K Temple Gold", "22K Yellow Gold"],
        galleryCategoryId: "traditional-sets",
        sampleNumber: "Sample 03",
        purityBadge: "22K BIS 916",
        artisanHours: 180,
        originGuild: "Chettinad Heritage Workshop",
        dimensionSpecs: "20 inch mango chain with 3.2 inch drop jhumkas",
        instagramTag: "@pj_jewels_by_meghana #MangaMalai",
        details: {
          craftsmanship: "Hand-bezel stone settings with closed back foil.",
          gemstoneSpecs: "18.4 cts Kemp Rubies.",
          hallmark: "BIS 916 Hallmarked.",
          shipping: "Armored secured courier."
        }
      },
      {
        id: "trad-04",
        name: "Classic Guttapusalu Pearl Cluster Necklace",
        category: "traditional",
        subCategory: "Temple Jewellery Sets",
        price: 420000,
        originalPrice: 450000,
        rating: 4.9,
        reviewCount: 31,
        image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Andhra royal heritage necklace with fringed bunches of small natural pearls (gutta) resembling shoals of small fishes, centered by an emerald floral medallion.",
        story: "Originated from the Coromandel coast pearls and Nizami goldsmithing traditions.",
        karat: "22K Solid Gold",
        gemstone: "Natural Guttapusalu Pearls (85 cts), Cabochon Emeralds",
        weight: "116.8 grams",
        badge: "Nizam Heritage",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "traditional-sets",
        sampleNumber: "Sample 04",
        purityBadge: "22K BIS 916",
        artisanHours: 155,
        originGuild: "Hyderabad Old City Atelier",
        dimensionSpecs: "16 inch choker with 1.5 inch pearl fringe drop",
        instagramTag: "@pj_jewels_by_meghana #Guttapusalu",
        details: {
          craftsmanship: "Micro-strung natural pearl clusters.",
          gemstoneSpecs: "85 cts Natural Freshwater Seed Pearls.",
          hallmark: "BIS 916.",
          shipping: "Hand-delivered in velvet casing."
        }
      },
      {
        id: "trad-05",
        name: "Sacred Peacock Nakshi Work Long Haar",
        category: "traditional",
        subCategory: "Temple Jewellery Sets",
        price: 610000,
        originalPrice: 660000,
        rating: 5.0,
        reviewCount: 45,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Grand 30-inch Nakshi long haar deeply engraved with three-dimensional dancing peacocks, finished with a heavy temple medallion and South Sea pearl droplets.",
        story: "The centerpiece of imperial South Indian royal trousseaus.",
        karat: "22K Antique Temple Gold",
        gemstone: "Natural Rubies (22 cts), South Sea Pearls",
        weight: "186.5 grams",
        badge: "Imperial Nakshi",
        inStock: true,
        metalsAvailable: ["22K Temple Gold"],
        galleryCategoryId: "traditional-sets",
        sampleNumber: "Sample 05",
        purityBadge: "22K BIS 916",
        artisanHours: 240,
        originGuild: "Madurai Master Sculptors",
        dimensionSpecs: "30 inch long haar with 4 inch pendant",
        instagramTag: "@pj_jewels_by_meghana #NakshiHaar",
        details: {
          craftsmanship: "Deep chisel Nakshi work.",
          gemstoneSpecs: "22 cts unheated rubies, South Sea pearls.",
          hallmark: "BIS 916 Assayed.",
          shipping: "Armored escort transit."
        }
      }
    ]
  },

  // 2. GRAND BRIDAL SUITES
  {
    id: "bridal-suites",
    anchorId: "bridal-suites",
    title: "Grand Bridal Suites",
    tagline: "For Her Most Beautiful Beginning",
    description: "Imperial full bridal compositions encompassing layered chokers, multi-tier Rani Haars, matching chandelier Chandbalis, Matha Pattis, and bridal Nath.",
    accentBadge: "Imperial Trousseau",
    coverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
    samples: [
      {
        id: "bridal-01",
        name: "Heavy Royal Jadau Bridal Choker with Basra Pearls",
        category: "bridal",
        subCategory: "Bridal Necklaces & Sets",
        price: 680000,
        originalPrice: 730000,
        rating: 5.0,
        reviewCount: 54,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "The sovereign bridal collar: 24K pure gold foil Jadau inlay with certified syndicate Polki uncut diamonds, hand-enamelled Meenakari reverse, and Basra pearl tassels.",
        story: "Designed by Meghana as the ultimate centerpiece for red and crimson bridal velvet lehengas.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Syndicate Polki (26.4 cts), Basra Pearls (52 cts), Emerald Drops",
        weight: "178.0 grams",
        badge: "Crown Suite",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "bridal-suites",
        sampleNumber: "Sample 01",
        purityBadge: "22K BIS 916 & SGL Certified",
        artisanHours: 230,
        originGuild: "Jaipur Royal Atelier",
        dimensionSpecs: "14.5 inch choker collar + Chandbalis + Maang Tikka",
        instagramTag: "@pj_jewels_by_meghana #BridalChoker",
        details: {
          craftsmanship: "Authentic Jadau Kundan with floral Meenakari.",
          gemstoneSpecs: "26.4 cts Polki Diamonds, 52 cts Natural Basra Pearls.",
          hallmark: "BIS 916 + SGL Certificate.",
          shipping: "Armored insured express."
        }
      },
      {
        id: "bridal-02",
        name: "Multi-Strand Kundan Rani Haar with Dual Pendants",
        category: "bridal",
        subCategory: "Rani Haar",
        price: 740000,
        originalPrice: 790000,
        rating: 5.0,
        reviewCount: 46,
        image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Seven-strand Satlada royal necklace adorned with natural seed pearls, carved emerald separators, and dual Polki floral medallions.",
        story: "Recreates the regal grandeur of the Nizams of Hyderabad for modern grand weddings.",
        karat: "22K Solid Gold",
        gemstone: "420 Basra Pearls, 31.2 cts Polki Diamonds, Carved Emeralds",
        weight: "210.4 grams",
        badge: "Rani Haar Grandeur",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "bridal-suites",
        sampleNumber: "Sample 02",
        purityBadge: "22K BIS 916",
        artisanHours: 260,
        originGuild: "Hyderabad & Jaipur Guilds",
        dimensionSpecs: "28 inch long Rani Haar with dual 2.5 inch pendants",
        instagramTag: "@pj_jewels_by_meghana #RaniHaar",
        details: {
          craftsmanship: "Multi-tiered pearl strung hierarchy.",
          gemstoneSpecs: "31.2 cts Polki, 420 Pearls, 40 cts Emeralds.",
          hallmark: "BIS 916.",
          shipping: "Armored escort."
        }
      },
      {
        id: "bridal-03",
        name: "Complete Bridal Composition (Choker, Matha Patti, Nath, Jhumkas)",
        category: "bridal",
        subCategory: "Bridal Sets",
        price: 920000,
        originalPrice: 990000,
        rating: 5.0,
        reviewCount: 61,
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "The complete 6-piece bridal suite: Heavy choker, 3-tier Matha Patti headband, royal bridal Nath, 4-inch Chandbalis, and matching Haathphool bracelet.",
        story: "Meghana's comprehensive bridal solution ensuring total harmony of stones, enamel, and gold tones.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Syndicate Polki (48 cts), Basra Pearls, Burmese Rubies",
        weight: "295.0 grams",
        badge: "Complete Trousseau",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "bridal-suites",
        sampleNumber: "Sample 03",
        purityBadge: "22K BIS 916 Complete",
        artisanHours: 340,
        originGuild: "Jaipur Royal Atelier",
        dimensionSpecs: "Full 6-piece suite in velvet bridal chest",
        instagramTag: "@pj_jewels_by_meghana #CompleteBridal",
        details: {
          craftsmanship: "Unified stone cuts and matching enamel tones.",
          gemstoneSpecs: "48 cts Polki, 85 cts Pearls, 25 cts Rubies.",
          hallmark: "BIS 916 with full certification dossier.",
          shipping: "Personal concierge delivery."
        }
      },
      {
        id: "bridal-04",
        name: "Pastel Meenakari Polki Bridal Ensemble",
        category: "bridal",
        subCategory: "Bridal Sets",
        price: 580000,
        originalPrice: 620000,
        rating: 4.9,
        reviewCount: 37,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "A contemporary pastel bridal dream: Blush pink and mint green Meenakari enamel, set with natural Polki diamonds and tourmaline drops.",
        story: "Designed specifically for modern day weddings, garden pheras, and pastel lehengas.",
        karat: "22K Solid Gold",
        gemstone: "Polki Diamonds (21.5 cts), Mint Tourmaline Drops, Seed Pearls",
        weight: "148.2 grams",
        badge: "Pastel Couture",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "18K Rose Gold"],
        galleryCategoryId: "bridal-suites",
        sampleNumber: "Sample 04",
        purityBadge: "22K BIS 916",
        artisanHours: 190,
        originGuild: "Jaipur Enamel Studios",
        dimensionSpecs: "15 inch collar + earrings + maang tikka",
        instagramTag: "@pj_jewels_by_meghana #PastelPolki",
        details: {
          craftsmanship: "Fine multi-tone pastel enamel setting.",
          gemstoneSpecs: "21.5 cts Polki, 35 cts Mint Tourmaline.",
          hallmark: "BIS 916.",
          shipping: "Armored insured."
        }
      },
      {
        id: "bridal-05",
        name: "Grand Rajputana Padmavati Choker Suite",
        category: "bridal",
        subCategory: "Bridal Sets",
        price: 860000,
        originalPrice: 920000,
        rating: 5.0,
        reviewCount: 49,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Regal Rajputana architectural collar with stepped triangular crests, uncut syndicate Polki diamonds, Burmese ruby drops, and peacock ear attachments.",
        story: "Modeled after the historic royal vaults of Mewar and Udaipur.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Syndicate Polki (34.8 cts), Burmese Rubies (28 cts), Basra Pearls",
        weight: "235.0 grams",
        badge: "Rajputana Heirloom",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "bridal-suites",
        sampleNumber: "Sample 05",
        purityBadge: "22K BIS 916",
        artisanHours: 290,
        originGuild: "Udaipur Royal Guild",
        dimensionSpecs: "15 inch collar with 3.5 inch tiered drop",
        instagramTag: "@pj_jewels_by_meghana #PadmavatiChoker",
        details: {
          craftsmanship: "Stepped architectural gold framework.",
          gemstoneSpecs: "34.8 cts Polki, 28 cts Rubies.",
          hallmark: "BIS 916 Certified.",
          shipping: "Armored escort."
        }
      }
    ]
  },

  // 3. CHOKERS & STATEMENT NECKLACES
  {
    id: "chokers",
    anchorId: "chokers",
    title: "Chokers & Statement Collars",
    tagline: "The Art of the Neckline",
    description: "From snug floral mesh collars to emerald-studded Polki statements that frame the face with timeless Indian royal poise.",
    accentBadge: "Signature Neckwear",
    coverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=85",
    samples: [
      {
        id: "choker-01",
        name: "Emerald & Uncut Polki Statement Collar",
        category: "occasion",
        subCategory: "Chokers",
        price: 520000,
        originalPrice: 560000,
        rating: 5.0,
        reviewCount: 33,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "A commanding 22K gold collar with carved Zambian emerald beads, surrounded by pavé-set uncut Polki diamonds and fine pearl borders.",
        story: "Designed to be worn with boat-neck blouses, royal silks, and evening cocktail sarees.",
        karat: "22K Solid Gold",
        gemstone: "Carved Emeralds (45 cts), Syndicate Polki (18.6 cts)",
        weight: "132.5 grams",
        badge: "Emerald Statement",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "Antique Jadau Gold"],
        galleryCategoryId: "chokers",
        sampleNumber: "Sample 01",
        purityBadge: "22K BIS 916",
        artisanHours: 175,
        originGuild: "Jaipur Atelier",
        dimensionSpecs: "13.5 inch snug collar with 2 inch extension",
        instagramTag: "@pj_jewels_by_meghana #PolkiCollar",
        details: {
          craftsmanship: "Hand-linked gold bezel frames.",
          gemstoneSpecs: "45 cts Emeralds, 18.6 cts Polki.",
          hallmark: "BIS 916.",
          shipping: "Insured express."
        }
      },
      {
        id: "choker-02",
        name: "Ruby Cabochon Floral Mesh Choker",
        category: "traditional",
        subCategory: "Chokers",
        price: 390000,
        originalPrice: 420000,
        rating: 4.9,
        reviewCount: 26,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Flexible gold wire-mesh choker set with 28 pigeon-blood ruby cabochons arranged in floral clusters, resting gently against the collarbone.",
        story: "Supple, fluid mesh construction that flexes naturally with the wearer's neck.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Natural Burmese Rubies (24 cts), Seed Pearls",
        weight: "96.4 grams",
        badge: "Fluid Mesh",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold"],
        galleryCategoryId: "chokers",
        sampleNumber: "Sample 02",
        purityBadge: "22K BIS 916",
        artisanHours: 135,
        originGuild: "Bengal Filigree Guild",
        dimensionSpecs: "13.8 inch flexible wire mesh",
        instagramTag: "@pj_jewels_by_meghana #RubyChoker",
        details: {
          craftsmanship: "Woven gold wire mesh with bezel set rubies.",
          gemstoneSpecs: "24 cts Rubies.",
          hallmark: "BIS 916.",
          shipping: "Insured delivery."
        }
      },
      {
        id: "choker-03",
        name: "Minimalist 92.5 Silver-Gold Dipped Collar",
        category: "everyday",
        subCategory: "Chokers",
        price: 85000,
        originalPrice: 95000,
        rating: 4.8,
        reviewCount: 19,
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Contemporary handcrafted collar crafted in hallmarked 92.5 sterling silver dipped in 24K gold vermeil, featuring cubic zirconia and glass Polki accents.",
        story: "The perfect lightweight statement piece for destination sangeets and festive dinners.",
        karat: "92.5 Hallmarked Silver with 24K Gold Dip",
        gemstone: "Moissanite & Glass Polki, Cultured Pearls",
        weight: "58.0 grams",
        badge: "Silver Vermeil",
        inStock: true,
        metalsAvailable: ["24K Gold Dipped Silver", "92.5 Sterling Silver"],
        galleryCategoryId: "chokers",
        sampleNumber: "Sample 03",
        purityBadge: "92.5 Silver Hallmarked",
        artisanHours: 65,
        originGuild: "Jaipur Silver Guild",
        dimensionSpecs: "14 inch collar with lobster clasp",
        instagramTag: "@pj_jewels_by_meghana #SilverPolki",
        details: {
          craftsmanship: "24K 2.5-micron gold vermeil on silver.",
          gemstoneSpecs: "Glass Polki and CZ.",
          hallmark: "925 Hallmarked.",
          shipping: "Standard luxury delivery."
        }
      },
      {
        id: "choker-04",
        name: "Layered Pearl & Gold Bead Festive Choker",
        category: "occasion",
        subCategory: "Chokers",
        price: 280000,
        originalPrice: 305000,
        rating: 4.9,
        reviewCount: 27,
        image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Four rows of lustrous Basra pearls woven with fluted 22K gold melon beads, centered by a floral Polki clasp.",
        story: "A versatile festive essential that transitions effortlessly from day pujas to evening celebrations.",
        karat: "22K Solid Gold",
        gemstone: "Natural Basra Pearls (65 cts), Polki Diamonds (6.8 cts)",
        weight: "74.2 grams",
        badge: "Pearl Classic",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold"],
        galleryCategoryId: "chokers",
        sampleNumber: "Sample 04",
        purityBadge: "22K BIS 916",
        artisanHours: 95,
        originGuild: "Hyderabad Pearl Atelier",
        dimensionSpecs: "14 inch multi-row choker",
        instagramTag: "@pj_jewels_by_meghana #PearlChoker",
        details: {
          craftsmanship: "Hand-knotted silk thread between each pearl.",
          gemstoneSpecs: "65 cts Natural Pearls, 6.8 cts Polki.",
          hallmark: "BIS 916.",
          shipping: "Complimentary armored delivery."
        }
      },
      {
        id: "choker-05",
        name: "Victorian Antique Diamond & Polki Choker",
        category: "occasion",
        subCategory: "Chokers",
        price: 640000,
        originalPrice: 690000,
        rating: 5.0,
        reviewCount: 39,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Heritage fusion choker combining Victorian oxidized silver-gold openwork, brilliant rose-cut diamonds, and natural Zambian emerald teardrops.",
        story: "Inspired by the 19th-century royal jewel vaults of Baroda and Patiala.",
        karat: "18K Gold & Oxidized Silver Setting",
        gemstone: "Rose-Cut Diamonds (16.4 cts), Emerald Drops (28 cts)",
        weight: "122.0 grams",
        badge: "Victorian Fusion",
        inStock: true,
        metalsAvailable: ["18K Antique Gold", "Oxidized Silver-Gold"],
        galleryCategoryId: "chokers",
        sampleNumber: "Sample 05",
        purityBadge: "18K Hallmarked",
        artisanHours: 210,
        originGuild: "Mumbai Royal Atelier",
        dimensionSpecs: "14.2 inch choker with drop pearls",
        instagramTag: "@pj_jewels_by_meghana #VictorianPolki",
        details: {
          craftsmanship: "Micro rose-cut prong and bezel settings.",
          gemstoneSpecs: "16.4 cts Rose-Cut Diamonds, 28 cts Emeralds.",
          hallmark: "18K Hallmarked.",
          shipping: "Armored insured."
        }
      }
    ]
  },

  // 4. OCCASION & FESTIVE WEAR
  {
    id: "occasion-wear",
    anchorId: "occasion-wear",
    title: "Occasion & Festive Wear",
    tagline: "Made to Make an Entrance",
    description: "Curated suites for Sangeet nights, cocktail receptions, Mehendi soirees, and festive pujas.",
    accentBadge: "Celebration Soiree",
    coverImage: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1200&q=85",
    samples: [
      {
        id: "occ-01",
        name: "Sangeet Emerald Drops & Dangler Set",
        category: "occasion",
        subCategory: "Occasion Sets",
        price: 430000,
        originalPrice: 465000,
        rating: 5.0,
        reviewCount: 35,
        image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Dynamic fluid necklace with graduated emerald cascades and dancing diamond droplets designed to catch stage lights during dance performances.",
        story: "Engineered with articulated links for maximum movement and brilliant sparkle.",
        karat: "18K Rose & White Gold",
        gemstone: "Zambian Emeralds (32 cts), Brilliant Cut Diamonds (12.5 cts)",
        weight: "98.6 grams",
        badge: "Sangeet Glamour",
        inStock: true,
        metalsAvailable: ["18K Rose Gold", "18K White Gold"],
        galleryCategoryId: "occasion-wear",
        sampleNumber: "Sample 01",
        purityBadge: "18K BIS & IGI Certified",
        artisanHours: 150,
        originGuild: "Mumbai Atelier",
        dimensionSpecs: "16 inch necklace with 2.8 inch danglers",
        instagramTag: "@pj_jewels_by_meghana #SangeetJewellery",
        details: {
          craftsmanship: "Articulated micro-prong settings.",
          gemstoneSpecs: "32 cts Emeralds, 12.5 cts Diamonds.",
          hallmark: "18K Hallmarked + IGI Certificate.",
          shipping: "Armored express."
        }
      },
      {
        id: "occ-02",
        name: "Reception Cocktail Crystal & Polki Set",
        category: "occasion",
        subCategory: "Occasion Sets",
        price: 380000,
        originalPrice: 410000,
        rating: 4.9,
        reviewCount: 28,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Glamorous cocktail composition featuring geometric Polki diamond settings, natural peach morganite, and modern architectural ear cuffs.",
        story: "A statement look for evening receptions and modern cocktail gowns.",
        karat: "18K Rose Gold",
        gemstone: "Polki Diamonds (14.2 cts), Peach Morganite (18 cts)",
        weight: "88.0 grams",
        badge: "Cocktail Modern",
        inStock: true,
        metalsAvailable: ["18K Rose Gold", "18K Yellow Gold"],
        galleryCategoryId: "occasion-wear",
        sampleNumber: "Sample 02",
        purityBadge: "18K BIS Hallmarked",
        artisanHours: 130,
        originGuild: "Bengaluru Modern Atelier",
        dimensionSpecs: "15 inch collar with matching ear cuffs",
        instagramTag: "@pj_jewels_by_meghana #CocktailJewels",
        details: {
          craftsmanship: "Geometric bezel and tension settings.",
          gemstoneSpecs: "14.2 cts Polki, 18 cts Morganite.",
          hallmark: "18K BIS.",
          shipping: "Insured express."
        }
      },
      {
        id: "occ-03",
        name: "Mehendi Floral Enamel Pastel Jewellery Set",
        category: "occasion",
        subCategory: "Occasion Sets",
        price: 240000,
        originalPrice: 265000,
        rating: 4.9,
        reviewCount: 22,
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Playful floral necklace and earrings enamelled in sunburst yellow, mint, and blush rose with uncut Polki accents.",
        story: "Designed for breezy outdoor Mehendi celebrations and floral lehengas.",
        karat: "22K Solid Gold",
        gemstone: "Polki Diamonds (8.5 cts), Multicolored Enamel",
        weight: "62.4 grams",
        badge: "Mehendi Joy",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold"],
        galleryCategoryId: "occasion-wear",
        sampleNumber: "Sample 03",
        purityBadge: "22K BIS 916",
        artisanHours: 105,
        originGuild: "Jaipur Enamel Guild",
        dimensionSpecs: "15 inch necklace + earrings",
        instagramTag: "@pj_jewels_by_meghana #MehendiJewels",
        details: {
          craftsmanship: "Champlevé floral enamelling.",
          gemstoneSpecs: "8.5 cts Polki.",
          hallmark: "BIS 916.",
          shipping: "Insured delivery."
        }
      },
      {
        id: "occ-04",
        name: "Festive Puja Antique Coin Necklace Set",
        category: "traditional",
        subCategory: "Occasion Sets",
        price: 310000,
        originalPrice: 335000,
        rating: 4.8,
        reviewCount: 30,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Classic 32-coin Lakshmi Kasu necklace with antique matte polish and matching lightweight stud earrings for Diwali and family pujas.",
        story: "A sacred heirloom invoking Lakshmi's blessings of eternal prosperity.",
        karat: "22K Antique Temple Gold",
        gemstone: "Kempu Ruby accents, Guttapusalu Pearls",
        weight: "84.5 grams",
        badge: "Festive Puja",
        inStock: true,
        metalsAvailable: ["22K Temple Gold", "22K Yellow Gold"],
        galleryCategoryId: "occasion-wear",
        sampleNumber: "Sample 04",
        purityBadge: "22K BIS 916",
        artisanHours: 115,
        originGuild: "Madurai Guild",
        dimensionSpecs: "18 inch chain + studs",
        instagramTag: "@pj_jewels_by_meghana #KasuMala",
        details: {
          craftsmanship: "Repoussé stamped coins.",
          gemstoneSpecs: "Natural rubies.",
          hallmark: "BIS 916.",
          shipping: "Insured courier."
        }
      },
      {
        id: "occ-05",
        name: "Contemporary Fusion Statement Collar",
        category: "occasion",
        subCategory: "Occasion Sets",
        price: 470000,
        originalPrice: 510000,
        rating: 5.0,
        reviewCount: 34,
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "An avant-garde collar intertwining traditional Jadau Polki flowers with sleek geometric rose gold architecture and South Sea pearl droplets.",
        story: "Celebrates the modern Indian woman who balances ancient heritage with global couture.",
        karat: "18K Rose Gold & 22K Jadau",
        gemstone: "Syndicate Polki (19.8 cts), South Sea Pearls (38 cts)",
        weight: "114.0 grams",
        badge: "Fusion Couture",
        inStock: true,
        metalsAvailable: ["18K Rose Gold", "22K Yellow Gold"],
        galleryCategoryId: "occasion-wear",
        sampleNumber: "Sample 05",
        purityBadge: "18K / 22K Certified",
        artisanHours: 165,
        originGuild: "Mumbai Atelier",
        dimensionSpecs: "15 inch collar",
        instagramTag: "@pj_jewels_by_meghana #FusionJewels",
        details: {
          craftsmanship: "Hybrid casting and Jadau setting.",
          gemstoneSpecs: "19.8 cts Polki, 38 cts Pearls.",
          hallmark: "BIS Hallmarked.",
          shipping: "Armored delivery."
        }
      }
    ]
  },

  // 5. EVERYDAY & MINIMAL HEIRLOOMS
  {
    id: "everyday-minimal",
    anchorId: "everyday-minimal",
    title: "Everyday & Minimal Heirlooms",
    tagline: "Daily Diamond Poetry",
    description: "Delicate, feather-light pieces curated for workwear, intimate dinners, and daily luxury.",
    accentBadge: "Modern Atelier",
    coverImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
    samples: [
      {
        id: "eve-01",
        name: "Delicate Solitaire Polki Pendant Chain",
        category: "everyday",
        subCategory: "Everyday Necklaces",
        price: 95000,
        originalPrice: 108000,
        rating: 4.9,
        reviewCount: 41,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "A single uncut Polki diamond bezel-set in warm 18K gold on a whisper-thin diamond-cut link chain.",
        story: "The quintessential daily signature piece that stays close to your heart.",
        karat: "18K Solid Gold",
        gemstone: "Uncut Polki Diamond (2.4 cts)",
        weight: "8.5 grams",
        badge: "Daily Signature",
        inStock: true,
        metalsAvailable: ["18K Yellow Gold", "18K Rose Gold", "18K White Gold"],
        galleryCategoryId: "everyday-minimal",
        sampleNumber: "Sample 01",
        purityBadge: "18K BIS 750",
        artisanHours: 25,
        originGuild: "Mumbai Modern Guild",
        dimensionSpecs: "16–18 inch adjustable cable chain",
        instagramTag: "@pj_jewels_by_meghana #MinimalPolki",
        details: {
          craftsmanship: "Hand-bezel micro rub-over setting.",
          gemstoneSpecs: "2.4 cts Uncut Polki.",
          hallmark: "BIS 750.",
          shipping: "Complimentary insured."
        }
      },
      {
        id: "eve-02",
        name: "Minimalist Handcrafted Gold Filigree Bangles",
        category: "everyday",
        subCategory: "Bracelets & Bangles",
        price: 185000,
        originalPrice: 205000,
        rating: 5.0,
        reviewCount: 32,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Pair of slender 22K gold bangles adorned with delicate honeycombed wire filigree and textured scalloped edges.",
        story: "Featherlight comfort designed for 24/7 stacking.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Pure Gold Filigree",
        weight: "36.2 grams (pair)",
        badge: "Daily Stacking",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold"],
        galleryCategoryId: "everyday-minimal",
        sampleNumber: "Sample 02",
        purityBadge: "22K BIS 916",
        artisanHours: 55,
        originGuild: "Bengal Filigree Guild",
        dimensionSpecs: "Available in 2.4, 2.6, 2.8 standard sizes",
        instagramTag: "@pj_jewels_by_meghana #GoldFiligree",
        details: {
          craftsmanship: "Hand-twisted gold wire filigree.",
          gemstoneSpecs: "Solid 22K gold.",
          hallmark: "BIS 916.",
          shipping: "Complimentary delivery."
        }
      },
      {
        id: "eve-03",
        name: "Subtle Everyday Pearl Drop Earrings",
        category: "everyday",
        subCategory: "Everyday Earrings",
        price: 68000,
        originalPrice: 76000,
        rating: 4.9,
        reviewCount: 44,
        image: "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Lustrous teardrop Basra pearls suspended from a textured 18K gold huggie hoop with screw-back comfort.",
        story: "Understated elegance that pairs seamlessly with crisp linen shirts and evening silks.",
        karat: "18K Solid Gold",
        gemstone: "Natural Basra Pearls (12 cts), Micro Diamonds",
        weight: "6.8 grams",
        badge: "Pearl Huggies",
        inStock: true,
        metalsAvailable: ["18K Yellow Gold", "18K Rose Gold"],
        galleryCategoryId: "everyday-minimal",
        sampleNumber: "Sample 03",
        purityBadge: "18K BIS 750",
        artisanHours: 20,
        originGuild: "Hyderabad Pearl Studio",
        dimensionSpecs: "1.2 inch drop with safety screw back",
        instagramTag: "@pj_jewels_by_meghana #PearlHuggies",
        details: {
          craftsmanship: "Hand-pegged pearl settings.",
          gemstoneSpecs: "12 cts Pearls, 0.4 cts Diamonds.",
          hallmark: "BIS 750.",
          shipping: "Insured delivery."
        }
      },
      {
        id: "eve-04",
        name: "Classic 22K Textured Gold Band",
        category: "everyday",
        subCategory: "Everyday Rings",
        price: 54000,
        originalPrice: 60000,
        rating: 5.0,
        reviewCount: 29,
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Hand-hammered 22K solid gold ring band with satin brushed edges and comfort-fit inner curvature.",
        story: "A modern heirloom band honoring age-old goldsmith hammering techniques.",
        karat: "22K Solid Gold (916 BIS)",
        gemstone: "Pure Gold",
        weight: "7.8 grams",
        badge: "Daily Band",
        inStock: true,
        metalsAvailable: ["22K Yellow Gold", "18K Rose Gold"],
        galleryCategoryId: "everyday-minimal",
        sampleNumber: "Sample 04",
        purityBadge: "22K BIS 916",
        artisanHours: 15,
        originGuild: "Mumbai Atelier",
        dimensionSpecs: "Width 3.5mm; custom ring sizes 10–22",
        instagramTag: "@pj_jewels_by_meghana #GoldBand",
        details: {
          craftsmanship: "Hand-hammered facet texturing.",
          gemstoneSpecs: "Solid 22K gold.",
          hallmark: "BIS 916.",
          shipping: "Complimentary shipping."
        }
      },
      {
        id: "eve-05",
        name: "Dainty Layered Chain with Emerald Accent",
        category: "everyday",
        subCategory: "Everyday Necklaces",
        price: 110000,
        originalPrice: 122000,
        rating: 4.9,
        reviewCount: 36,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
        hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
          "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85"
        ],
        description: "Double-layered 18K gold chain featuring a dainty faceted Colombian emerald drop paired with a bezel Polki charm.",
        story: "Effortless modern layering designed for daily grace and confidence.",
        karat: "18K Solid Gold",
        gemstone: "Colombian Emerald (1.8 cts), Polki Diamond (1.2 cts)",
        weight: "11.2 grams",
        badge: "Layered Dainty",
        inStock: true,
        metalsAvailable: ["18K Yellow Gold", "18K Rose Gold"],
        galleryCategoryId: "everyday-minimal",
        sampleNumber: "Sample 05",
        purityBadge: "18K BIS 750",
        artisanHours: 30,
        originGuild: "Mumbai Atelier",
        dimensionSpecs: "15 inch + 17 inch dual layered chain",
        instagramTag: "@pj_jewels_by_meghana #EmeraldLayer",
        details: {
          craftsmanship: "Dual chain connector with claw setting.",
          gemstoneSpecs: "1.8 cts Emerald, 1.2 cts Polki.",
          hallmark: "BIS 750.",
          shipping: "Armored insured."
        }
      }
    ]
  }
];
