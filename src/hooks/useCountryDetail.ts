import { useMemo } from "react";
import { CountryRequestError } from "../api/countries";
import type { CountryDetail } from "../types/country-detail";
import type { AsyncResource, AsyncState } from "../types/async-state";
import { useCountries } from "./useCountries";

export interface UseCountryDetailResult extends AsyncResource<CountryDetail> {}

export function useCountryDetail(
  code: string | undefined,
): UseCountryDetailResult {
  const countries = useCountries();
  const normalizedCode = code?.trim().toUpperCase() ?? "";
  const state = useMemo<AsyncState<CountryDetail>>(() => {
    if (!/^[A-Z]{2}$/.test(normalizedCode)) {
      return {
        status: "error",
        error: new CountryRequestError(
          "La dirección debe incluir un código de país de dos letras, por ejemplo SV.",
          "invalid-code",
        ),
      };
    }
    if (countries.state.status !== "success") return countries.state;
    const country = countries.state.data.find(
      (item) => item.codes.alpha_2 === normalizedCode,
    );
    return country
      ? { status: "success", data: country }
      : {
          status: "error",
          error: new CountryRequestError(
            `No se encontró un país con el código ${normalizedCode}.`,
            "not-found",
          ),
        };
  }, [countries.state, normalizedCode]);

  return { state, retry: countries.retry };
}
