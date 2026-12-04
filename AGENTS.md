# AGENTS.md — Portfolio de Pedro Robinet (`Pedro PAR - Portfolio`)

Fuente de verdad del contexto del proyecto para cualquier agente (Claude Code, Codex, Cursor, Copilot, etc.). `CLAUDE.md` lo importa; `.cursor/rules/project.mdc` remite aquí. Si cambia el stack, la estructura o una convención, actualiza **este** archivo.

## Qué es

Landing page de una sola página (portfolio/CV) en español, con estética oscura y animaciones de scroll. Es el eje de un "ecosistema" personal: proyectos, herramientas y novedades se irán integrando a partir de esta web. Repositorio público en GitHub (`PedroR01/portfolio`); despliegue previsto en Vercel.

Secciones (en orden, `app/page.tsx`): `ScrollProgressBar` → `Navbar` → `HeroSection` → `AboutSection` → `ExperienceProjectTransition` (envuelve `ExperienceSection` + `ProjectsSection`) → `ContactSection` → `Footer`. `TestimonialsSection` existe pero está desactivada (contenido de ejemplo).

## Stack

| Área      | Tecnología                                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Framework | Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 6.0 (`strict`)                                                    |
| Estilos   | Tailwind CSS 4.3 vía `@tailwindcss/postcss`; tema con variables CSS en `app/globals.css` (`@theme inline`)                     |
| Animación | GSAP 3.15 + `@gsap/react` (`useGSAP`), plugin `ScrollTrigger`                                                                  |
| UI        | `lucide-react` 1.x (iconos), `sonner` (toasts), fuentes locales Archivo y Clash Display (`next/font/local`)                    |
| Backend   | Route Handler `POST /api/send` → `nodemailer` 10 (SMTP) con rate limit en memoria                                              |
| Tooling   | pnpm 12 (`pnpm-lock.yaml`, `pnpm-workspace.yaml` con `allowBuilds`), ESLint 9 (flat config, `eslint-config-next`), Node `>=24` |

Techos de versión conocidos (verifica antes de subir): TypeScript ≤ 6.0.x y ESLint 9.x, porque `typescript-eslint` exige `typescript <6.1` y `eslint-plugin-react`/`import`/`jsx-a11y` (vía `eslint-config-next`) no declaran soporte de ESLint 10.

## Comandos

```bash
pnpm dev          # servidor de desarrollo (Turbopack)
pnpm lint         # ESLint sobre todo el repo
pnpm typecheck    # tsc --noEmit
pnpm build        # build de producción (incluye chequeo de tipos)
pnpm audit        # vulnerabilidades de dependencias
```

No hay framework de tests. La verificación de un cambio es `pnpm lint` + `pnpm typecheck` + `pnpm build`, y para UI/animaciones, la prueba en navegador (o `next dev` + MCP de Next.js, ver abajo). Declara siempre qué no pudiste verificar en navegador.

## Estructura

```
app/                      layout.tsx, page.tsx, globals.css, manifest.json, iconos; api/send/route.ts
components/sections/     secciones de la landing (Hero-Section.tsx, About-Section.tsx, ...)
  about/                  piezas internas de About (PortraitBackground, StoryBlocksSlot, WorkflowCard)
  project-system/         Project-Card, Project-Detail (modal con clip-path), Project-Preview (carrusel)
components/effects/       efectos visuales (Waves, Cursor-Spotlight, Scroll-Progress-Bar, Experience-Project-Transition)
components/ui/            piezas reutilizables (Navbar, Footer, Experience-Info, Card)
data/                     contenido: projects.json, experiences.json, about.ts
interfaces/               tipos: Projects-Interface.ts, Experience-Interface.ts, About-Interface.ts
lib/                      gsap.ts (registro de plugins), email.ts, rate-limit.ts, project-media.ts
public/                   fuentes, frames SVG, img/projects/<category>/<slug>/ (webp/mp4)
```

Alias de importación: `@/*` → raíz del repo.

## Convenciones

- **Archivos**: componentes en `Pascal-Kebab.tsx` (`Hero-Section.tsx`, `Project-Card.tsx`) con `export default`; interfaces en `Nombre-Interface.ts`; módulos de `lib/` en minúsculas con guiones; carpetas en minúsculas con guiones. Excepción histórica: `components/sections/about/` usa `PascalCase.tsx` con exports nombrados; no renombres sin acordarlo.
- **Nombres**: semánticos y explícitos; funciones verbo + contexto (`moveSlideTo`, `resolveProjectMedia`); booleanos con `is/has/can` (`hasMultipleSlides`); sin abreviaturas ambiguas (`tmp`, `fn`, `data` sueltos).
- **Componentes**: funcionales, props tipadas (tipos compartidos en `interfaces/`), estilos con utilidades de Tailwind (sin CSS Modules). Los componentes con GSAP o interacción llevan `"use client"`.
- **Contenido**: textos de interfaz en español. El contenido editable (proyectos, experiencia, historia de About) vive en `data/`, no hardcodeado en componentes.
- **Comentarios**: no dejes código muerto comentado nuevo. Respeta los comentarios existentes y, si uno está obsoleto, repórtalo en vez de borrarlo en silencio.
- **Alcance**: no agregues funcionalidades extra (atajos de teclado, variantes, configuraciones) que no se pidieron; si crees que aportan, propónlas y explica por qué.
- **Dependencias**: no agregues dependencias nuevas sin justificar qué problema resuelven y qué alternativa sin dependencia existe.

## Reglas por área (leer al tocar esos archivos)

- Animaciones GSAP y componentes React: [`.claude/rules/gsap-animations.md`](.claude/rules/gsap-animations.md)
- Carruseles y media de proyectos: [`.claude/rules/project-media.md`](.claude/rules/project-media.md)
- API de contacto, email y seguridad: [`.claude/rules/api-security.md`](.claude/rules/api-security.md)
- Contenido en `data/` e `interfaces/`: [`.claude/rules/content-data.md`](.claude/rules/content-data.md)

(Claude Code las carga solo; otros agentes deben leerlas cuando trabajen en esas rutas.)

## Seguridad y entorno

- Variables de entorno (en `.env*`, nunca versionadas ni leídas por agentes): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `EMAIL_TO`.
- No expongas secretos ni datos personales en código, logs o respuestas de la API.
- `next.config.ts` define cabeceras de seguridad globales; una CSP estricta está pendiente (GSAP y estilos inline).

## Deuda técnica conocida (no la "arregles de paso": propónla como tarea)

- El rate limit es en memoria por instancia (no global en serverless).
- `.custom-btn` y `.button-interaction-feedback` (`app/globals.css`) funcionan pero no se usan: los botones repiten esas utilidades inline.
- `components/sections/about/` no sigue la convención `Pascal-Kebab.tsx` con export default.
- Falta una CSP (Content Security Policy).

## Trabajo con agentes

- Skills (formato abierto Agent Skills): `project-mentor` (análisis, arquitectura, enseñanza, revisión; bajo demanda), `coding-agent` (implementación de una tarea definida) y `stack-maintenance` (auditoría de vulnerabilidades y actualización del stack).
  - Fuente: `.claude/skills/<nombre>/SKILL.md`. Copias para otros agentes: `.agents/skills/project-mentor/` y `.agents/skills/stack-maintenance/` (idénticas) y `.agents/rules/coding-agent.md` (mismo cuerpo, frontmatter `trigger: manual`). Al editar una skill, actualiza su copia; comprueba con `diff -r .claude/skills/project-mentor .agents/skills/project-mentor` (y lo mismo para `stack-maintenance`).
- Subagente de Claude Code: `.claude/agents/coding-agent.md` (precarga la skill `coding-agent`).
- Next.js trae su documentación versionada en `node_modules/next/dist/docs/` (índice en `llms.txt`): consúltala antes de usar APIs de Next que no conozcas con certeza. En `next dev`, el servidor expone un endpoint MCP en `/_next/mcp` (errores de servidor y navegador, rutas, logs, compilación por ruta). `.mcp.json` registra `next-devtools-mcp` (versión fija) para conectarse a él: requiere `pnpm dev` corriendo; úsalo para verificar cambios de UI/animaciones antes de recurrir a `pnpm build`.
- Ramas: `main` es producción; el trabajo se hace en `dev` o ramas de feature. No hagas push ni merge a `main` sin pedido explícito.
- Commits: mensajes en español, descriptivos. **Nunca** agregues líneas de coautoría o atribución de agentes/IA (`Co-Authored-By: ...`, "Generated with ...") en commits ni en descripciones de PR. No hagas commits sin que el usuario lo pida.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
