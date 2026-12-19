import { mdsvex } from 'mdsvex';
import mdsvexConfig from './mdsvex.config.js';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		sveltekit({
			extensions: ['.svelte', ...mdsvexConfig.extensions],
			preprocess: [vitePreprocess(), mdsvex(mdsvexConfig)],
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: null,
				precompress: false,
				strict: true
			}),
			prerender: {
				entries: ['*', '/thoughts/example']
			}
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
		globals: true,
		environment: 'jsdom'
	},
	server: {
		fs: {
			allow: [
				'./',
				'./favicon'
				// './thumbs'
			]
		}
	}
};

export default config;
