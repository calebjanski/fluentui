import defaultConfig from '@microsoft/fast-test-harness/vite.config.mjs';
import { defineConfig, mergeConfig } from 'vite';

export default mergeConfig(
  defaultConfig,
  defineConfig({
    publicDir: '../public',
  }),
);
