import { Component } from "react";
import type { ReactNode } from "react";
import { Button } from "../atoms/Button";

interface RouteErrorBoundaryProps {
  children: ReactNode;
}
interface RouteErrorBoundaryState {
  failed: boolean;
}

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { failed: true };
  }

  render(): ReactNode {
    if (this.state.failed) {
      return (
        <section className="request-state" role="alert">
          <h1>No se pudo abrir la vista</h1>
          <p>
            Revise su conexión y recargue la aplicación para volver a intentar.
          </p>
          <Button onClick={() => window.location.reload()}>
            Recargar aplicación
          </Button>
        </section>
      );
    }
    return this.props.children;
  }
}
