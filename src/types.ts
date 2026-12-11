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
  /** Price in whole tenge. */
  price: number;
  /** Average monthly profit in whole tenge; null when there is none. */
  monthlyProfit: number | null;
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
