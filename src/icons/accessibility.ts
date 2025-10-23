import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'accessibility';
const accessibility: AnimatedIcon = {
  id: ID,
  title: 'Accessibility',
  svg: html` <svg
    id="${ID}"
    class="accessibility"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lucide lucide-accessibility-icon lucide-accessibility"
  >
    <path d="m18 19 1-7-6 1" />
    <g class="accessibility__arm">
      <circle cx="16" cy="4" r="1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
    </g>
    <g class="accessibility__wheel">
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </g>
  </svg>`,
  css: css`
    .animated .accessibility__wheel {
      animation: accessibility-wheel-spin 0.5s linear 0.25s;
      transform-origin: 37.5% 66.67%;
    }

    .animated .accessibility__arm {
      animation: accessibility-arm-wave 0.5s ease-in-out;
      transform-origin: 50% 50%;
    }

    @keyframes accessibility-arm-wave {
      0% {
        transform: rotate(0deg);
      }
      50% {
        transform: rotate(-20deg);
      }
      100% {
        transform: rotate(0deg);
      }
    }

    @keyframes accessibility-wheel-spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `,
};

export { accessibility };
