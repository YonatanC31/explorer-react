import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { Navigation } from '../molecules/Navigation';
import type { NavigationItem } from '../../types/navigation';

const items: readonly NavigationItem[] = [
  { label: 'Países', href: '/#paises' },
  { label: 'Buscar y filtrar', href: '/#filtros' },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="shell header-inner">
        <Link className="brand" to="/" onClick={() => setIsMenuOpen(false)}>
          <Icon name="globe" />
          <span>Explorer App</span>
        </Link>
        <Button
          variant="menu"
          className="menu-toggle"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} />
        </Button>
        <Navigation items={items} isOpen={isMenuOpen} onNavigate={() => setIsMenuOpen(false)} />
      </div>
    </header>
  );
}
