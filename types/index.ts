export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
}

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
