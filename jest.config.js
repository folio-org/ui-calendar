import path from 'node:path';
import { createRequire } from 'node:module';
import jcs from '@folio/jest-config-stripes';
const { config, axe } = jcs;

const require = createRequire(import.meta.url);

export default {
  ...config,

  setupFiles: [
    ...config.setupFiles,
    path.join(import.meta.dirname, './src/test/setupTests.ts'),
  ],
  setupFilesAfterEnv: [
    ...config.setupFilesAfterEnv,
    path.join(import.meta.dirname, './src/test/jest.setup.ts'),
  ],

  moduleNameMapper: {
    ...config.moduleNameMapper,

    // Force module uuid to resolve with the CJS entry point, because Jest does not support package.json.exports. See https://github.com/uuidjs/uuid/issues/451
    uuid: require.resolve('uuid'),
  },

  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.test.{ts,tsx}',
    '!src/test/**',
    '!**/node_modules/**',
  ],

  slowTestThreshold: 10,
};
