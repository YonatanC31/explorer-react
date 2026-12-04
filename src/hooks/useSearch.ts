import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Country } from "../types/country";
import { filterCountries } from "../utils/filter";

export interface UseSearchResult {
  query: string;
  region: string;
  visibleCountries: Country[];
  total: number;
  hasFilters: boolean;
  setQuery: (value: string) => void;
  setRegion: (value: string) => void;
  reset: () => void;
}

export function useSearch(countries: Country[]): UseSearchResult {
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [region, setRegionValue] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    timer.current = setTimeout(() => setAppliedQuery(query), 300);
    return () => clearTimeout(timer.current);
  }, [query]);

  const filtered = useMemo(
    () => filterCountries(countries, appliedQuery, region),
    [countries, appliedQuery, region],
  );
  const hasFilters = appliedQuery.trim() !== "" || region !== "";
  const visibleCountries = useMemo(
    () => (hasFilters ? filtered : filtered.slice(0, 8)),
    [filtered, hasFilters],
  );

  const setRegion = useCallback(
    (value: string): void => {
      clearTimeout(timer.current);
      setAppliedQuery(query);
      setRegionValue(value);
    },
    [query],
  );

  const reset = useCallback((): void => {
    clearTimeout(timer.current);
    setQuery("");
    setAppliedQuery("");
    setRegionValue("");
  }, []);

  return {
    query,
    region,
    visibleCountries,
    total: filtered.length,
    hasFilters,
    setQuery,
    setRegion,
    reset,
  };
}
