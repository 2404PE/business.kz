import { useFavorites } from "../context/FavoritesContext";
import type { Listing } from "../types";
import { ListingCard } from "./ListingCard";

export function ListingGrid({ listings }: { listings: Listing[] }) {
  const { ids, toggle } = useFavorites();
  return (
    <ul className="grid">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} isFavorite={ids.includes(listing.id)} onToggleFavorite={toggle} />
        </li>
      ))}
    </ul>
  );
}
