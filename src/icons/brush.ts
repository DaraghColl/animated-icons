import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'brush';
const brush: AnimatedIcon = {
  id: ID,
  title: 'Brush',
  svg: html` <svg
    id="${ID}"
    class="brush"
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
    <path d="m16 22-1-4" />
    <path
      d="M19 13.99a1 1 0 0 0 1-1V12a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v.99a1 1 0 0 0 1 1"
    />
    <path d="M5 14h14l1.973 6.767A1 1 0 0 1 20 22H4a1 1 0 0 1-.973-1.233z" />
    <path d="m8 22 1-4" />
  </svg>`,
  css: css`
    .brush {
      overflow: visible;
      transform-origin: center center;
    }

    .brush * {
      transform-origin: center center;
    }

    @keyframes brush-shake {
      0%,
      100% {
        transform: rotate(0deg);
      }
      20% {
        transform: rotate(-15deg);
      }
      40% {
        transform: rotate(15deg);
      }
      60% {
        transform: rotate(-15deg);
      }
      80% {
        transform: rotate(15deg);
      }
    }

    .example-trigger:hover .brush {
      animation: brush-shake 1s ease-in-out;
    }
  `,
};

export { brush };
