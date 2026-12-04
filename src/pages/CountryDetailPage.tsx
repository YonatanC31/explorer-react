import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CountryRequestError } from '../api/countries';
import { Flag } from '../components/atoms/Flag';
import { CountryFact } from '../components/atoms/CountryFact';
import { LoadingState, ErrorState } from '../components/molecules/RequestState';
import { useCountryDetail } from '../hooks/useCountryDetail';
import { getCountryAlpha2 } from '../utils/country-codes';
import { formatCountryDetail, formatPopulation, getCapital } from '../utils/format';

export function CountryDetailPage() {
  const { code } = useParams<{ code: string }>();
  const { state, retry } = useCountryDetail(code);
  const title = state.status === 'success' ? state.data.names.common : 'Detalle del país';
  useEffect(() => {
    document.title = `${title} | Explorer App`;
  }, [title]);

  if (state.status !== 'success') {
    const missing =
      state.status === 'error' &&
      state.error instanceof CountryRequestError &&
      ['not-found', 'invalid-code'].includes(state.error.kind);
    return (
      <div className="detail-page">
        <Link to="/" className="button button-accent back-link">
          ← Atrás
        </Link>
        {state.status === 'loading' ? (
          <>
            <h1 className="detail-loading-title">Detalle del país</h1>
            <LoadingState message="Cargando información del país…" />
          </>
        ) : (
          <ErrorState
            heading="h1"
            title={missing ? 'No se encontró el país' : 'No se pudo cargar el detalle'}
            message={state.error.message}
            onRetry={missing ? undefined : retry}
          />
        )}
      </div>
    );
  }

  const country = state.data;
  const { nativeName, currencies, languages, domains } = formatCountryDetail(country);

  return (
    <div className="detail-page">
      <Link to="/" className="button button-accent back-link">
        ← Atrás
      </Link>
      <section className="detail-grid" aria-labelledby="detail-title">
        <div className="detail-flag">
          <Flag src={country.flag?.url_svg} countryName={country.names.common} />
        </div>
        <div className="detail-information">
          <h1 id="detail-title">{country.names.common}</h1>
          <div className="detail-facts">
            <dl>
              <CountryFact label="Nombre nativo" value={nativeName} />
              <CountryFact label="Población" value={formatPopulation(country.population)} />
              <CountryFact label="Región" value={country.region?.trim() || 'No disponible'} />
              <CountryFact label="Subregión" value={country.subregion?.trim() || 'No disponible'} />
              <CountryFact label="Capital" value={getCapital(country)} />
            </dl>
            <dl>
              <CountryFact label="Código" value={country.codes.alpha_2} />
              <CountryFact label="Dominio" value={domains} />
              <CountryFact label="Moneda" value={currencies} />
              <CountryFact label="Idiomas" value={languages} />
            </dl>
          </div>
          <section className="border-countries" aria-labelledby="border-title">
            <h2 id="border-title">Países fronterizos</h2>
            {country.borders?.length ? (
              <ul>
                {country.borders.map((border) => {
                  const alpha2 = getCountryAlpha2(border);
                  return (
                    <li key={border}>
                      {alpha2 ? (
                        <Link
                          className="border-link"
                          to={`/country/${alpha2}`}
                          aria-label={`Ver país fronterizo ${border}`}
                        >
                          {border}
                        </Link>
                      ) : (
                        <span className="border-link">{border} (sin enlace disponible)</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p>Sin fronteras terrestres.</p>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}
