import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { FilterBar } from "../components/FilterBar";
import { ListingGrid } from "../components/ListingGrid";
import { ErrorState, LoadingState, StatusMessage } from "../components/StatusMessage";
import { useSettings } from "../context/SettingsContext";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFetch } from "../hooks/useFetch";
import type { Listing } from "../types";
import { DEFAULT_FILTERS, filtersToParams, listingsPath, parseFilters } from "../utils/filters";

const SEARCH_DELAY = 300;

export function ListingsPage() {
  const { t } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => parseFilters(searchParams));

  // The field reacts at once, the request waits until typing stops.
  const search = useDebouncedValue(filters.search, SEARCH_DELAY);
  const applied = useMemo(() => ({ ...filters, search }), [filters, search]);
  const { data, error, isLoading, retry } = useFetch<Listing[]>(listingsPath(applied));
  useDocumentTitle(t("listingsTitle"));

  // Keep filters in the address, so a reload, the Back button and a shared link restore them.
  useEffect(() => {
    const next = filtersToParams(applied).toString();
    if (next !== searchParams.toString()) setSearchParams(next, { replace: true });
  }, [applied, searchParams, setSearchParams]);

  return (
    <>
      <h1>{t("listingsTitle")}</h1>
      <FilterBar
        filters={filters}
        onChange={(change) => setFilters((current) => ({ ...current, ...change }))}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />
      <section aria-labelledby="results-title">
        <h2 id="results-title" className="results-title" aria-live="polite">
          {data ? t("found", { count: data.length }) : t("homeAll")}
        </h2>
        {isLoading && <LoadingState />}
        {error && <ErrorState onRetry={retry} />}
        {data?.length === 0 && <StatusMessage title={t("emptyListings")} hint={t("emptyListingsHint")} />}
        {data && data.length > 0 && <ListingGrid listings={data} />}
      </section>
    </>
  );
}
