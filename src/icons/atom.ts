import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'atom';
const atom: AnimatedIcon = {
  id: ID,
  title: 'Atom',
  svg: html` <svg
    id="${ID}"
    class="atom"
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
    <circle class="atom__center" cx="12" cy="12" r="1" />
    <path
      class="atom__circle_1"
      d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"
    />
    <path
      class="atom__circle_2"
      d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"
    />
  </svg>`,
  css: css`
    .atom {
      overflow: visible;
      transform-origin: center center;
    }

    .atom * {
      transform-origin: center center;
    }

    @keyframes atom-center-blink {
      0%,
      100% {
        opacity: 1;
      }
      25% {
        opacity: 0;
      }
      50% {
        opacity: 1;
      }
      75% {
        opacity: 0;
      }
    }

    @keyframes atom-circle-1-spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(180deg);
      }
    }

    @keyframes atom-circle-2-spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(-180deg);
      }
    }

    .atom {
      overflow: visible;
    }

    .example-trigger:hover .atom__center {
      animation: atom-center-blink 1s ease-in-out;
    }

    .example-trigger:hover .atom__circle_1 {
      animation: atom-circle-1-spin 1s ease-in-out;
      transform-origin: center center;
    }

    .example-trigger:hover .atom__circle_2 {
      animation: atom-circle-2-spin 1s ease-in-out;
      transform-origin: center center;
    }
  `,
};

export { atom };
