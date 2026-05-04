/// <reference types="vite/client" />

if (!CSS.supports('anchor-name: --foo')) {
  import('@oddbird/css-anchor-positioning/fn').then(({ default: applyPolyfill }) => {
    Object.defineProperty(window, 'CSS_ANCHOR_POLYFILL', {
      value: applyPolyfill,
    });
  });
}

import.meta.glob('../../src/*/define.{ts,js}', { eager: true });

import { setTheme } from '../../src/theme/set-theme.js';
Object.defineProperty(window, 'setTheme', {
  value: setTheme,
});
