import { useState } from "react";
import { Link, useParams } from "react-router";
import { ApiError } from "../api/client";
import { Button, ButtonLink } from "../components/Button";
import { Cover } from "../components/Cover";
import { FavoriteButton } from "../components/FavoriteButton";
import { InquiryForm } from "../components/InquiryForm";
import { Modal } from "../components/Modal";
import { ErrorState, LoadingState, StatusMessage } from "../components/StatusMessage";
import { Tabs } from "../components/Tabs";
import { useFavorites } from "../context/FavoritesContext";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFetch } from "../hooks/useFetch";
import type { Listing } from "../types";
import { formatPrice, paybackMonths } from "../utils/format";

export default function ListingPage() {
  const { t } = useSettings();
  const { id = "" } = useParams();
  const { data, error, isLoading, retry } = useFetch<Listing>(`/listings/${encodeURIComponent(id)}`);
  const isMissing = error instanceof ApiError && error.status === 404;
  useDocumentTitle(data?.title ?? t("listingsTitle"));

  return (
    <>
      <Link to="/listings" className="back-link">← {t("back")}</Link>
      {isLoading && <LoadingState />}
      {isMissing && (
        <>
          <h1>{t("listingNotFound")}</h1>
          <StatusMessage title={t("listingNotFoundHint")}>
            <ButtonLink to="/listings">{t("homeAll")}</ButtonLink>
          </StatusMessage>
        </>
      )}
      {error && !isMissing && <ErrorState onRetry={retry} />}
      {data && <ListingDetails listing={data} />}
    </>
  );
}

function ListingDetails({ listing }: { listing: Listing }) {
  const { t } = useSettings();
  const { ids, toggle } = useFavorites();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const payback = paybackMonths(listing.price, listing.monthlyProfit);

  return (
    <article className="details">
      <Cover category={listing.category} label={t(`category_${listing.category}`)} />
      <div>
        <p className="card__meta">
          {t(`type_${listing.type}`)} · {t(`category_${listing.category}`)} · {t(`city_${listing.city}`)}
        </p>
        <h1>{listing.title}</h1>
        <p className="details__price">{formatPrice(listing.price)}</p>
        <div className="actions">
          <Button onClick={() => setIsModalOpen(true)}>{t("contact")}</Button>
          <FavoriteButton id={listing.id} title={listing.title} isFavorite={ids.includes(listing.id)} onToggle={toggle} />
        </div>

        <Tabs defaultValue="about">
          <Tabs.List label={t("tabsLabel")}>
            <Tabs.Tab value="about">{t("tabAbout")}</Tabs.Tab>
            <Tabs.Tab value="money">{t("tabMoney")}</Tabs.Tab>
            <Tabs.Tab value="assets">{t("tabAssets")}</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="about">
            <p>{listing.description}</p>
          </Tabs.Panel>
          <Tabs.Panel value="money">
            <dl className="facts">
              <dt>{t("price")}</dt>
              <dd>{formatPrice(listing.price)}</dd>
              <dt>{t("profit")}</dt>
              <dd>{listing.monthlyProfit > 0 ? formatPrice(listing.monthlyProfit) : t("noData")}</dd>
              <dt>{t("payback")}</dt>
              <dd>{payback === null ? t("noData") : t("months", { count: payback })}</dd>
              <dt>{t("founded")}</dt>
              <dd>{listing.foundedYear}</dd>
            </dl>
          </Tabs.Panel>
          <Tabs.Panel value="assets">
            {listing.assets.length > 0 ? (
              <ul>
                {listing.assets.map((asset) => (
                  <li key={asset}>{asset}</li>
                ))}
              </ul>
            ) : (
              <p>{t("noData")}</p>
            )}
          </Tabs.Panel>
        </Tabs>
      </div>

      {isModalOpen && (
        <Modal title={t("inquiryTitle")} onClose={() => setIsModalOpen(false)}>
          <InquiryForm listingId={listing.id} />
        </Modal>
      )}
    </article>
  );
}
