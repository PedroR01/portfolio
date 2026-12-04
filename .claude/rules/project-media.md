---
paths:
  - "components/sections/project-system/**"
  - "lib/project-media.ts"
  - "data/projects.json"
  - "public/img/projects/**"
---

# Media de proyectos y carruseles

- Los medios se declaran en `data/projects.json` (`media[]` con `type`, `src`, `poster` opcional) y se resuelven con `resolveProjectMedia` (`lib/project-media.ts`): rutas relativas a `public/img/projects/<category>/<slug>/` o absolutas si empiezan con `/`.
- Todo carrusel multimedia usa `aspect-video`.
- Skeleton por slide hasta `onLoad` (imágenes) / `onLoadedData` (videos), y fallback visible si hay error.
- Videos: `autoPlay muted loop playsInline`, sin controles; `poster` recomendado. Pausa los videos no activos.
- No montes todos los slides a la vez cuando hay más de 2: renderiza el activo ± 1 (ver `visibleIndexes` en `Project-Preview.tsx`).
- Formatos: imágenes en `.webp`, videos en `.mp4` livianos. Nombres `<slug-corto><NN>.<ext>` (p. ej. `aligo01.webp`).
- Accesibilidad: `alt`/`aria-label` descriptivos por slide (`getSlideLabel`), botones de navegación con `aria-label`, imágenes decorativas (frames) con `alt=""` y `aria-hidden`.
- El frame (`FRAME_BY_CATEGORY`) se superpone al carrusel; `game-card.svg` está pendiente de rediseño (comentario en `lib/project-media.ts`).
