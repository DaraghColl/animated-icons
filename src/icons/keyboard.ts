import { css, html } from './formatting/template-literal-formatting';
import type { AnimatedIcon } from '../types/icon';

const ID = 'keyboard';
const keyboard: AnimatedIcon = {
  id: ID,
  title: 'Keyboard',
  svg: html`<svg
    id="${ID}"
    class="keyboard"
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
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="M6 8h4" />
    <path d="M14 8h.01" />
    <path d="M18 8h.01" />
    <path d="M2 12h20" />
    <path class="keyboard__key keyboard__key--1" d="M6 12v4" />
    <path class="keyboard__key keyboard__key--2" d="M10 12v4" />
    <path class="keyboard__key keyboard__key--3" d="M14 12v4" />
    <path class="keyboard__key keyboard__key--4" d="M18 12v4" />
  </svg>`,
  css: css`
    .keyboard {
      overflow: visible;
    }

    @keyframes keyboard-key-fade-in {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }

    .example-trigger:hover .keyboard__key--1 {
      animation: keyboard-key-fade-in 1s ease-out;
    }

    .example-trigger:hover .keyboard__key--2 {
      animation: keyboard-key-fade-in 1s ease-out 0.1s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .keyboard__key--3 {
      animation: keyboard-key-fade-in 1s ease-out 0.2s;
      animation-fill-mode: both;
    }

    .example-trigger:hover .keyboard__key--4 {
      animation: keyboard-key-fade-in 1s ease-out 0.3s;
      animation-fill-mode: both;
    }
  `,
};

export { keyboard };
