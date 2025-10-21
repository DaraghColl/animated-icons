import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'clipboard';
const clipboard: AnimatedIcon = {
  id: ID,
  title: 'Clipboard',
  svg: html` <svg
    id="${ID}"
    class="clipboard"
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
    <rect width="8" height="4" x="8" y="2" rx="1" />
    <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" />
    <path d="M16 4h2a2 2 0 0 1 1.73 1" />
    <path class="clipboard__note" d="M8 18h1" />
    <path
      class="clipboard__pen"
      d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
    />
  </svg>`,
  css: css`
    .clipboard {
      overflow: visible;
    }

    .clipboard * {
      transform-origin: center center;
    }

    @keyframes clipboard-pen-wiggle {
      0%,
      100% {
        transform: rotate(0deg);
      }
      25% {
        transform: rotate(-15deg);
      }
      50% {
        transform: rotate(15deg);
      }
      75% {
        transform: rotate(-15deg);
      }
    }

    @keyframes clipboard-note-fade-in {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }

    .example-trigger:hover .clipboard__pen {
      animation: clipboard-pen-wiggle 1s ease-out;
    }

    .example-trigger:hover .clipboard__note {
      animation: clipboard-note-fade-in 1s ease-out 0.1s;
      animation-fill-mode: both;
    }
  `,
};

export { clipboard };
