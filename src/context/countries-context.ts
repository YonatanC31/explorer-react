import { createContext } from "react";
import type { AsyncResource } from "../types/async-state";
import type { CountryDetail } from "../types/country-detail";

export interface CountriesContextValue extends AsyncResource<CountryDetail[]> {}

export const CountriesContext = createContext<CountriesContextValue | null>(
  null,
);
