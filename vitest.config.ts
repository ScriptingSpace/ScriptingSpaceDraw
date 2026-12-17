import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Matches the vitest setup used by every sibling distribution package
// (template, comfy-dashboard, maths, english, ScriptingSpaceScribble):
// happy-dom + globals + src glob.

// Same define as vite.config.ts: vitest.config.ts takes precedence over
// vite.config.ts, so without this the __APP_VERSION__ constant (title
// version display) would be undefined inside tests.
const pkg = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf-8'),
) as { version: string };

export default defineConfig({
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
    },
    test: {
        setupFiles: [fileURLToPath(new URL('../../vitest.setup.ts', import.meta.url))],
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.{test,spec}.{ts,tsx}'],
        passWithNoTests: true,
    },
});
