import adapterAuto from '@sveltejs/adapter-auto';
import adapterStatic from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const isGhPages = process.env.GITHUB_PAGES === 'true';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Use static adapter for GitHub Pages deployment, auto adapter otherwise
		adapter: isGhPages
			? adapterStatic({
					pages: 'build',
					assets: 'build',
					fallback: null,
					precompress: false,
					strict: false
				})
			: adapterAuto(),
		paths: {
			base: isGhPages ? '/cv' : ''
		}
	}
};

export default config;
