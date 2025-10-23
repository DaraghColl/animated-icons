import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'archive';
const archive: AnimatedIcon = {
  id: ID,
  title: 'Archive',
  svg: html`<svg
    id="${ID}"
    class="archive"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-archive-icon lucide-archive"
  >
    <rect class="archive__lid" width="20" height="5" x="2" y="3" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
    <path d="M10 12h4" />
  </svg>`,
  css: css`
    .archive {
      overflow: visible;
    }

    .animated .archive__lid {
      animation: archive-lid-move 0.5s ease-in;
    }

    @keyframes archive-lid-move {
      0% {
        opacity: 0;
        transform: translateY(-0.25rem);
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }
  `,
};

export { archive };
