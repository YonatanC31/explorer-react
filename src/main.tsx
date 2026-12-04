import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { CountriesProvider } from "./context/CountriesProvider";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("No se encontró el elemento raíz de la aplicación.");

createRoot(root).render(
  <StrictMode>
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <CountriesProvider>
        <App />
      </CountriesProvider>
    </BrowserRouter>
  </StrictMode>,
);
