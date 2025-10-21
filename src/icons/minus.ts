import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'minus';
const minus: AnimatedIcon = {
  id: ID,
  title: 'Minus',
  svg: html` <svg
    id="${ID}"
    class="minus"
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
      class="minus__container"
      d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
    />
    <line class="minus__line" x1="8" x2="16" y1="12" y2="12" />
  </svg>`,
  css: css`
    .minus {
      overflow: visible;
    }

    .minus__container,
    .minus__line {
      transform-origin: center center;
    }

    @keyframes minus-container-rotate {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(-180deg);
      }
    }

    @keyframes minus-line-rotate {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(180deg);
      }
    }

    .example-trigger:hover .minus__container {
      animation: minus-container-rotate 1s ease-in-out forwards;
    }

    .example-trigger:hover .minus__line {
      animation: minus-line-rotate 1s ease-in-out forwards;
    }
  `,
};

export { minus };
