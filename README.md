# Explorer App con React — Yonatan Chicas

Laboratorio 3: integración y cierre de Explorer App con **React 18, TypeScript, React Router v6, Vite, Tailwind CSS v4 y pnpm**.

## Ejecución

Necesita Node.js 22.12 o 24 y pnpm. Si no tiene pnpm, ejecute una vez `npm install -g pnpm@11.25.0`.

Descargue **Code → Download ZIP**, extraiga el archivo y abra una terminal en la carpeta que contiene `package.json`:

```bash
pnpm install
pnpm run dev
```

Abra la dirección indicada en la terminal, normalmente `http://127.0.0.1:5174/`. Mantenga la terminal abierta.

## Funcionalidades

- Carga asíncrona tipada con estados de carga, vacío y error, cancelación y reintento.
- Búsqueda por nombre con debounce de 300 ms y filtro por región combinado.
- Ocho tarjetas iniciales; los filtros consultan los 250 países disponibles.
- Detalle en `/country/:code`, navegación por fronteras y regreso al listado conservando los filtros.
- Respuestas comprensibles para códigos inexistentes y rutas no válidas.
- Menú móvil, diseño adaptable y modo oscuro según el sistema.

## Organización

- `components/atoms`, `molecules` y `organisms`: componentes reutilizables con props tipadas.
- `pages/`: listado, detalle y página no encontrada.
- `routes/AppRoutes.tsx`: rutas `/`, `/country/:code` y ruta no válida.
- `hooks/`: `useCountries`, `useSearch`, `useCountryDetail` y gestión asíncrona compartida.
- `api/`: petición `fetch`, validación del JSON y búsqueda del detalle por código.
- `types/` y `utils/`: interfaces, filtros, formato y equivalencias de códigos fronterizos.
- `public/data/` y `public/flags/`: datos y banderas locales.

`CountryGrid` recibe `countries: Country[]` y `onSelect: (code: string) => void`, utiliza `map()` y el código como `key`. `CountryCard` compone Flag y Badge; «Ver más» comunica el código al padre y abre su ruta. App integra los hooks y conserva los filtros mientras cambia la página. Header transmite las props a SearchBar y RegionFilter y representa `children`.

## Datos y configuración

Se utiliza el [JSON del material de clase](https://github.com/Kcruz080492/explorer-react/blob/main/public/data/countries.json). Se conservan los 250 registros con código alpha-2 válido, se omiten cuatro registros sin código y se incluyen únicamente los campos utilizados. Las banderas se sirven localmente y se conserva la licencia en `public/data/LICENSE.txt`. No se necesitan claves ni variables de entorno.

Las etiquetas fronterizas alpha-3, como `GTM`, se convierten a alpha-2, como `GT`, mediante la [tabla de referencia de S33](https://github.com/Kcruz080492/explorer-react/blob/main/src/utils/country-codes.ts). `vercel.json` configura el alojamiento para abrir y recargar las rutas del detalle.

## Migración de Vanilla TypeScript a React

El renderizado manual del DOM se sustituyó por componentes y props. Se conservaron y adaptaron la búsqueda normalizada y el formato de población con `Intl.NumberFormat`. Los tipos se ajustaron del contrato anterior `name`/`cca3` al contrato de clase `names`/`codes`/`capitals`.

La petición y validación se adaptaron al nuevo JSON; los efectos y sus cancelaciones se trasladaron a hooks. React Router sustituye el detalle modal y permite consultar un país mediante su URL.

## Refactor y comprobaciones

Se centralizó la limpieza, el reintento y el descarte de respuestas obsoletas en `useAsyncResource`. También se extrajo `formatCountryDetail` para simplificar la página y compartir las alternativas de campos ausentes. Se verificó que los resultados y la navegación se conservaran.

```bash
pnpm run lint
pnpm run build
pnpm run preview
```

Lint y build completados. Se ejecutaron 16 comprobaciones funcionales en una copia temporal, conservando este repositorio sin dependencias de pruebas adicionales. `.gitignore` excluye `node_modules`, `dist` y `.vercel`.

## Evidencias y entrega

- [Pull Request del laboratorio](https://github.com/YonatanC31/explorer-react/pull/1).
- [Comprobaciones, observaciones y autoevaluación](./evidencias/verificacion.md).
- [Aplicación publicada en Vercel](https://explorer-react-lab3.vercel.app/).
- [Versión entregada: entrega-lab-3](https://github.com/YonatanC31/explorer-react/tree/entrega-lab-3).
- Capturas en móvil: [listado](./evidencias/listado-movil.png) y [detalle](./evidencias/detalle-movil.png).
- Estados revisados: [carga](./evidencias/estado-carga.png), [sin resultados](./evidencias/estado-vacio.png) y [error](./evidencias/estado-error.png). El reintento recuperó el listado.
- [Informe inicial de Lighthouse, modo móvil](./evidencias/lighthouse-mobile.json): rendimiento **99**, accesibilidad **100** y buenas prácticas **100**. Medido el 3 de diciembre de 2026.

Listado y detalle en escritorio:

![Listado de países](./evidencias/listado-escritorio.png)

![Detalle de El Salvador](./evidencias/detalle-escritorio.png)

La URL de detalle se abrió y recargó correctamente en Vercel. Queda como mejora posterior servir un `robots.txt` propio; la auditoría inicial identifica que esa ruta devuelve HTML.

En Canvas se entregan los enlaces de GitHub y Vercel, la referencia del commit de cierre y una síntesis de las comprobaciones y aspectos pendientes.
