import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'trash';
const trash: AnimatedIcon = {
  id: ID,
  title: 'Trash',
  svg: html` <svg
    id="${ID}"
    class="trash"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 -4 24 28"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <g class="trash__lid">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </g>
  </svg>`,
  css: css`
    .trash {
      overflow: visible;
    }

    .trash__lid {
      transform-origin: top center;
    }

    @keyframes trash-lid-move {
      0%,
      100% {
        transform: rotate(0deg) translateY(0);
      }
      50% {
        transform: rotate(15deg) translateY(-2px);
      }
    }

    .example-trigger:hover .trash__lid {
      animation: trash-lid-move 1s ease-in-out;
    }
  `,
};

export { trash };
