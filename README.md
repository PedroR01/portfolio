# Portfolio de Pedro Robinet

Landing page personal (portfolio/CV) con animaciones de scroll, galería de proyectos y formulario de contacto. Es el punto de partida de un ecosistema de proyectos y herramientas propias.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript 6 · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · nodemailer · pnpm

## Desarrollo

Requisitos: Node.js 24 o superior y pnpm.

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build
```

El formulario de contacto (`POST /api/send`) necesita estas variables en `.env.local`:

| Variable                 | Uso                                        |
| ------------------------ | ------------------------------------------ |
| `SMTP_HOST`, `SMTP_PORT` | Servidor SMTP (puerto 465 usa TLS directo) |
| `SMTP_USER`, `SMTP_PASS` | Credenciales SMTP                          |
| `EMAIL_FROM`             | Remitente de los mensajes                  |
| `EMAIL_TO`               | Destinatario de los mensajes               |

## Contenido

Proyectos, experiencia y textos de "Sobre mí" se editan en `data/` (`projects.json`, `experiences.json`, `about.ts`). Las imágenes y videos de cada proyecto van en `public/img/projects/<category>/<slug>/`.

## Trabajo con agentes de IA

El repositorio está preparado para trabajar con agentes:

- [`AGENTS.md`](AGENTS.md): contexto compartido (stack, estructura, convenciones, deuda conocida). Lo leen Claude Code (vía `CLAUDE.md`), Codex, Cursor y otros.
- [`CLAUDE.md`](CLAUDE.md) y [`.claude/`](.claude/): configuración de Claude Code (permisos, reglas por área, skills `project-mentor`, `coding-agent` y `stack-maintenance`, subagente `coding-agent`).
- [`.agents/`](.agents/): las mismas skills para otros agentes.
- [`.cursor/rules/project.mdc`](.cursor/rules/project.mdc): remite a `AGENTS.md`.

## Licencia

[MIT](LICENSE)
