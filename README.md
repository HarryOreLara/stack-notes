# Stack Notes

Biblioteca técnica personal construida con Angular 20. Todo el contenido está en JSON estático bajo `public/content`; no requiere servidor de datos ni cuenta.

## Arranque y verificación

```bash
npm install
npm start
npm run sync:content
npm run validate:content
npm test -- --watch=false
npm run build
```

El proyecto aún no tiene script de lint. `validate:content` comprueba JSON, IDs, slugs, jerarquía, secciones, referencias y consistencia del índice. El navegador también valida cada tema al cargarlo.

## Arquitectura

- `src/app/core/`: modelos, validación, carga diferida, búsqueda y tema.
- `src/app/shared/`: bloque de código copiable.
- `src/app/features/home/`: portada y áreas.
- `src/app/features/library/`: listado, filtros y detalle.
- `public/content/manifest.json`: índice pequeño para navegación y búsqueda.
- `public/content/topics/*.json`: temas cargados al abrirlos.

Las rutas son `/`, `/biblioteca`, `/biblioteca/:tecnologia`, `/biblioteca/:tecnologia/:modulo` y `/biblioteca/:tecnologia/:modulo/:tema`. La búsqueda y los filtros de biblioteca usan query params (`q`, `area`, `technology`, `module`, `difficulty`, `version`, `type`) para compartir la vista. Las páginas se cargan con `loadComponent`.

Al publicar los archivos estáticos, configura el servidor para devolver `index.html` en rutas de la aplicación; los archivos de `/content/` deben seguir sirviéndose como JSON. `ng serve` ya ofrece este comportamiento durante desarrollo.

## Añadir contenido

1. Añade un área a `areas` en `manifest.json` si no existe. Dale `id` y `slug` únicos.
2. Añade una tecnología con `areaId` y un módulo con `technologyId`.
3. Crea `public/content/topics/<slug>.json`. Incluye `id`, `slug`, `technologyId`, `moduleId`, `title`, `summary`, `difficulty`, `tags`, `versions`, `sections`, `relatedTopicIds` y `references`. Cada sección lleva `id`, `title` y `type`. Para `code` o `command`, añade `code` y `language`; indica `version`, `platform` y `requirements` cuando importe.
4. Añade la entrada al arreglo `topics` del manifiesto con los mismos IDs y metadatos y `file: "topics/<slug>.json"`.
5. Ejecuta `npm run sync:content`: genera `sectionTypes` y `searchText` desde el tema completo, incluidos texto y código. Después ejecuta `npm run validate:content`, pruebas y build.

Ejemplo mínimo:

```json
{
  "id": "mi-tema",
  "slug": "mi-tema",
  "technologyId": "angular",
  "moduleId": "angular-componentes",
  "title": "Mi tema",
  "summary": "Una frase útil.",
  "difficulty": "Inicial",
  "tags": ["ejemplo"],
  "versions": ["Angular 20"],
  "sections": [{ "id": "idea", "title": "Qué hace", "type": "explanation", "text": "Explicación original." }],
  "relatedTopicIds": [],
  "references": [{ "label": "Documentación oficial", "url": "https://angular.dev" }]
}
```

El texto y código se muestran como texto, sin HTML desde JSON. Usa enlaces oficiales HTTPS y nunca incluyas credenciales reales.

## Temas visuales

El selector de la barra superior cambia entre `dark-developer` (predeterminado), `liquid-glass` y `clean-light`. La preferencia se guarda en `localStorage` cuando está disponible. Los colores están definidos como tokens CSS en `src/styles.css`; se respeta `prefers-reduced-motion`.

La paleta predeterminada combina fondo `#080D18`, superficies `#111B2B`, texto `#EAF2FF` y acento `#4D9EFF`. `liquid-glass` usa la misma familia azul con transparencias, desenfoque, reflejos y una animación ambiental lenta; cuando no hay soporte de desenfoque, las superficies usan un fondo sólido.

## Dependencias de interfaz

Tailwind CSS 4 se integra mediante PostCSS en `.postcssrc.json`. Los estilos principales usan tokens CSS para los tres temas. Los iconos Lucide se importan individualmente desde `@lucide/angular`. Los bloques de código tienen resaltado ligero con tokens de texto seguros y scroll horizontal local; no se añadió una librería adicional para mantener el paquete inicial pequeño.

## Contenido inicial

Hay siete temas publicados: Angular, NestJS, Java, Docker, Kubernetes, SOLID y patrones de diseño. Las áreas Cloud, Datos y Operaciones están visibles y marcadas como pendientes; no contienen tarjetas que simulen contenido publicado.
