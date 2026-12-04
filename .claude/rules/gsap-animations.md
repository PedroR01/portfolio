---
paths:
  - "components/**/*.tsx"
  - "lib/gsap.ts"
  - "app/**/*.tsx"
---

# Animaciones (GSAP) y componentes React

- Importa siempre desde `@/lib/gsap` (`import { gsap, ScrollTrigger } from "@/lib/gsap"`): ahí se registra `ScrollTrigger` una sola vez. No llames `gsap.registerPlugin` ni importes de `"gsap"` directamente en componentes.
- Usa `useGSAP` de `@gsap/react` con `{ scope: ref }` en lugar de `useEffect` para animaciones: revierte tweens y ScrollTriggers al desmontar. Usa `dependencies` cuando la animación dependa de props/estado.
- Si creas ScrollTriggers fuera del contexto de `useGSAP` (callbacks, handlers), guárdalos en una ref y mátalos en el cleanup (`kill()`), como en `Projects-Section.tsx`.
- Selectores por clase (`.hero-title`) solo dentro de un `scope`; para un único elemento, prefiere la ref.
- Secciones con `pin: true` cambian la altura de scroll total: al añadir o modificar un pin, revisa la `Navbar` (IntersectionObserver y eventos `nav:transition-active` / `nav:set-active` emitidos por `Experience-Project-Transition`) y el orden de capas (`z-*`).
- Listeners globales (`mousemove`, `pointermove`, `resize`) con `{ passive: true }`, throttle con `requestAnimationFrame` y cleanup en el return.
- Respeta `prefers-reduced-motion` en efectos nuevos (ver `Cursor-Spotlight.tsx` y `globals.css`).
- Componentes funcionales; props tipadas con tipos de `interfaces/` cuando se comparten; utilidades de Tailwind para estilos (sin CSS Modules). Los colores y capas del tema salen de las variables de `app/globals.css` (`accent-*`, `title`, `paragraph`, `--z-*`).
- `"use client"` solo donde haya estado, efectos, eventos o GSAP; el resto puede ser Server Component (por ejemplo `Footer`, `PortraitBackground`).
