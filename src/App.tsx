import { useNavigate } from 'react-router-dom';
import { useCountries } from './hooks/useCountries';
import { useSearch } from './hooks/useSearch';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  const countries = useCountries();
  const search = useSearch(countries.state.status === 'success' ? countries.state.data : []);
  const navigate = useNavigate();

  function handleSelect(code: string): void {
    navigate(`/country/${encodeURIComponent(code.trim().toUpperCase())}`);
  }

  return <AppRoutes countries={countries} search={search} onSelect={handleSelect} />;
}
