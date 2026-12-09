# Explorer App - Yonatan Chicas

Aplicación de países con React 18, TypeScript, React Router v6, Vite y Tailwind CSS. Tercer parcial: datos compartidos con Context API, navegación y revisión de rendimiento y accesibilidad.

## Ejecución

Necesita Node.js 22.12 o 24 y pnpm. Si no tiene pnpm, ejecute una vez `npm install -g pnpm@11.25.0`.

Descargue **Code → Download ZIP**, extraiga el archivo y abra una terminal en la carpeta que contiene `package.json`:

```bash
pnpm install
pnpm run dev
```

Abra la dirección que indique la terminal, normalmente `http://127.0.0.1:5174/`. Mantenga la terminal abierta. No necesita claves ni variables de entorno.

## Qué puede comprobar

- Búsqueda por nombre con debounce de 300 ms y región combinada. Se muestran ocho países inicialmente y los filtros consultan los 250 registros.
- Detalle en `/country/:code`, navegación por fronteras y regreso conservando filtros.
- Estados de carga, vacío y error; cancelación y reintento.
- Menú móvil, cuatro tarjetas por fila en escritorio y adaptación a pantallas pequeñas.
- Context API para reutilizar los datos entre listado y detalle; detalle con `lazy` y `Suspense`, tarjetas con `memo` e imágenes con dimensiones y carga diferida cuando corresponde.

## Organización y datos

`src/components/` contiene átomos, moléculas y organismos con props tipadas. `CountryGrid` recibe `Country[]` y `onSelect`, crea las tarjetas con `map()` y utiliza el código como `key`. `CountryCard` compone Flag y Badge. Header recibe `children` y transmite los callbacks a los controles.

`App.tsx` conserva los filtros. `context/` comparte los datos; `hooks/` gestiona búsqueda y carga; `api/` realiza y valida la petición; `routes/` define las rutas; `pages/` representa las vistas; `types/` y `utils/` contienen interfaces y funciones auxiliares.

Se utiliza el [JSON de clase](https://github.com/Kcruz080492/explorer-react/blob/main/public/data/countries.json), con los 250 registros de código válido y los campos utilizados. Los datos y las banderas se incluyen en `public/`; su licencia está en `public/data/LICENSE.txt`. Las fronteras alpha-3 se convierten a alpha-2 con la [tabla de referencia de S33](https://github.com/Kcruz080492/explorer-react/blob/main/src/utils/country-codes.ts).

La versión React sustituye el DOM manual de Vanilla por componentes y hooks; adapta los tipos al JSON de clase y conserva el filtrado y el formato de población. `vercel.json` permite recargar rutas del detalle y `robots.txt` identifica el acceso de los rastreadores.

## Comprobación y evidencias

```bash
pnpm run lint
pnpm run build
pnpm run preview
```

Lint y build completados. El 8 de diciembre de 2026 pasaron las 20 comprobaciones funcionales en una copia temporal limpia. `.gitignore` excluye `node_modules`, `dist` y `.vercel`.

- [Versión del tercer parcial: entrega-parcial-3](https://github.com/YonatanC31/explorer-react/tree/entrega-parcial-3) y [revisión de cambios](https://github.com/YonatanC31/explorer-react/pull/2).
- [Informe del parcial](./evidencias/parcial-3/informe.pdf): WCAG 2.2, teclado, contraste, capturas de móvil y tablet y resultados de WAVE, axe y Lighthouse.
- [Lighthouse móvil en producción](./evidencias/parcial-3/lighthouse-publico-movil.json): rendimiento **90**, accesibilidad **100**, buenas prácticas **100** y SEO **100**, el 8 de diciembre de 2026. La comparación local [antes](./evidencias/parcial-3/lighthouse-local-antes.json) y [después](./evidencias/parcial-3/lighthouse-local-despues.json) distingue los resultados de cada entorno.
- WAVE: sin errores, errores de contraste ni alertas en listado y detalle. axe DevTools: cero incidencias automáticas con WCAG 2.2 AA en ambas vistas. Métodos y límites documentados en el informe.
- [Aplicación en Vercel](https://explorer-react-lab3.vercel.app/). Se verificaron el acceso directo y la recarga del detalle.
- [Laboratorio anterior: entrega-lab-3](https://github.com/YonatanC31/explorer-react/tree/entrega-lab-3), con sus [comprobaciones](./evidencias/verificacion.md). La etiqueta conserva la versión entregada.

El video de tres minutos con narración se entrega en Canvas junto con el PDF y los enlaces del proyecto.

![Explorer App en escritorio](./evidencias/parcial-3/listado-publico.png)
