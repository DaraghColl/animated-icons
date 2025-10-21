import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'check';
const check: AnimatedIcon = {
  id: ID,
  title: 'Check',
  svg: html` <svg
    id="${ID}"
    class="check"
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
    <path class="check__circle" d="M21.801 10A10 10 0 1 1 17 3.335" />
    <path class="check__line" d="m9 11 3 3L22 4" />
  </svg>`,
  css: css`
    .check {
      overflow: visible;
    }

    .check__circle,
    .check__line {
      stroke-dasharray: 100;
    }

    @keyframes check-draw {
      0% {
        stroke-dashoffset: 100;
      }
      100% {
        stroke-dashoffset: 0;
      }
    }

    .example-trigger:hover .check__circle {
      animation: check-draw 1.5s ease-out;
    }

    .example-trigger:hover .check__line {
      animation: check-draw 2s ease-out 0.5s;
      animation-fill-mode: both;
    }
  `,
};

export { check };
