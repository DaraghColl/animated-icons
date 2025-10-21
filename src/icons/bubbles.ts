import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'bubbles';
const bubbles: AnimatedIcon = {
  id: ID,
  title: 'Bubbles',
  svg: html` <svg
    id="${ID}"
    class="bubbles"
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
    <path class="bubbles__line" d="M7.2 14.8a2 2 0 0 1 2 2" />
    <circle class="bubbles__circle__2" cx="18.5" cy="8.5" r="3.5" />
    <circle class="bubbles__circle__1" cx="7.5" cy="16.5" r="5.5" />
    <circle class="bubbles__circle__3" cx="7.5" cy="4.5" r="2.5" />
  </svg>`,
  css: css`
    .bubbles {
      overflow: visible;
    }

    .bubbles * {
      transform-origin: center center;
    }

    @keyframes bubbles-fade-in {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }

    .example-trigger:hover .bubbles__line,
    .example-trigger:hover .bubbles__circle__1 {
      animation: bubbles-fade-in 1s ease-out;
    }

    .example-trigger:hover .bubbles__circle__2 {
      animation: bubbles-fade-in 1s ease-out 0.5s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .bubbles__circle__3 {
      animation: bubbles-fade-in 1s ease-out 1s;
      animation-fill-mode: both;
    }
  `,
};

export { bubbles };
