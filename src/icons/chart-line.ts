import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'chart-line';
const chartLine: AnimatedIcon = {
  id: ID,
  title: 'Chart Line',
  svg: html` <svg
    id="${ID}"
    class="chart-line"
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
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    <path class="chart-line__line" d="M5 19L8 15L11 17L14 11L17 13L19 5" />
  </svg>`,
  css: css`
    .chart-line {
      overflow: visible;
    }

    .chart-line__line {
      stroke-dasharray: 100;
    }

    @keyframes chart-line-draw {
      0% {
        stroke-dashoffset: 100;
      }
      100% {
        stroke-dashoffset: 0;
      }
    }

    .example-trigger:hover .chart-line__line {
      animation: chart-line-draw 3s ease-out;
    }
  `,
};

export { chartLine };
