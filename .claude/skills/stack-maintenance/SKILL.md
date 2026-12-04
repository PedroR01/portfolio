---
name: stack-maintenance
description: Audita vulnerabilidades y actualiza las dependencias del portfolio (pnpm, Next.js, React, TypeScript, ESLint, Tailwind, GSAP, nodemailer) respetando los techos de compatibilidad, y revisa la seguridad del código propio. Usar cuando el usuario pida revisar vulnerabilidades, actualizar el stack, resolver avisos de pnpm audit o de upgrade de Next.js.
argument-hint: "[audit | update | <paquete>]"
---

# Mantenimiento del stack

Objetivo: dejar `pnpm audit` limpio y el stack en las versiones más recientes **compatibles entre sí**, sin romper lint, tipos ni build. Las decisiones de mayor riesgo se consultan con el usuario.

## 1. Diagnóstico

```bash
pnpm audit                 # vulnerabilidades (pnpm audit --json para procesarlas)
pnpm outdated              # versiones disponibles
pnpm peers check           # conflictos de peer dependencies
pnpm audit deprecations    # paquetes deprecados
```

Agrupa los hallazgos por paquete directo (de quién depende cada transitiva: `pnpm why <paquete>`) y por severidad. Revisa también el código propio: `app/api/`, `lib/email.ts`, `lib/rate-limit.ts`, `next.config.ts`, enlaces `target="_blank"`, uso de `dangerouslySetInnerHTML` y manejo de secretos (ver `.claude/rules/api-security.md`).

## 2. Plan de actualización

- Lee las notas de versión de cada major antes de subirlo. Para Next.js usa la guía versionada `node_modules/next/dist/docs/app/getting-started/upgrading.md` (y `next upgrade` si corresponde).
- Comprueba los peer ranges antes de subir majors (`npm view <paquete>@latest peerDependencies`). Techos conocidos (reverificar en cada pasada):
  - **TypeScript ≤ 6.0.x**: `typescript-eslint` (vía `eslint-config-next`) exige `typescript <6.1`. TypeScript 7 (compilador nativo) no es compatible todavía.
  - **ESLint 9.x**: `eslint-plugin-react`, `eslint-plugin-import` y `eslint-plugin-jsx-a11y` no declaran soporte de ESLint 10 (funciona en pruebas, pero sin soporte oficial). ESLint 9 está fuera de soporte: revisa si `eslint-config-next` ya habilitó la 10.
  - `next` y `eslint-config-next` van siempre en la **misma versión exacta**.
  - `@types/node` acompaña al Node mínimo de `engines` (no al Node local).
  - `next-devtools-mcp` está fijado en `.mcp.json` (no es dependencia del proyecto): revisa su última versión (`npm view next-devtools-mcp version`) y sus notas antes de subirla.
- Consulta al usuario antes de: majors con breaking changes que afecten código o UX, cambiar de librería, agregar `overrides` permanentes o subir el Node mínimo.

## 3. Aplicar

```bash
pnpm add <pkg>@<versión> ...        # dependencias
pnpm add -D <pkg>@<versión> ...     # devDependencies
```

Si quedan transitivas vulnerables o peers desfasados tras subir los directos, regenera la resolución (borrar `pnpm-lock.yaml` y `node_modules` y `pnpm install`) antes de recurrir a `pnpm.overrides`. Elimina `@types/*` de paquetes que ya incluyen sus tipos.

## 4. Verificar

```bash
pnpm audit && pnpm peers check
pnpm lint && pnpm typecheck && pnpm build
```

Si un major cambia APIs usadas (por ejemplo iconos de `lucide-react`, transporte de `nodemailer`, tipos de React), revisa los usos con búsqueda y prueba en navegador las secciones afectadas.

## 5. Reporte

Tabla antes → después por paquete, vulnerabilidades resueltas (por severidad) y restantes con su motivo, techos de compatibilidad encontrados, cambios de código necesarios y qué quedó sin verificar en navegador.

## Notas de entorno (sandbox de Claude Code en Linux)

Si `pnpm` falla con `ERR_PNPM_STORE_DIR_OPEN_OPERATION_LOCK` o `EROFS` por el sandbox, redirige store, estado y runtime a `$TMPDIR` solo para ese comando:

```bash
XDG_RUNTIME_DIR=$TMPDIR/run XDG_CACHE_HOME=$TMPDIR/xdg-cache \
  pnpm install --store-dir $TMPDIR/pnpm-store --state-dir $TMPDIR/pnpm-state
```

`npm view` necesita `npm_config_cache=$TMPDIR/npmcache`. Si `next build` falla leyendo archivos enmascarados por el sandbox (dotfiles como `.zprofile` o `.claude/settings.local.json`), compila una copia del proyecto en `$TMPDIR` sin esos archivos: es un artefacto del sandbox, no un error del proyecto.
