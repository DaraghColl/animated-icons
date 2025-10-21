import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'orbit';
const orbit: AnimatedIcon = {
  id: ID,
  title: 'Orbit',
  svg: html` <svg
    id="${ID}"
    class="orbit"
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
    <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
    <circle cx="19" cy="5" r="2" />
    <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
    <circle cx="5" cy="19" r="2" />
    <circle class="orbit__inner-circle" cx="12" cy="12" r="3" />
  </svg>`,
  css: css`
    .orbit {
      overflow: visible;
      transform-origin: center center;
    }

    .orbit * {
      transform-origin: center center;
    }

    @keyframes orbit-rotate-scale {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    @keyframes orbit-inner-circle-pulse {
      0%,
      100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.5);
      }
    }

    .example-trigger:hover .orbit__inner-circle {
      animation: orbit-inner-circle-pulse 1s ease-in-out forwards;
    }

    .example-trigger:hover .orbit {
      animation: orbit-rotate-scale 1s ease-in-out forwards; /* Added 'forwards' */
    }
  `,
};

export { orbit };
