import { Link } from "react-router";
import { ButtonLink } from "../components/Button";
import { ListingGrid } from "../components/ListingGrid";
import { ErrorState, LoadingState, StatusMessage } from "../components/StatusMessage";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFetch } from "../hooks/useFetch";
import { LISTING_TYPES, type Listing } from "../types";

const TYPE_HINTS = {
  business: "typeHintBusiness",
  startup: "typeHintStartup",
  digital: "typeHintDigital",
} as const;

export function HomePage() {
  const { t } = useSettings();
  const { data, error, isLoading, retry } = useFetch<Listing[]>("/listings?_sort=createdAt&_order=desc&_limit=4");
  useDocumentTitle(t("navHome"));

  return (
    <>
      <section className="hero">
        <h1>{t("heroTitle")}</h1>
        <p>{t("heroText")}</p>
        <div className="actions">
          <ButtonLink to="/listings">{t("heroCta")}</ButtonLink>
          <ButtonLink to="/sell" variant="secondary">{t("heroSell")}</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="types-title">
        <h2 id="types-title">{t("homeTypes")}</h2>
        <ul className="grid grid--fit">
          {LISTING_TYPES.map((type) => (
            <li key={type}>
              <Link to={`/listings?type=${type}`} className="tile">
                <strong>{t(`type_${type}`)}</strong>
                <span>{t(TYPE_HINTS[type])}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="latest-title">
        <h2 id="latest-title">{t("homeLatest")}</h2>
        {isLoading && <LoadingState />}
        {error && <ErrorState onRetry={retry} />}
        {data?.length === 0 && <StatusMessage title={t("emptyListings")} />}
        {data && data.length > 0 && <ListingGrid listings={data} />}
        <ButtonLink to="/listings" variant="secondary">{t("homeAll")}</ButtonLink>
      </section>
    </>
  );
}
