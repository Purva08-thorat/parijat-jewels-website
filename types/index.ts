export type JewelleryCategory = 'bridal' | 'occasional' | 'casual' | 'party-wear' | 'traditional' | 'everyday' | 'occasion' | 'all' | string;

export type MetalType = '22K Yellow Gold' | '18K Rose Gold' | 'Platinum' | 'Antique Jadau Gold' | '22K Temple Gold' | '18K White Gold' | '24K Gold Dipped Silver' | '92.5 Sterling Silver' | '18K Antique Gold' | 'Oxidized Silver-Gold' | '18K Solid Gold' | '18K / 22K Certified' | '18K Gold & Oxidized Silver Setting' | string;

export interface JewelleryProduct {
  id: string;
  name: string;
  category: 'bridal' | 'occasional' | 'casual' | 'party-wear' | 'traditional' | 'everyday' | 'occasion' | string;
  subCategory: string;
  price: number; // in INR
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  hoverImage: string;
  gallery: string[];
  description: string;
  story: string;
  karat: string;
  gemstone: string;
  weight: string;
  badge?: string;
  inStock: boolean;
  metalsAvailable: MetalType[];
  sizes?: string[];
  details: {
    craftsmanship: string;
    gemstoneSpecs: string;
    hallmark: string;
    shipping: string;
  };
}

export interface CartItem {
  product: JewelleryProduct;
  selectedMetal: MetalType;
  selectedSize?: string;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  productName: string;
  verified: boolean;
}

export interface OrderCustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  apartment: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  deliveryNotes?: string;
  paymentMethod: 'whatsapp_order' | 'upi' | 'card' | 'netbanking' | 'cod';
}

export interface CompletedOrder {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  customer: OrderCustomerInfo;
  estimatedDelivery: string;
}
