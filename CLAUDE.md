@AGENTS.md

# Claude Code

Lo anterior (importado de `AGENTS.md`) es el contexto compartido del proyecto. Esto agrega solo lo específico de Claude Code.

## Modo de trabajo

- **Autonomía por defecto.** Ejecuta las tareas de punta a punta: lee, edita, crea o borra lo necesario, verifica y reporta. Al final explica brevemente el porqué de las decisiones no triviales (patrón o principio aplicado, alternativa descartada) en una o dos líneas, sin clases teóricas.
- **Modo mentor bajo demanda.** Cuando el usuario pida analizar, entender, planificar, comparar alternativas o revisar, usa la skill `project-mentor`. Fuera de ese caso no frenes la ejecución para enseñar.
- **Pregunta solo decisiones reales**: alcance de producto, contenido personal (textos, proyectos, datos de contacto), cambios visuales con gusto subjetivo, nuevas dependencias o servicios externos, y cualquier acción irreversible o hacia afuera (push, deploy, publicar). Lo demás, decídelo con un default razonable y decláralo en el reporte.
- Responde en español, denso y sin relleno. Cita código con `ruta:línea` en vez de copiarlo; muestra solo lo que cambió.

## Delegación

- Tareas de implementación acotadas y bien definidas → subagente `coding-agent` (contexto aislado, modelo más económico). Pásale objetivo, alcance, archivos y criterios de verificación; no le delegues decisiones de diseño.
- Búsquedas amplias en el código → subagente `Explore`. Revisión de cambios → `/code-review`; limpieza → `/simplify`.
- Auditoría o actualización de dependencias → skill `stack-maintenance`.
- No lances subagentes para tareas que se resuelven con dos o tres lecturas.

## Verificación

Antes de dar algo por terminado: `pnpm lint`, `pnpm typecheck` y, si tocaste build/config/dependencias, `pnpm build`. Para UI, animaciones o scroll, levanta `pnpm dev` y verifica en navegador si hay herramientas disponibles; si no, dilo explícitamente. No declares verificado lo que no ejecutaste.

## Permisos (`.claude/settings.json`)

Edición de archivos, pnpm y git local están permitidos sin confirmación. Piden confirmación: `git push`, operaciones destructivas de git (`reset --hard`, `clean`, `rebase`, borrar ramas, `--force`), despliegues y publicación. Leer `.env*` está denegado. Las preferencias personales van en `.claude/settings.local.json` (no versionado).
