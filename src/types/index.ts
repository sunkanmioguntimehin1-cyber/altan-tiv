// src/types/index.ts - Create this file for shared types

export interface User {
  id: string;
  full_name: string;
  email: string;
  phone_number?: string;
  is_account_verified?: string;
  bio?: string | null;
  gender?: string | null;
  region?: string | null;
  status?: string;
  follower_count?: number;
  following_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[][];
  amount: string;
  seller: User;
  location?: string;
  is_active?: number;
  product_like?: number;
  product_review_count?: number | null;
  product_avg_rating?: number | null;
  comments_count?: number;
  distance_km?: string;
  category: Category;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Comment {
  id: string;
  comment: string;
  commenter: User;
  created_at: string;
  updated_at?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  senderId: string;
  receiverId: string;
  receiverName?: string;
  createdAt: Date | { toDate: () => Date };
  readStatus?: boolean;
}

export interface LocationDetails {
  latitude: number;
  longitude: number;
  state: string;
  country: string;
  zipCode: string;
  city: string;
  address: string;
}

export interface AutocompleteItem {
  place_id: string;
  description: string;
  structured_formatting?: {
    main_text: string;
    secondary_text: string;
  };
}

export interface SelectItem {
  title: string;
  value: string;
  price?: string;
}

export interface ChatMessagesState {
  otherUserId?: string;
  seller?: {
    id?: string;
    full_name?: string;
  };
  name?: string;
  currentUserName?: string;
  currentUserId?: string;
}
