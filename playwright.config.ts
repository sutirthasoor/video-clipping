import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests/browser',
	use: { baseURL: process.env.CLIPIT_BASE_URL ?? 'http://localhost:5173/' }
});
