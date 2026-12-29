import type { ImageMetadata } from 'astro';

const GITHUB = 'https://github.com/VlV-515';
export const HOME_VLV = 'https://vlv-515.github.io/home-vlv/es/';

const icons = import.meta.glob<{ default: ImageMetadata }>('../assets/icons/*.svg', { eager: true });
const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.png', { eager: true });

export const icon = (name: string) => icons[`../assets/icons/${name}.svg`]!.default;
export const shot = (name: string) => shots[`../assets/shots/${name}.png`]!.default;

interface Project {
  name: string;
  icon: string;
  kind: string;
  text: string;
  shot?: { file: string; alt: string };
  links: { label: string; href: string }[];
}

/** Descripciones tomadas de la ficha de cada producto en Home vlv. */
export const featured: Project[] = [
  {
    name: 'Nexus vlv',
    icon: 'nexus',
    kind: 'App para Mac · Tauri 2, Rust y Svelte',
    text: 'Todos los repositorios de una tarea en una pestaña, cada uno con su rama, sus cambios y su terminal.',
    shot: {
      file: 'nexus',
      alt: 'Nexus vlv con tres repositorios de una tarea lado a lado, uno con la terminal en marcha',
    },
    links: [
      { label: 'Descargar', href: `${GITHUB}/nexus-vlv/releases/latest` },
      { label: 'Código', href: `${GITHUB}/nexus-vlv` },
    ],
  },
  {
    name: 'Angular Dojo',
    icon: 'angular-dojo',
    kind: 'Retos · Angular, Jest y Playwright',
    text: 'Cada rama es una app de Angular rota. La reparas y las pruebas te dicen si lo lograste.',
    links: [
      { label: 'Sitio', href: 'https://vlv-515.github.io/Angular-Dojo-VlV/' },
      { label: 'Código', href: `${GITHUB}/Angular-Dojo-VlV` },
    ],
  },
  {
    name: 'ngx-mat-datetime-panel',
    icon: 'datetime-panel',
    kind: 'Paquete npm · Angular Material',
    text: 'Fecha y hora en un solo panel para Angular Material, sin pasos ni listas desplegables.',
    links: [
      { label: 'Demo', href: 'https://vlv-515.github.io/ngx-mat-datetime-panel-demo/' },
      { label: 'npm', href: 'https://www.npmjs.com/package/ngx-mat-datetime-panel' },
      { label: 'Código', href: `${GITHUB}/ngx-mat-datetime-panel` },
    ],
  },
  {
    name: 'Term vlv',
    icon: 'term',
    kind: 'App para Mac · Tauri 2, Rust y Svelte',
    text: 'Una terminal que avisa cuando te necesita y muestra los archivos de tus servidores junto a los de tu Mac.',
    shot: {
      file: 'term',
      alt: 'Term vlv con pestañas verticales, una terminal conectada a un servidor y los archivos de la Mac y del servidor lado a lado',
    },
    links: [
      { label: 'Descargar', href: `${GITHUB}/term-vlv/releases/latest` },
      { label: 'Código', href: `${GITHUB}/term-vlv` },
    ],
  },
  {
    name: 'Dojo Frontend Angular y Dojo Backend Go',
    icon: 'dojo-frontend-angular',
    kind: 'Cursos prácticos · Angular y Go',
    text: 'Dos cursos que se complementan, con retos que empiezan en rojo y terminan en verde.',
    links: [
      { label: 'Código de Frontend', href: `${GITHUB}/dojo_frontend_angular` },
      { label: 'Código de Backend', href: `${GITHUB}/dojo_backend_go` },
    ],
  },
];

/** El resto de la familia: el icono lleva a su página en Home vlv, que usa el mismo nombre. */
export const family = [
  ['paste', 'Paste'],
  ['clean', 'Clean'],
  ['backup', 'Backup'],
  ['2fa', '2FA'],
  ['lockapp', 'Lockapp'],
  ['dont-touch', 'Dont Touch'],
  ['screen-size', 'Screen size'],
  ['caffeine', 'Caffeine'],
  ['tomito', 'Tomito'],
  ['meet', 'Meet'],
  ['clasecitas', 'clasecitas'],
  ['code-kit', 'code-kit'],
  ['angular-testing', 'Angular Testing Lab'],
].map(([slug, name]) => ({ slug: slug!, name: name!, href: `${HOME_VLV}${slug}/` }));
