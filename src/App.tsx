import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useCountries } from "./hooks/useCountries";
import { useSearch } from "./hooks/useSearch";
import { AppRoutes } from "./routes/AppRoutes";
import type { Country } from "./types/country";

const EMPTY_COUNTRIES: Country[] = [];

export default function App() {
  const countries = useCountries();
  const search = useSearch(
    countries.state.status === "success"
      ? countries.state.data
      : EMPTY_COUNTRIES,
  );
  const navigate = useNavigate();

  const handleSelect = useCallback(
    (code: string): void => {
      const normalizedCode = code.trim().toUpperCase();
      if (normalizedCode)
        navigate(`/country/${encodeURIComponent(normalizedCode)}`);
    },
    [navigate],
  );

  return (
    <AppRoutes countries={countries} search={search} onSelect={handleSelect} />
  );
}
