import { useContext } from "react";
import { CountriesContext } from "../context/countries-context";
import type { CountriesContextValue } from "../context/countries-context";

export interface UseCountriesResult extends CountriesContextValue {}

export function useCountries(): UseCountriesResult {
  const context = useContext(CountriesContext);
  if (!context)
    throw new Error(
      "useCountries debe utilizarse dentro de CountriesProvider.",
    );
  return context;
}
