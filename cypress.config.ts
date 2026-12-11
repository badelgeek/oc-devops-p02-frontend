/// <reference types="node" />

import { defineConfig } from 'cypress';

const coveragePlugin = require('cypress-monocart-coverage');

export default defineConfig({
  defaultBrowser: 'chrome',
  experimentalInteractiveRunEvents: true,

  e2e: {
    baseUrl: 'http://localhost:4200',

    setupNodeEvents(on, config) {
      console.log('[Coverage] Custom configuration loaded');

      coveragePlugin(on, config, {
        name: 'E2E Code Coverage',

        entryFilter: (entry: { url: string; type?: string }) => {
          return (
            entry.type !== 'css' &&
            entry.url.startsWith('http://localhost:4200/') &&
            /\.js(\?.*)?$/.test(entry.url) &&
            !entry.url.includes('/__/') &&
            !entry.url.includes('/__cypress/')
          );
        },

        sourceFilter: {
          '**/*.spec.ts': false,
          '**/user-mock.service.ts': false,
          '**/app.config.ts': false,
          '**/app.routes.ts': false,
          '**/material.module.ts': false,
          '**/src/app/**/*.ts': true,
          '**': false,
        },

        outputDir: './test/reports/coverage-e2e',
        defaultSummarizer: 'pkg',

        reports: ['text', 'html'],
      });

      return config;
    },
  },
});
