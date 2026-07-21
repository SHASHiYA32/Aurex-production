export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarUrl?: string;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  category: 'Keyboards' | 'Audio' | 'Workspace' | 'Lighting' | 'Accessories';
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  specs: ProductSpec[];
  options: {
    name: string;
    choices: string[];
  }[];
  reviews: Review[];
  isNew?: boolean;
  isFeatured?: boolean;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: { [key: string]: string };
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  items: {
    productName: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  totalAmount: number;
  trackingNumber: string;
  estimatedDelivery: string;
  shippingAddress: string;
  timeline: {
    status: string;
    description: string;
    time: string;
    completed: boolean;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  tier: 'Silver' | 'Gold' | 'Platinum' | 'Elite Black';
  points: number;
  joinedDate: string;
  phone: string;
  address: string;
}

export type ViewType = 
  | 'landing' 
  | 'products' 
  | 'product-detail' 
  | 'tracking' 
  | 'profile' 
  | 'contact' 
  | 'about' 
  | 'policies'
  | 'login'
  | 'register';
