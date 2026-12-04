import { fetchCountries } from '../api/countries';
import type { Country } from '../types/country';
import type { AsyncResource } from '../types/async-state';
import { useAsyncResource } from './useAsyncResource';

export interface UseCountriesResult extends AsyncResource<Country[]> {}

export function useCountries(): UseCountriesResult {
  return useAsyncResource<Country[]>(fetchCountries);
}
