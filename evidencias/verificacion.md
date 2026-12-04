# Laboratorio 3 · Verificación y autoevaluación

Fecha de revisión: 3 de diciembre de 2026. Punto de partida: `26a7239`, correspondiente al avance anterior de React. Esta sesión incorpora datos asíncronos, hooks, rutas, detalle, fronteras y refactor. Pull Request: [#1](https://github.com/YonatanC31/explorer-react/pull/1).

## Lista de verificación

| Comprobación | Resultado | Evidencia y observación |
| --- | --- | --- |
| Listado y datos | Cumple en las pruebas funcionales | Se validaron 250 registros con código único y 250 banderas locales; se muestran ocho países al inicio. |
| Búsqueda y región | Cumple en las pruebas funcionales | Se combinan los criterios, se conserva el otro control y se recupera el listado al limpiar. |
| Debounce | Cumple en las pruebas funcionales | No cambia el listado a los 299 ms; se actualiza a los 300 ms de la última entrada. La región se aplica inmediatamente. |
| Carga | Cumple en las pruebas funcionales | Se muestra el mensaje y se deshabilitan los filtros mientras la petición está pendiente. |
| Vacío | Cumple en las pruebas funcionales | Se distinguen la fuente sin registros y la búsqueda sin coincidencias. Restablecer filtros recupera el listado inicial. |
| Error y reintento | Cumple en las pruebas funcionales | Se comprobaron HTTP 503, JSON inválido y red; un nuevo intento retira el error y presenta los resultados. |
| Navegación y detalle | Cumple en las pruebas funcionales | Desde El Salvador se llega a `/country/SV`; desde GTM se llega a `/country/GT` y se muestra Guatemala. El historial conserva los filtros. |
| Parámetro y casos especiales | Cumple en las pruebas funcionales | Japan muestra ausencia de fronteras; ZZ muestra una respuesta comprensible; el código se normaliza a mayúsculas. |
| Limpieza de efectos | Cumple en las pruebas funcionales | Al cambiar el código se cancela la señal anterior y se descarta su respuesta tardía. Al desmontar se cancela la petición vigente. |
| Campos ausentes | Cumple en las pruebas funcionales | Se verificaron valores opcionales/null, capital vacía, población cero y alternativas del formato. |
| Diseño adaptable | Requiere evidencia visual actual | El listado y el detalle tienen distribución adaptable; falta incorporar las capturas de esta revisión. |
| URL directa y recarga publicadas | Pendiente | Debe comprobarse sobre la URL definitiva de Vercel. Se incluyó la configuración de rutas SPA. |
| Calidad y ejecución | Cumple | `pnpm run lint` y `pnpm run build` finalizaron correctamente. Las 16 comprobaciones se ejecutaron en una copia temporal. |

Las comprobaciones automatizadas cubren API, hooks y composición con React Router. Las capturas, el despliegue y la auditoría publicada se registrarán por separado; no se consideran realizados por la existencia de una prueba de componentes.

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
| Documento, verifico y publico los cambios | Lo realizo con apoyo | Se documentaron ejecución, migración y comprobaciones; el código está en una rama y un Pull Request. La publicación definitiva sigue pendiente. |

**¿Qué mejora realicé y por qué?** Separé la carga de datos y el formato del detalle para que cada módulo tenga una responsabilidad clara y las páginas sean más sencillas de mantener.

**¿Qué problema sigue pendiente?** Completar la publicación definitiva en Vercel y registrar las capturas y la medición inicial de Lighthouse sobre esa URL.

**¿Qué tema necesito practicar antes de avanzar?** La relación entre dependencias y limpieza de useEffect, la cancelación de solicitudes y el uso del parámetro de ruta para consultar el detalle.

## Medición inicial de Lighthouse

Pendiente de ejecutar sobre la URL publicada. Se registrarán URL, fecha, modo, Performance, Accessibility y Best Practices, junto con el informe y una interpretación de los resultados reales.
