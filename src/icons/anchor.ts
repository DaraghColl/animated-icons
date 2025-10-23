import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'anchor';
const anchor: AnimatedIcon = {
  id: ID,
  title: 'Anchor',
  svg: html`<svg
    id="${ID}"
    class="anchor"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-anchor-icon lucide-anchor"
  >
    <path d="M12 22V8" />
    <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    <circle cx="12" cy="5" r="3" />
  </svg>`,
  css: css`
    .anchor {
      transform-origin: top center;
    }

    .animated .anchor {
      animation: swing 1s ease-in-out;
    }

    @keyframes swing {
      0% {
        transform: rotate(0deg);
      }
      20% {
        transform: rotate(-20deg);
      }
      40% {
        transform: rotate(20deg);
      }
      60% {
        transform: rotate(-20deg);
      }
      80% {
        transform: rotate(20deg);
      }
      100% {
        transform: rotate(0deg);
      }
    }
  `,
};

export { anchor };
