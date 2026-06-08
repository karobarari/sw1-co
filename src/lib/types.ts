// Shared domain types.
// When we move to Shopify, these shapes get populated from the Storefront API
// instead of the local mock data — the rest of the app won't need to change.

export type Tone = "noir" | "blush" | "sand";

export interface ProductSize {
  label: string; // e.g. "50ml"
  price: number; // in GBP
}

export interface Product {
  handle: string; // url slug, e.g. "no-1-noir"
  name: string;
  number: string; // e.g. "No.1"
  tone: Tone;
  family: string; // scent family, e.g. "Woody Amber"
  tagline: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  description: string;
  sizes: ProductSize[];
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  body: string[];
}

export interface CartItem {
  handle: string;
  name: string;
  number: string;
  tone: Tone;
  size: string;
  price: number;
  qty: number;
}
