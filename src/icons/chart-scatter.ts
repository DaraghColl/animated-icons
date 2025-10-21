import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'chart-scatter';
const chartScatter: AnimatedIcon = {
  id: ID,
  title: 'Chart Scatter',
  svg: html` <svg
    id="${ID}"
    class="chart-scatter"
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
    <circle
      class="chart-scatter__circle chart-scatter__circle--1"
      cx="7.5"
      cy="7.5"
      r=".5"
      fill="currentColor"
    />
    <circle
      class="chart-scatter__circle chart-scatter__circle--2"
      cx="18.5"
      cy="5.5"
      r=".5"
      fill="currentColor"
    />
    <circle
      class="chart-scatter__circle chart-scatter__circle--3"
      cx="11.5"
      cy="11.5"
      r=".5"
      fill="currentColor"
    />
    <circle
      class="chart-scatter__circle chart-scatter__circle--4"
      cx="7.5"
      cy="16.5"
      r=".5"
      fill="currentColor"
    />
    <circle
      class="chart-scatter__circle chart-scatter__circle--5"
      cx="17.5"
      cy="14.5"
      r=".5"
      fill="currentColor"
    />
    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  </svg>`,
  css: css`
    .chart-scatter {
      overflow: visible;
    }

    @keyframes chart-scatter-fade-in {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }

    .example-trigger:hover .chart-scatter__circle--1 {
      animation: chart-scatter-fade-in 1s ease-in-out;
    }

    .example-trigger:hover .chart-scatter__circle--2 {
      animation: chart-scatter-fade-in 1s ease-in-out 0.1s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .chart-scatter__circle--3 {
      animation: chart-scatter-fade-in 1s ease-in-out 0.2s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .chart-scatter__circle--4 {
      animation: chart-scatter-fade-in 1s ease-in-out 0.3s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .chart-scatter__circle--5 {
      animation: chart-scatter-fade-in 1s ease-in-out 0.4s;
      animation-fill-mode: both;
    }
  `,
};

export { chartScatter };
