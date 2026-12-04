# Laboratorio 3 · Verificación y autoevaluación

Fecha de revisión: 3 de diciembre de 2026. Punto de partida: `26a7239`, correspondiente al avance anterior de React. Esta sesión incorpora datos asíncronos, hooks, rutas, detalle, fronteras y refactor. Pull Request: [#1](https://github.com/YonatanC31/explorer-react/pull/1).

Versión de cierre: [entrega-lab-3](https://github.com/YonatanC31/explorer-react/tree/entrega-lab-3). La etiqueta identifica el commit exacto de la entrega; las instrucciones también están en `main`.

## Lista de verificación

| Comprobación | Resultado | Evidencia y observación |
| --- | --- | --- |
| Listado y datos | Cumple en las pruebas funcionales | Se validaron 250 registros con código único y 250 banderas locales; se muestran ocho países al inicio. |
| Búsqueda y región | Cumple | Pruebas funcionales y revisión en Vercel: `salvador` combinado con América devuelve El Salvador. |
| Debounce | Cumple en las pruebas funcionales | No cambia el listado a los 299 ms; se actualiza a los 300 ms de la última entrada. La región se aplica inmediatamente. |
| Carga | Cumple | En Vercel, con latencia de prueba, se mostraron «Cargando países…» y filtros deshabilitados. [Captura](./estado-carga.png). |
| Vacío | Cumple | `zzzzzz` mostró «No se encontraron países» en Vercel. [Captura](./estado-vacio.png). Las pruebas verificaron también fuente vacía y recuperación al restablecer filtros. |
| Error y reintento | Cumple | Se bloqueó solo el JSON en Brave: apareció el error y «Volver a intentar». Al permitir la petición y reintentar volvió el listado. [Captura](./estado-error.png). Las pruebas cubrieron además HTTP 503 y JSON inválido. |
| Navegación y detalle | Cumple | Se revisó en Vercel la tarjeta de El Salvador, su detalle y GTM → `/country/GT`, que muestra Guatemala. Las pruebas verificaron historial y conservación de filtros sin recargar. |
| Parámetro y casos especiales | Cumple en las pruebas funcionales | Japan muestra ausencia de fronteras; ZZ muestra una respuesta comprensible; el código se normaliza a mayúsculas. |
| Limpieza de efectos | Cumple en las pruebas funcionales | Al cambiar el código se cancela la señal anterior y se descarta su respuesta tardía. Al desmontar se cancela la petición vigente. |
| Campos ausentes | Cumple en las pruebas funcionales | Se verificaron valores opcionales/null, capital vacía, población cero y alternativas del formato. |
| Diseño adaptable | Cumple | Brave: móvil de 425 × 864 y escritorio de 1280 × 900, sin desbordamiento horizontal visible. Listado con una/cuatro columnas y detalle vertical/lateral. Temas claro y oscuro revisados. |
| Menú y controles | Cumple | Se comprobó apertura del menú móvil, cierre con Escape, etiquetas visibles y foco de búsqueda. Lighthouse no detectó fallos en sus comprobaciones automáticas de accesibilidad. |
| URL directa y recarga publicadas | Cumple | Se recargó `https://explorer-react-lab3.vercel.app/country/SV` en Brave y volvió a mostrar El Salvador; tanto HTML como JSON públicos respondieron HTTP 200. |
| Calidad y ejecución | Cumple | `pnpm run lint` y `pnpm run build` finalizaron correctamente. Las 16 comprobaciones se ejecutaron en una copia temporal. |

Las 16 comprobaciones automatizadas cubren API, hooks y composición con React Router. La revisión visual y Lighthouse se realizaron por separado sobre la aplicación publicada. El JavaScript publicado se comparó con el build local y coincide byte por byte (`index-CU2QyiwS.js`, 179 992 bytes).

## Capturas

- Escritorio, tema claro: [listado](./listado-escritorio.png).
- Escritorio, tema oscuro: [detalle](./detalle-escritorio.png).
- Móvil, tema oscuro: [listado](./listado-movil.png) y [detalle](./detalle-movil.png).
- Móvil, tema claro: [carga](./estado-carga.png), [vacío](./estado-vacio.png) y [error](./estado-error.png).

Se capturó la página desde las herramientas de Brave, sin incluir otras pestañas ni datos de la cuenta.

Para reproducir carga y error, en DevTools → Request conditions se aplicó una regla únicamente a `https://explorer-react-lab3.vercel.app/data/countries.json`: bloqueo para el error y latencia de 30 000 ms para registrar la carga. Se comprobó la recuperación con el botón de reintento y se desactivaron las condiciones al terminar. No se modificaron los datos ni el código para producir las capturas.

## Refactor realizado

Se extrajo la gestión asíncrona a `useAsyncResource`, utilizada por `useCountries` y `useCountryDetail`. Esta responsabilidad agrupa cancelación, reintento, limpieza y protección contra respuestas obsoletas. También se trasladó la presentación de nombre nativo, monedas, idiomas y dominios a `formatCountryDetail`, reutilizando un formateador de listas para los valores ausentes.

La verificación posterior mantuvo los valores de El Salvador, el formato de población cero, las alternativas para datos ausentes y el flujo de navegación. Se retiró el `console.log` de selección y el modal anterior, reemplazado por la página de detalle.

## Autoevaluación de la Unidad 3

Valoración redactada con apoyo, para revisión del estudiante antes de entregar.

| Aspecto | Valoración | Evidencia o ejemplo |
| --- | --- | --- |
| Organizo componentes reutilizables y props tipadas | Lo realizo con apoyo | CountryCard utiliza Flag y Badge; CountryGrid recibe el arreglo y el callback mediante interfaces. |
| Gestiono formularios controlados y ubico el estado | Lo realizo con apoyo | useSearch administra la búsqueda y la región; Header transmite sus valores y callbacks a los controles. |
| Comprendo useEffect y separo lógica en hooks | Lo realizo con apoyo | useCountries y useCountryDetail utilizan gestión asíncrona con AbortController y limpieza al cambiar o desmontar. |
| Implemento rutas y relaciono useParams con el detalle | Lo realizo con apoyo | CountryDetailPage obtiene `code` de `/country/:code` y solicita el país; GTM navega hacia GT. |
| Documento, verifico y publico los cambios | Lo realizo con apoyo | README con ejecución, migración y capturas; Pull Request #1; aplicación publicada en Vercel e informe real de Lighthouse. |

**¿Qué mejora realicé y por qué?** Separé la carga de datos y el formato del detalle para que cada módulo tenga una responsabilidad clara y las páginas sean más sencillas de mantener.

**¿Qué problema sigue pendiente?** Agregar un `robots.txt` válido: actualmente esa ruta devuelve HTML por la regla general de la aplicación. No impide consultar los países, pero Lighthouse lo señala en SEO. Se conserva esta medición como referencia antes de las optimizaciones posteriores.

**¿Qué tema necesito practicar antes de avanzar?** La relación entre dependencias y limpieza de useEffect, la cancelación de solicitudes y el uso del parámetro de ruta para consultar el detalle.

## Medición inicial de Lighthouse

URL: [https://explorer-react-lab3.vercel.app/](https://explorer-react-lab3.vercel.app/). Fecha: **3 de diciembre de 2026, 18:56 CST (El Salvador)**. Lighthouse **13.5.0**, navegación en **móvil**, Moto G Power emulado, desde las herramientas de Brave. Sin advertencias de ejecución.

| Indicador | Resultado |
| --- | --- |
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO (adicional) | 92 |
| First Contentful Paint | 1,4 s |
| Largest Contentful Paint | 1,7 s |
| Total Blocking Time | 70 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 1,4 s |

[Informe original JSON](./lighthouse-mobile.json), exportado desde Lighthouse. Su fecha interna UTC, `2026-12-04T00:56:16.815Z`, corresponde al 3 de diciembre en El Salvador.

El contenido principal apareció en 1,7 s y no se registraron saltos de diseño. Las comprobaciones automáticas de accesibilidad y buenas prácticas aprobaron; ese resultado se complementa con la revisión manual del menú, los controles y las pantallas. La puntuación SEO baja por `robots.txt`, que devuelve HTML. Las métricas varían según el equipo y la red; esta medición es el punto de partida del laboratorio, no una garantía para todas las visitas.
