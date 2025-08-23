
import type { ReactNode } from "react";

export interface Review {
    id: string;
    reviewerName: string;
    reviewerImage: string;
    rating: number;
    title: string;
    comment: string;
    date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  subcategory: string;
  seller: {
    name: string;
    rating: number;
    reviews: number;
  };
  variants: {
    size?: string[];
    color?: string[];
  };
  stock: number;
  rating: number;
  reviews: number;
  productReviews?: Review[];
  status: 'Approved' | 'Pending' | 'Rejected';
}

export interface Category {
  id: string;
  name: string;
  icon: ReactNode;
}

export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  contact: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shipping: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}
