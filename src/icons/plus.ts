import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'plus';
const plus: AnimatedIcon = {
  id: ID,
  title: 'Plus',
  svg: html` <svg
    id="${ID}"
    class="plus"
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
    <path
      class="plus__container"
      d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
    />
    <line class="plus__line plus__line--1" x1="12" x2="12" y1="8" y2="16" />
    <line class="plus__line plus__line--2" x1="8" x2="16" y1="12" y2="12" />
  </svg>`,
  css: css`
    .plus {
      overflow: visible;
    }

    .plus__container,
    .plus__line {
      transform-origin: center center;
    }

    @keyframes plus-container-rotate {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(-180deg);
      }
    }

    @keyframes plus-line-rotate {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(180deg);
      }
    }

    .example-trigger:hover .plus__container {
      animation: plus-container-rotate 1s ease-in-out forwards;
    }

    .example-trigger:hover .plus__line--1,
    .example-trigger:hover .plus__line--2 {
      animation: plus-line-rotate 1s ease-in-out forwards;
    }
  `,
};

export { plus };
