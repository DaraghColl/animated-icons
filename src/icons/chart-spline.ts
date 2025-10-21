import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'chart-spline';
const chartSpline: AnimatedIcon = {
  id: ID,
  title: 'Chart Spline',
  svg: html` <svg
    id="${ID}"
    class="chart-spline"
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
    <path class="chart-spline__line" d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" />
  </svg>`,
  css: css`
    .chart-spline {
      overflow: visible;
    }

    .chart-spline__line {
      stroke-dasharray: 100;
    }

    @keyframes chart-spline-draw {
      0% {
        stroke-dashoffset: 100;
      }
      100% {
        stroke-dashoffset: 0;
      }
    }

    .example-trigger:hover .chart-spline__line {
      animation: chart-spline-draw 3s ease-out;
    }
  `,
};

export { chartSpline };
