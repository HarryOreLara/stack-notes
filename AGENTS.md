# AGENTS.md — Stack Notes

## Misión
Evolucionar la aplicación Angular 20 existente hacia una biblioteca personal de conocimiento técnico, estática, navegable, accesible, responsive y extensible. Conservar las funcionalidades y convenciones existentes que no entren en conflicto con los requisitos.

## Antes de cambiar código
1. Inspeccionar package.json, angular.json, tsconfig, estructura src, rutas, estilos, tests y README.
2. Verificar versiones instaladas y compatibilidad real antes de instalar dependencias. No actualizar Angular por iniciativa propia.
3. Resumir el estado actual, el plan de implementación y los archivos a modificar.
4. Implementar por etapas verificables, evitando reescrituras masivas innecesarias.

## Stack y límites
- Angular 20, componentes standalone, Angular Router, signals y control flow moderno.
- Tailwind CSS 4 si resulta compatible con la configuración real del proyecto; CSS con tokens para temas.
- Lucide para iconos; una librería de resaltado de código solo si aporta valor.
- Contenido en JSON estático local, sin backend, autenticación ni base de datos.
- No introducir NgRx, PrimeNG, Bootstrap ni dependencias pesadas sin justificación y aprobación.
- Preferir soluciones nativas de Angular; no acceder directamente al DOM salvo necesidad justificada.

## Arquitectura
Organizar por responsabilidades y funcionalidades:
- `core/`: modelos, repositorios de contenido, servicios transversales, estado global pequeño.
- `shared/`: componentes de presentación reutilizables, pipes y utilidades puras.
- `features/home/`: portada, categorías, accesos rápidos.
- `features/library/`: navegación, listado, filtros, búsqueda y detalle de temas.
- `features/settings/`: preferencias de tema y visualización.
- `assets/content/` o `public/content/`: manifiestos y JSON, según el sistema de assets existente.
Separar obtención de datos, lógica de presentación y componentes visuales. No crear abstracciones vacías.

## Modelo de conocimiento
Jerarquía: área > tecnología > módulo > tema. Usar IDs estables, slugs únicos y referencias cruzadas por ID. Mantener tags transversales. Cada tema debe poder expresar: `id`, `slug`, `technologyId`, `moduleId`, `title`, `summary`, `difficulty`, `tags`, `versions`, `sections`, `relatedTopicIds`, `references`.
Tipos de sección recomendados: `explanation`, `useCases`, `steps`, `code`, `command`, `comparison`, `warning`, `troubleshooting`, `references`.
Cada bloque de código debe indicar lenguaje y, cuando corresponda, versión, requisitos, plataforma y explicación. No incluir secretos reales. Validar JSON y referencias cruzadas.

## UX
- Inicio con todas las áreas visibles, tarjetas de tecnologías y búsqueda destacada.
- Escritorio: navegación lateral izquierda, contenido central y panel de filtros derecho.
- Móvil: navegación y filtros en drawers o paneles desplegables accesibles.
- Rutas legibles y compartibles; breadcrumbs y tabla de contenidos por tema.
- Búsqueda local por título, resumen, etiquetas, comandos y contenido; evitar cargar todo el contenido en el primer render si el volumen crece.
- Filtros por área, tecnología, módulo, dificultad, versión y tipo de contenido; estado sincronizable con query params cuando tenga sentido.
- Tema `liquid-glass`, `dark-developer`, `clean-light` con variables CSS; persistir preferencia en localStorage de forma segura y respetar `prefers-reduced-motion`.
- Diseño responsive, contraste accesible, navegación por teclado, estados vacíos, loading y errores claros.
- Botón copiar en código, lenguaje visible, enlaces oficiales y versión claramente identificada.

## Contenido y calidad
- Priorizar contenido útil, conciso, técnico y verificable. Explicar qué hace, para qué sirve, cuándo usarlo, cómo ejecutarlo y problemas frecuentes.
- No inventar comandos, banderas, APIs ni compatibilidades. Si algo no se puede verificar, marcarlo `pendiente de verificar`.
- Distinguir versiones: por ejemplo Angular 20, Java 21 y Kubernetes según versión declarada. Evitar presentar ejemplos específicos como universales.
- No copiar documentación oficial extensa; redactar resúmenes originales y enlazar fuentes.
- Incluir ejemplos iniciales representativos de Angular, NestJS, Java, Docker, Kubernetes, SOLID y patrones de diseño. No generar cientos de entradas vacías.
- Añadir guía clara para crear nuevas áreas, tecnologías, módulos y temas sin modificar componentes.

## Reglas de implementación
- TypeScript estricto; interfaces/tipos explícitos; evitar `any`.
- Componentes pequeños, enfocados, reutilizables y con inputs/outputs claros.
- Estado local con signals; servicios para lógica compartida; RxJS cuando resuelva asincronía real.
- Lazy loading de rutas y, si conviene, carga diferida de contenidos.
- No introducir lógica de negocio en plantillas ni duplicar transformaciones.
- Usar track estable en iteraciones; OnPush cuando sea apropiado.
- Sanitización y render seguro de código/contenido; nunca inyectar HTML arbitrario desde JSON.
- Mantener rutas, tests y comportamiento existente salvo cambios explícitamente requeridos.

## Verificación obligatoria
- Ejecutar scripts reales de lint, tests y build disponibles en package.json; si faltan, explicar la ausencia.
- Añadir pruebas de lectura/validación de contenido, filtros, búsqueda, rutas y cambio de temas.
- Comprobar manualmente desktop, tablet y móvil, teclado, contrastes, código largo y JSON malformado.
- Reportar comandos ejecutados, resultados, advertencias y pendientes; no afirmar éxito sin ejecutar verificaciones.

## Entrega
Al finalizar, explicar arquitectura, estructura, dependencias añadidas, rutas, ejemplo de JSON, cómo incorporar contenido, cómo cambiar temas y resultados de verificación. Priorizar una aplicación funcional y mantenible sobre una demo visual superficial.
