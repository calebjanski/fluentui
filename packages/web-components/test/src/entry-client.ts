import '@microsoft/fast-test-harness/ssr/entry-client.js';

import { webLightTheme } from '@fluentui/tokens';
import { setTheme } from '../../src/theme/set-theme.js';

// Apply the default light theme so CSS custom properties resolve.
setTheme(webLightTheme);

// Eagerly import ALL define-async modules so that every component is
// registered and available for hydration. This mirrors how the CSR path
// uses index-rollup.js to register everything, ensuring that `waitFor`
// dependencies and dynamically-created elements always resolve.
const asyncModules: Record<string, unknown> = import.meta.glob('../../src/*/define-async.{ts,js}', {
  eager: true,
});
