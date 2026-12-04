import type { FormEvent, JSX, ReactNode } from 'react';
import { Button } from '../atoms/Button';
import { SearchBar } from '../molecules/SearchBar';
import { RegionFilter } from '../molecules/RegionFilter';

interface HeaderProps {
  title: string;
  children: ReactNode;
  query: string;
  region: string;
  disabled?: boolean;
  onQueryChange: (query: string) => void;
  onRegionChange: (region: string) => void;
  onReset: () => void;
}

export function Header({
  title,
  children,
  query,
  region,
  disabled,
  onQueryChange,
  onRegionChange,
  onReset,
}: HeaderProps): JSX.Element {
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
  }

  return (
    <header className="header-content">
      <div className="page-heading">
        <h1>{title}</h1>
        <div className="header-description">{children}</div>
      </div>
      <form
        id="filtros"
        tabIndex={-1}
        className="filter-bar"
        role="search"
        aria-label="Buscar y filtrar países"
        onSubmit={handleSubmit}
      >
        <SearchBar query={query} disabled={disabled} onQueryChange={onQueryChange} />
        <RegionFilter region={region} disabled={disabled} onRegionChange={onRegionChange} />
        <Button variant="secondary" disabled={disabled || (!query && !region)} onClick={onReset}>
          Limpiar filtros
        </Button>
      </form>
    </header>
  );
}
