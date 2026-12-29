# AGENTS.md

Portfolio personal de Jorge Ignacio Tirado. Se publica en `https://vlv-515.github.io/portfolio/` con GitHub Pages.

El mensaje público, la confidencialidad del empleador y los permisos de commit y push están en `../../AGENTS.md`, del repo `agente-portfolio-vlv` que contiene este proyecto. Si trabajas sin ese repo: no publiques nada interno del empleador, no inventes experiencia ni cifras y no hagas push sin permiso.

En Codex, usa la skill local `caveman` en modo `ultra`. En Claude Code manda el modo activo de la sesión.

## Comandos

- `npm run dev`: servidor local (Astro).
- `npm run check`: tipos. El despliegue lo corre antes del build.
- `npm run build`: genera `dist/`. Debe pasar antes de cerrar un cambio; el hook de Husky lo corre en cada commit.
- `npm run preview`: revisa el build.

## Contrato público

- La `base` es `/portfolio/` mientras el repo se llame `portfolio`. Si cambia el nombre o el dueño, actualiza la `base`, las URL absolutas y el sitemap.
- Cada push a `main` publica con `.github/workflows/deploy.yml`.
- `public/jorge-ignacio-tirado-cv.pdf` y `public/curriculum-vitae-preview.png` son rutas públicas. Se generan en el repo `curriculum-vitae` y se copian aquí; no se editan.
- Conserva `og:*`, JSON-LD Person, `robots.txt` y `sitemap.xml`. Actualiza `lastmod` cuando cambie el contenido.

## Estructura

- `src/data/profile.ts`: contacto, experiencia y skills. `src/data/projects.ts`: proyectos destacados y el resto de la familia.
- `src/pages/index.astro`: la página, el SEO y los textos. `src/styles/global.css`: tokens y estilos.
- Los iconos y las capturas de `src/assets/` son copias de Home vlv.

## Contenido

- Sitio solo en español es-MX.
- De 3 a 5 proyectos destacados. El catálogo completo vive en Home vlv y se enlaza.
- Sin proyectos de tutorial ni enlaces de demo que no funcionen.
- `Angular Dojo` mide el nivel real en Angular. `Dojo Frontend Angular` y `Dojo Backend Go` enseñan cómo se trabaja en un equipo y se complementan.

## Diseño

- Misma familia que Home vlv: tokens Ayu, Nunito, logo VlV y temas sistema, claro y oscuro. No es una copia de esa página.
- Sin CDN de estilos ni fuentes remotas.
