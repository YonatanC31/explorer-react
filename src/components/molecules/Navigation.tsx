import type { NavigationItem } from '../../types/navigation';
import { Link } from 'react-router-dom';

interface NavigationProps {
  items: readonly NavigationItem[];
  isOpen: boolean;
  onNavigate: () => void;
}

export function Navigation({ items, isOpen, onNavigate }: NavigationProps) {
  return (
    <nav id="primary-navigation" aria-label="Navegación principal" className={`navigation${isOpen ? ' is-open' : ''}`}>
      {items.map((item) => <Link key={item.href} to={item.href} onClick={onNavigate}>{item.label}</Link>)}
    </nav>
  );
}
