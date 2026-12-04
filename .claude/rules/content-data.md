---
paths:
  - "data/**"
  - "interfaces/**"
---

# Contenido (`data/`) y tipos (`interfaces/`)

- El contenido es personal del usuario (proyectos, experiencia, textos de About, enlaces, CV). No inventes ni reescribas contenido sin pedido explícito: corrige solo errores evidentes de ortografía o datos inconsistentes y repórtalos.
- Cada archivo de `data/` tiene su tipo en `interfaces/` (`Projects-Interface.ts`, `Experience-Interface.ts`, `About-Interface.ts`). Si cambias la forma de los datos, actualiza el tipo y todos sus consumidores en el mismo cambio.
- `projects.json`: `id` único y estable, `slug` = nombre de la carpeta en `public/img/projects/<category>/<slug>/`, `category` ∈ `"software" | "game"`. Al agregar un proyecto, agrega sus medios en esa carpeta (ver `.claude/rules/project-media.md`).
- `experiences.json`: `links` opcional con claves `web` / `repositorio` (se muestran capitalizadas).
- `about.ts`: los bloques de historia se animan palabra por palabra; segmentos con `highlight: true` se resaltan. Textos largos alargan la animación con `pin` de About.
- Los JSON se importan con `resolveJsonModule`; si un JSON no encaja con el tipo, se castea en el consumidor (`as Project[]`): valida a mano que la forma coincida.
