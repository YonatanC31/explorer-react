import { useEffect } from 'react';
import type { UseCountriesResult } from '../hooks/useCountries';
import type { UseSearchResult } from '../hooks/useSearch';
import { Header } from '../components/organisms/Header';
import { CountryGrid } from '../components/organisms/CountryGrid';
import { EmptyState } from '../components/molecules/EmptyState';
import { ErrorState, LoadingState } from '../components/molecules/RequestState';

export interface HomePageProps {
  countries: UseCountriesResult;
  search: UseSearchResult;
  onSelect: (code: string) => void;
}

export function HomePage({ countries: { state, retry }, search, onSelect }: HomePageProps) {
  useEffect(() => {
    document.title = 'Explorer App | Países';
  }, []);

  return (
    <>
      <Header
        title="Explora los países"
        query={search.query}
        region={search.region}
        disabled={state.status !== 'success'}
        onQueryChange={search.setQuery}
        onRegionChange={search.setRegion}
        onReset={search.reset}
      >
        <p>Consulte sus datos y encuentre países por nombre o región.</p>
      </Header>
      <section id="paises" tabIndex={-1} aria-label="Listado de países" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' ? (
          <LoadingState />
        ) : state.status === 'error' ? (
          <ErrorState message={state.error.message} onRetry={retry} />
        ) : (
          <>
            <p className="results-count" role="status" aria-live="polite">
              {search.hasFilters
                ? `${search.total} ${search.total === 1 ? 'país encontrado' : 'países encontrados'}`
                : `Mostrando ${search.visibleCountries.length} de ${search.total} países. Busque por nombre o región para consultar el resto.`}
            </p>
            {state.data.length === 0 ? (
              <section className="empty-state">
                <h2>No hay países disponibles</h2>
                <p>La fuente devolvió una lista vacía.</p>
              </section>
            ) : search.visibleCountries.length ? (
              <CountryGrid countries={search.visibleCountries} onSelect={onSelect} />
            ) : (
              <EmptyState onReset={search.reset} />
            )}
          </>
        )}
      </section>
    </>
  );
}
