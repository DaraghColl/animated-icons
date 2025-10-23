import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'align-end-horizontal';
const alignEndHorizontal: AnimatedIcon = {
  id: ID,
  title: 'Align End Horizontal',
  svg: html` <svg
    id="${ID}"
    class="align-end-horizontal"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-align-end-horizontal-icon lucide-align-end-horizontal"
  >
    <rect class="align-end-horizontal__rect--1" width="6" height="16" x="4" y="2" rx="2" />
    <rect class="align-end-horizontal__rect--2" width="6" height="9" x="14" y="9" rx="2" />
    <path class="align-end-horizontal__floor" d="M22 22H2" />
  </svg>`,
  css: css`
    .animated .align-end-horizontal__rect--1,
    .animated .align-end-horizontal__rect--2 {
      animation: bounceIn 0.8s ease-out;
    }

    .animated .align-end-horizontal__rect--1 {
      animation-delay: 0s;
    }

    .animated .align-end-horizontal__rect--2 {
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

export { alignEndHorizontal };
