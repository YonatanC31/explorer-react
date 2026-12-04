import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="request-state">
      <h1>Página no encontrada</h1>
      <p>La dirección que abrió no corresponde a una página de Explorer App.</p>
      <Link to="/" className="button button-accent">
        Volver al listado
      </Link>
    </section>
  );
}
