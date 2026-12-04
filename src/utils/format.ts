import type { Country } from '../types/country';
import type { CountryDetail } from '../types/country-detail';

function formatList(values: readonly string[] | null | undefined): string {
  return (
    values
      ?.map((value) => value.trim())
      .filter(Boolean)
      .join(', ') || 'No disponible'
  );
}

export function formatPopulation(population: number | null | undefined): string {
  return typeof population === 'number' && Number.isFinite(population) && population >= 0
    ? new Intl.NumberFormat('es-SV').format(population)
    : 'No disponible';
}

export function getCapital(country: Country): string {
  return formatList(country.capitals?.map((capital) => capital.name));
}

export interface CountryDetailFields {
  nativeName: string;
  currencies: string;
  languages: string;
  domains: string;
}

export function formatCountryDetail(country: CountryDetail): CountryDetailFields {
  return {
    nativeName:
      Object.values(country.names.native ?? {})
        .map((name) => name.common?.trim() || name.official?.trim())
        .find(Boolean) || 'No disponible',
    currencies: formatList(
      country.currencies?.map((item) =>
        item.symbol ? `${item.name} (${item.symbol})` : item.name,
      ),
    ),
    languages: formatList(country.languages?.map((item) => item.name)),
    domains: formatList(country.tlds),
  };
}
