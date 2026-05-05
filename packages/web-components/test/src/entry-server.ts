/**
 * SSR entry module for the Fluent UI web-components test harness.
 *
 * This module is loaded by the test harness server via
 * `vite.ssrLoadModule("/src/entry-server.js")` and must export a
 * `render` function. The server calls `render()` for each SSR fixture
 * request, injecting the returned HTML into the `ssr.html` template.
 */

import { createSSRRenderer } from '@microsoft/fast-test-harness/ssr/render.js';

export const { render } = createSSRRenderer({
  packageName: '@fluentui/web-components',
  tagPrefix: 'fluent',
  themeStylesheet: '/fluent-tokens.css',
});
