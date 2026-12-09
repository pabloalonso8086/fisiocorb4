# fisiocorb3

Web de Fisio Vall del Corb: Astro 7, Tailwind 4, estática, desplegada en Cloudflare Pages. Bilingüe ca/es.

Guía para editar contenidos (para el cliente): **[LLEGEIX-ME.md](LLEGEIX-ME.md)**.

## Estructura

| Ruta | Qué es |
|---|---|
| `textos.json` | **Todos** los textos ca/es + rutas + datos del negocio. Única fuente de i18n. |
| `src/i18n/index.ts` | Lector de `textos.json` (`useT(lang)` → `t`, `h`, `hf`, `p`, `raw`, `r`) y mini-marcado. |
| `src/pages/[...path].astro` | Ruta única: genera todas las páginas desde `rutes` + colección `blog`. |
| `src/lib/pagines.ts` | Registro clave de ruta → vista (`src/views/*.astro`). |
| `src/content/blog/{ca,es}/*.md` | Artículos (URL = nombre del fichero, igual que en WordPress). |
| `src/content/legal/{ca,es}/*.md` | Textos legales. |
| `public/_redirects` | 301 de la web antigua (formato Cloudflare). |
| `public/_headers` | Cabeceras HTTP: seguridad y caché (formato Cloudflare). |
| `wrangler.jsonc` | Configuración del proyecto de Cloudflare Pages (sirve `dist/`). |
| `scripts/check-redirects.mjs` | Se ejecuta tras `astro build`: cada URL de `scripts/urls-web-antiga.txt` debe ser página o 301 válido. |

Catalán sin prefijo (por defecto, `x-default`), castellano bajo `/es/`. hreflang en todas las páginas; los artículos sin traducción solo declaran su propio idioma.

## Añadir una página

1. Ruta en `textos.json → rutes` (`{ "ca": "/…/", "es": "/es/…/" }`).
2. Textos en `textos.json → <clave>`.
3. Vista en `src/views/` (props `lang`, `alternates`) y registro en `src/lib/pagines.ts`.

## Comandos (pnpm)

```bash
pnpm install
pnpm dev
pnpm build        # astro build + comprobación de redirecciones
pnpm preview      # wrangler pages dev sobre dist/
pnpm run deploy   # wrangler pages deploy
```

## Despliegue en Cloudflare

**Desde local:** `pnpm wrangler login` (una vez) y `pnpm run deploy`.

La primera vez, si el proyecto de Pages aún no existe, `wrangler pages deploy` pregunta si lo crea (con el nombre `fisiocorb` de `wrangler.jsonc`).

**Automático desde Git:** en el panel de Cloudflare → Workers & Pages → Create → Pages → Connect to Git, y configura:

| Campo | Valor |
|---|---|
| Framework preset | `Astro` (o ninguno) |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Root directory | `/` |

La versión de Node la fija `.node-version`. Cada rama y cada PR tienen su previsualización automática. Después, en el proyecto de Pages → Custom domains, añade `fisiocorb.cat` y `www.fisiocorb.cat` (el dominio debe estar en Cloudflare). Si venías del Worker, quita antes esos dominios del Worker.

Efectos: todos respetan `prefers-reduced-motion`. Sin scripts de terceros en el código. Solo cookies técnicas (aviso de cookies informativo y `__cf_bm` de Cloudflare); Cloudflare puede añadir estadísticas anónimas sin cookies, y la política de cookies lo explica.
