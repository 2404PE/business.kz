import { memo } from "react";
import { Link } from "react-router";
import { useSettings } from "../context/SettingsContext";
import type { Listing } from "../types";
import { formatPrice, paybackMonths } from "../utils/format";
import { Cover } from "./Cover";
import { FavoriteButton } from "./FavoriteButton";

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

/** Memoised: typing in the search field or toggling one favourite must not redraw every card. */
export const ListingCard = memo(function ListingCard({ listing, isFavorite, onToggleFavorite }: ListingCardProps) {
  const { t } = useSettings();
  const payback = paybackMonths(listing.price, listing.monthlyProfit);

  return (
    <article className="card">
      <Cover category={listing.category} />
      <div className="card__body">
        <p className="card__meta">
          {t(`type_${listing.type}`)} · {t(`city_${listing.city}`)}
        </p>
        <h3>
          <Link to={`/listings/${listing.id}`} className="card__link">
            {listing.title}
          </Link>
        </h3>
        <p>{listing.summary}</p>
        <p className="card__price">{formatPrice(listing.price)}</p>
        {payback !== null && (
          <p className="card__meta">
            {t("payback")}: {t("months", { count: payback })}
          </p>
        )}
      </div>
      <FavoriteButton id={listing.id} title={listing.title} isFavorite={isFavorite} onToggle={onToggleFavorite} />
    </article>
  );
});
