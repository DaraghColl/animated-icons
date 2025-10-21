import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'wifi';
const wifi: AnimatedIcon = {
  id: ID,
  title: 'Wifi',
  svg: html` <svg
    id="${ID}"
    class="wifi"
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
    <path class="wifi__4" d="M2 8.82a15 15 0 0 1 20 0" />
    <path class="wifi__3" d="M5 12.859a10 10 0 0 1 14 0" />
    <path class="wifi__2" d="M8.5 16.429a5 5 0 0 1 7 0" />
    <path class="wifi__1" d="M12 20h.01" />
  </svg>`,
  css: css`
    .wifi {
      overflow: visible;
    }

    @keyframes wifi-fade-in {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }

    .example-trigger:hover .wifi__1 {
      animation: wifi-fade-in 1s ease-out;
      animation-fill-mode: both;
    }

    .example-trigger:hover .wifi__2 {
      animation: wifi-fade-in 1s ease-out 0.25s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .wifi__3 {
      animation: wifi-fade-in 1s ease-out 0.5s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .wifi__4 {
      animation: wifi-fade-in 1s ease-out 0.75s;
      animation-fill-mode: both;
    }
  `,
};

export { wifi };
