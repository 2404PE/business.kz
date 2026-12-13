export const LISTING_TYPES = ["business", "startup", "digital"] as const;
export const CATEGORIES = ["food", "beauty", "retail", "services", "production", "it"] as const;
export const CITIES = ["almaty", "astana", "shymkent", "karaganda", "aktobe", "online"] as const;

export type ListingType = (typeof LISTING_TYPES)[number];
export type Category = (typeof CATEGORIES)[number];
export type City = (typeof CITIES)[number];

export interface Listing {
  id: number;
  type: ListingType;
  category: Category;
  city: City;
  title: string;
  summary: string;
  description: string;

  price: number;

  monthlyProfit: number;
  foundedYear: number;
  assets: string[];
  createdAt: string;
}

export type NewListing = Omit<Listing, "id">;

export interface Inquiry {
  listingId: number;
  name: string;
  email: string;
  message: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface NewUser {
  name: string;
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
