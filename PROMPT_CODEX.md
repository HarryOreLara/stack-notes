# Prompt para Codex / Claude Code — Stack Notes

Actúa como arquitecto frontend senior especializado en Angular 20, diseño de sistemas de componentes, accesibilidad y documentación técnica. Trabajarás sobre mi repositorio existente `stack-notes`, una aplicación Angular 20. Lee primero `AGENTS.md` y úsalo como contrato de trabajo durante toda la tarea.

## Objetivo
Transformar Stack Notes en una biblioteca personal de conocimientos técnicos, 100 % frontend, con contenidos en JSON estáticos, navegación intuitiva, búsqueda rápida, filtros y una interfaz elegante y adaptable. No quiero un CRUD fullstack ni una copia extensa de documentación oficial: quiero consultar en segundos conceptos, comandos, configuraciones, ejemplos, versiones, casos de uso y soluciones de problemas.

## Fase 0 — Auditoría (obligatoria)
Inspecciona el proyecto real antes de proponer cambios: `package.js`on`, `angular.json`, rutas, componentes, estilos, TypeScript, assets y scripts. Identifica lo reutilizable, la configuración de Angular 20 y la compatibilidad de Tailwind CSS 4. Presenta un plan corto y luego impleméntalo por fases. No sobrescribas trabajo existente sin necesidad.

## Stack elegido
- Angular 20, standalone components, signals, Angular Router y lazy loading.
- Tailwind CSS 4, sujeto a compatibilidad real; tokens CSS para temas.
- Lucide Icons y resaltado de código ligero, evaluando compatibilidad y tamaño.
- JSON estáticos como fuente de verdad. Sin backend, base de datos, autenticación, NgRx ni servicios de pago.

## Organización de conocimiento
Usa la jerarquía área > tecnología > módulo > tema. Categorías iniciales:
1. Frontend: Angular, TypeScript, JavaScript, RxJS.
2. Backend: Java, Spring Boot, NestJS, Node.js, Quarkus.
3. Contenedores y orquestación: Docker, Kubernetes, Helm, OpenShift.
4. Cloud e infraestructura: AWS, Azure, Terraform, redes.
5. Arquitectura de software: SOLID, patrones de diseño, arquitectura hexagonal, DDD.
6. Datos y mensajería: PostgreSQL, MySQL, Redis, Kafka.
7. Herramientas y operaciones: Git, Linux, Maven, CI/CD, observabilidad.

No hace falta desarrollar contenido exhaustivo para todo. Sí crea la estructura extensible y ejemplos completos y representativos para Angular, NestJS, Java, Docker, Kubernetes, SOLID y patrones de diseño. Evita tarjetas sin contenido que aparenten estar terminadas; señala lo pendiente.

Cada tema debe incluir, cuando aplique: definición breve, finalidad, cuándo usarlo, prerrequisitos, pasos, comandos, ejemplos de código/configuración, explicación de parámetros, versiones compatibles, errores frecuentes, relaciones y enlaces oficiales. Los comandos deben distinguir plataforma y versiones cuando importe. En Kubernetes crea ejemplos útiles de Pod, Deployment, Service, Ingress, ConfigMap, Secret (sin valores sensibles), HPA, PVC, Namespace y troubleshooting. Explica cómo se relacionan y cuándo elegir cada recurso.

## Experiencia de usuario
- Home con categorías visibles, tecnologías, búsqueda principal y accesos a temas.
- Escritorio: sidebar de navegación a la izquierda, contenido al centro, filtros a la derecha.
- Móvil: navegación y filtros desplegables; contenido y código sin desbordamiento horizontal de página.
- Vista de tecnología > módulos > temas > detalle, breadcrumbs, índice del tema, temas relacionados.
- Búsqueda local útil por títulos, resúmenes, tags, comandos y contenido. Filtros combinables por tecnología, módulo, nivel, versión y tipo de contenido. Contemplar URLs compartibles y estados vacíos.
- Bloques de código con resaltado, botón copiar, lenguaje, versión y explicación. Comandos fáciles de copiar.
- Temas `liquid-glass` (predeterminado), `dark-developer` y `clean-light`. Implementa tokens CSS, selector de tema, persistencia local, buen contraste, soporte de movimiento reducido y fallback de efectos visuales.
- Interfaz limpia, sobria, moderna y profesional, sin exceso de animaciones ni glassmorphism que dificulte la lectura.

## Diseño técnico
Separa core, shared y features; usa repositorios/servicios para leer contenido, modelos TypeScript para validar estructura, componentes de presentación reutilizables y lógica de filtros/búsqueda aislada y comprobable. Diseña un esquema de JSON con IDs estables, slugs, tags, versiones, secciones tipadas y referencias cruzadas. Evita una megaestructura JSON monolítica: usa manifiestos y archivos por tecnología/módulo/tema según convenga. Permite añadir un tema editando datos y no componentes. Documenta cómo agregar nuevos contenidos.

No inventes compatibilidad, comandos o APIs. Comprueba con fuentes oficiales cuando dispongas de acceso y, si no puedes verificar, marca la incertidumbre. No pegues documentación de terceros en bloque.

## Plan de ejecución
1. Auditar y presentar estructura objetivo.
2. Implementar shell responsive, rutas, componentes base y sistema de temas.
3. Definir modelo y carga de JSON, índices y validación.
4. Implementar home, categorías, tecnología, módulos y detalle.
5. Implementar búsqueda, filtros, navegación y componentes de código.
6. Incorporar contenido semilla técnico y verificable.
7. Agregar pruebas y documentación de extensión.
8. Ejecutar build, tests y lint disponibles, corregir fallas e informar resultados.

## Criterios de aceptación
- La aplicación arranca y compila con la configuración existente de Angular 20.
- Se puede navegar desde home hasta un tema completo.
- Los filtros y la búsqueda funcionan sobre contenido real.
- Cambiar el tema modifica toda la interfaz y persiste tras recargar.
- Funciona en móvil, tablet y escritorio, con accesibilidad básica y navegación por teclado.
- Añadir un tema nuevo requiere crear/editar JSON, sin tocar vistas.
- Existe contenido útil para al menos siete tecnologías/áreas representativas.
- No hay backend ni secretos incrustados ni datos de ejemplo engañosos.
- Se entrega un resumen de archivos cambiados, decisiones, comandos de verificación y pendientes.

Empieza auditando el repositorio, lee AGENTS.md y ejecuta el trabajo de forma incremental. Si aparece una decisión de alto impacto o una incompatibilidad importante, explícala antes de hacer un cambio destructivo.
