import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'align-end-vertical';
const alignEndVertical: AnimatedIcon = {
  id: ID,
  title: 'Align End Vertical',
  svg: html` <svg
    id="${ID}"
    class="align-end-vertical"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-align-end-vertical-icon lucide-align-end-vertical"
  >
    <rect class="align-end-vertical__rect--1" width="16" height="6" x="2" y="4" rx="2" />
    <rect class="align-end-vertical__rect--2" width="9" height="6" x="9" y="14" rx="2" />
    <path class="align-end-vertical__floor" d="M22 22V2" />
  </svg>`,
  css: css`
    .animated .align-end-vertical__rect--1,
    .animated .align-end-vertical__rect--2 {
      animation: bounceIn 0.8s ease-out;
    }

    .animated .align-end-vertical__rect--1 {
      animation-delay: 0s;
    }

    .animated .align-end-vertical__rect--2 {
      animation-delay: 0.2s;
    }

    @keyframes bounceIn {
      0% {
        transform: scale(0.3);
        opacity: 0;
      }
      50% {
        transform: scale(1.05);
      }
      70% {
        transform: scale(0.9);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
  `,
};

export { alignEndVertical };
