---
paths:
  - "app/api/**"
  - "lib/email.ts"
  - "lib/rate-limit.ts"
  - "next.config.ts"
  - "components/sections/Contact-Section.tsx"
---

# API de contacto, email y seguridad

- `POST /api/send` (`app/api/send/route.ts`) es el único endpoint. Orden: rate limit por IP → `Content-Type: application/json` (415) → parseo y validación (tipo `string`, no vacío, longitudes máximas, formato de email) → envío → respuesta.
- Valida **tipos** además de longitudes: nunca asumas que `req.json()` devuelve strings.
- Escapa con `escapeHtml` todo dato del usuario que vaya al cuerpo **HTML** del email. El asunto y el texto plano no se escapan (nodemailer codifica las cabeceras).
- Respuestas de error genéricas y en inglés (`{ error: "..." }`); no devuelvas mensajes internos, trazas, `messageId` ni datos del SMTP. Los detalles van a `console.error` en el servidor.
- El rate limit (`lib/rate-limit.ts`) es en memoria y por instancia: mantiene un tope de claves y poda entradas vencidas. Si se necesita un límite global, propón un store externo (decisión del usuario: implica servicio y dependencia nuevos).
- Secretos solo por variables de entorno (`SMTP_*`, `EMAIL_FROM`, `EMAIL_TO`); no leas ni edites archivos `.env*`. Si agregas una variable, documéntala en `AGENTS.md`.
- `tls.rejectUnauthorized` debe quedar en `true` fuera de pruebas locales.
- Cabeceras de seguridad globales en `next.config.ts` (`headers()`, `poweredByHeader: false`). Antes de agregar una CSP, consulta `node_modules/next/dist/docs/app/guides/content-security-policy.md` y prueba que GSAP, `next/font` y los estilos inline sigan funcionando.
- En el cliente (`Contact-Section.tsx`), los errores 429 y de red se informan con `sonner`; el botón se deshabilita mientras `loading` para evitar doble envío.
