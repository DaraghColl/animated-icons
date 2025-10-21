import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'rocket';
const rocket: AnimatedIcon = {
  id: ID,
  title: 'Rocket',
  svg: html` <svg
    id="${ID}"
    class="rocket"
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
      class="rocket__fire"
      d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
    />
    <path
      d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
    />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>`,
  css: css`
    .rocket {
      overflow: visible;
      transform-origin: center center;
    }

    .rocket__fire {
      transform-origin: center bottom;
    }

    @keyframes rocket-tilt {
      0%,
      100% {
        transform: rotate(1deg) translateY(0);
      }
      25% {
        transform: rotate(5deg) translateY(-2px);
      }
      50% {
        transform: rotate(-5deg) translateY(0);
      }
      75% {
        transform: rotate(5deg) translateY(-2px);
      }
    }

    @keyframes rocket-fire-scale {
      0%,
      100% {
        transform: scaleY(1);
      }
      50% {
        transform: scaleY(1.2);
      }
    }

    .example-trigger:hover .rocket {
      animation: rocket-tilt 1s ease-in-out;
    }

    .example-trigger:hover .rocket__fire {
      animation: rocket-fire-scale 1s ease-in-out;
    }
  `,
};

export { rocket };
