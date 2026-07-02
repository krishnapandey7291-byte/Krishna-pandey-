export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  tags: string[];
  image: string;
  prepTime?: string;
  ingredients?: string[];
  winePairing?: string;
  spicyLevel?: 0 | 1 | 2 | 3;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'dishes' | 'ambience' | 'heritage';
  image: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableType: 'window' | 'booth' | 'grand-hall' | 'vip-lounge';
  notes?: string;
  status: 'confirmed' | 'pending';
  code: string;
}
