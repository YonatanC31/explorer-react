import { useCallback } from 'react';
import { fetchCountryByCode } from '../api/countries';
import type { CountryDetail } from '../types/country-detail';
import type { AsyncResource } from '../types/async-state';
import { useAsyncResource } from './useAsyncResource';

export interface UseCountryDetailResult extends AsyncResource<CountryDetail> {}

export function useCountryDetail(code: string | undefined): UseCountryDetailResult {
  const request = useCallback(
    (signal: AbortSignal) => fetchCountryByCode(code ?? '', signal),
    [code],
  );
  return useAsyncResource<CountryDetail>(request);
}
