import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'bike';
const bike: AnimatedIcon = {
  id: ID,
  title: 'Bike',
  svg: html` <svg
    id="${ID}"
    class="bike"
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
    <circle class="bike__wheel__1" cx="18.5" cy="17.5" r="3.5" />
    <circle class="bike__wheel__2" cx="5.5" cy="17.5" r="3.5" />
    <circle class="bike__center" cx="15" cy="5" r="1" />
    <path class="bike__frame" d="M12 17.5V14l-3-3 4-3 2 3h2" />
  </svg>`,
  css: css`
    .bike {
      overflow: visible;
      transform-origin: center center;
    }

    .bike * {
      transform-origin: center center;
    }

    @keyframes bike-rotate {
      0% {
        transform: rotate(0deg);
      }
      20% {
        transform: rotate(-45deg);
      }
      80% {
        transform: rotate(-45deg);
      }
      100% {
        transform: rotate(0deg);
      }
    }

    .example-trigger:hover .bike {
      animation: bike-rotate 1s ease-in-out;
    }
  `,
};

export { bike };
