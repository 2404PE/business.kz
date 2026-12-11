import { ButtonLink } from "../components/Button";
import { ListingGrid } from "../components/ListingGrid";
import { ErrorState, LoadingState, StatusMessage } from "../components/StatusMessage";
import { useFavorites } from "../context/FavoritesContext";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFetch } from "../hooks/useFetch";
import type { Listing } from "../types";

export default function FavoritesPage() {
  const { t } = useSettings();
  const { ids } = useFavorites();
  // The whole catalogue is loaded once, so removing a favourite needs no new request.
  const { data, error, isLoading, retry } = useFetch<Listing[]>("/listings");
  const favorites = data?.filter((listing) => ids.includes(listing.id));
  useDocumentTitle(t("favoritesTitle"));

  return (
    <>
      <h1>{t("favoritesTitle")}</h1>
      <section aria-labelledby="favorites-found">
        <h2 id="favorites-found" className="results-title" aria-live="polite">
          {favorites ? t("found", { count: favorites.length }) : t("favoritesTitle")}
        </h2>
        {isLoading && <LoadingState />}
        {error && <ErrorState onRetry={retry} />}
        {favorites?.length === 0 && (
          <StatusMessage title={t("favoritesEmpty")} hint={t("favoritesEmptyHint")}>
            <ButtonLink to="/listings">{t("heroCta")}</ButtonLink>
          </StatusMessage>
        )}
        {favorites && favorites.length > 0 && <ListingGrid listings={favorites} />}
      </section>
    </>
  );
}
