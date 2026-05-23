export type Category = 'Fashion' | 'Tech' | 'Food' | 'Entertainment' | 'Services' | 'Parking';

export interface Store {
  id: string;
  name: string;
  category: Category;
  floor: number; // 0 = GF, 1 = L1, 2 = L2
  locationCode: string;
  gridX: number; // For blueprint layout
  gridY: number; // For blueprint layout
  color: string; // Tailwind bg color class
  busyLevel: 'Low' | 'Medium' | 'High';
  crowdPercentage: number;
  description: string;
  tags: string[];
  isOpen: boolean;
  closingTime: string;
  deal?: {
    title: string;
    description: string;
    code: string;
    discountPercent: number;
    expiry: string;
  };
  menu?: MenuItem[];
  popularProducts?: ProductItem[];
}

export interface MenuItem {
  name: string;
  price: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  calories: number;
  rating: number;
  image?: string;
}

export interface ProductItem {
  name: string;
  price: string;
  rating: number;
  inStock: boolean;
  image?: string;
}

export interface ParkingSpace {
  id: string;
  level: 'P1' | 'P2';
  row: string;
  number: number;
  status: 'Available' | 'Occupied' | 'Reserved';
  x: number;
  y: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestions?: string[];
  fashionRecs?: FashionRecommendation[];
}

export interface FashionRecommendation {
  storeName: string;
  itemName: string;
  price: string;
  why: string;
  image?: string;
}

export interface DevServerState {
  parkingSpaces: ParkingSpace[];
  crowdLevel: number;
  activePromotionsCount: number;
}
