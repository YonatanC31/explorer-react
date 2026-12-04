import type { Country } from "../../types/country";
import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { formatPopulation, getCapital } from "../../utils/format";
import { Flag } from "../atoms/Flag";
import { CountryFact } from "../atoms/CountryFact";
import { Badge } from "../atoms/Badge";

interface CountryCardProps {
  country: Country;
  onSelect: (code: string) => void;
  initiallyVisible?: boolean;
}

export const CountryCard = memo(function CountryCard({
  country,
  onSelect,
  initiallyVisible = false,
}: CountryCardProps) {
  function handleSelect(event: MouseEvent<HTMLAnchorElement>): void {
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    onSelect(country.codes.alpha_2);
  }

  return (
    <article
      className="country-card bg-white dark:bg-slate-800"
      aria-labelledby={`country-${country.codes.alpha_2}`}
    >
      <Flag
        src={country.flag?.url_svg}
        countryName={country.names.common}
        loading={initiallyVisible ? "eager" : "lazy"}
      />
      <div className="card-content">
        <h2 id={`country-${country.codes.alpha_2}`}>{country.names.common}</h2>
        <dl>
          <CountryFact
            label="Población"
            value={formatPopulation(country.population)}
          />
          <CountryFact
            label="Región"
            value={<Badge region={country.region} />}
          />
          <CountryFact label="Capital" value={getCapital(country)} />
        </dl>
        <Link
          to={`/country/${encodeURIComponent(country.codes.alpha_2)}`}
          className="button button-accent select-country"
          onClick={handleSelect}
          aria-label={`Ver más sobre ${country.names.common}`}
        >
          Ver más
        </Link>
      </div>
    </article>
  );
});
import { memo } from "react";
