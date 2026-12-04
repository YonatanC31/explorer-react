import type { Country } from './country';

export interface CountryDetail extends Country {
  names: Country['names'] & {
    native?: Record<string, { common?: string | null; official?: string | null }> | null;
  };
  subregion?: string | null;
  tlds?: string[] | null;
  currencies?: { code: string; name: string; symbol?: string | null }[] | null;
  languages?: { name: string; native_name?: string | null }[] | null;
  borders?: string[] | null;
}
