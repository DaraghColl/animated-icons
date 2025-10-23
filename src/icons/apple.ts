import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'apple';
const apple: AnimatedIcon = {
  id: ID,
  title: 'Apple',
  svg: html`<svg
    id="${ID}"
    class="apple"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-apple-icon lucide-apple"
  >
    <path class="apple__stem" d="M12 6.528V3a1 1 0 0 1 1-1h0" />
    <path
      d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"
    />
  </svg>`,
  css: css`
    .apple {
      overflow: visible;
    }

    .animated .apple__stem {
      animation: stem-bounce 0.5s ease-in-out;
    }

    @keyframes stem-bounce {
      50% {
        transform: translateY(-0.25rem);
      }
      100% {
        transform: translateY(0);
      }
    }
  `,
};

export { apple };
