import { useMemo } from "react";
import type { ReactNode } from "react";
import { fetchCountries } from "../api/countries";
import { useAsyncResource } from "../hooks/useAsyncResource";
import { CountriesContext } from "./countries-context";
import type { CountriesContextValue } from "./countries-context";

interface CountriesProviderProps {
  children: ReactNode;
}

export function CountriesProvider({ children }: CountriesProviderProps) {
  const { state, retry } = useAsyncResource(fetchCountries);
  const value = useMemo<CountriesContextValue>(
    () => ({ state, retry }),
    [state, retry],
  );

  return (
    <CountriesContext.Provider value={value}>
      {children}
    </CountriesContext.Provider>
  );
}
