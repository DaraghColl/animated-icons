import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'toggle';
const toggle: AnimatedIcon = {
  id: ID,
  title: 'Toggle',
  svg: html` <svg
    id="${ID}"
    class="toggle"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <circle class="toggle__circle" cx="9" cy="12" r="3" />
    <rect width="20" height="14" x="2" y="5" rx="7" />
  </svg>`,
  css: css`
    .toggle {
      overflow: visible;
    }

    .toggle * {
      transform-origin: center center;
    }

    .toggle__circle {
      transform-origin: center center;
    }

    @keyframes toggle-move {
      0%,
      100% {
        transform: translateX(0px);
      }
      50% {
        transform: translateX(8px);
      }
    }

    .example-trigger:hover .toggle__circle {
      animation: toggle-move 1s ease-in-out;
    }
  `,
};

export { toggle };
