import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'air-vent';
const airVent: AnimatedIcon = {
  id: ID,
  title: 'Air Vent',
  svg: html` <svg
    id="${ID}"
    class="air-vent"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-air-vent-icon lucide-air-vent"
  >
    <path d="M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M6 8h12" />
    <path class="air-vent__air--1" d="M10 12v5A2 2 0 1 1 6.6 15.572" />
    <path class="air-vent__air--2" d="M14 12v7.53a2.5 2.5 0 1 0 4 -2.03" />
  </svg>`,
  css: css`
    .air-vent {
      overflow: visible;
    }

    .air-vent__air--1,
    .air-vent__air--2 {
      stroke-dasharray: 100;
    }

    @keyframes air-blow {
      0% {
        stroke-dashoffset: 100;
      }
      100% {
        stroke-dashoffset: 0;
      }
    }

    .example-trigger:hover .air-vent__air--1,
    .example-trigger:hover .air-vent__air--2 {
      animation: air-blow 1s ease-in-out 2;
    }
  `,
};

export { airVent };
