// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import { defineConfig } from 'astro/config';
import { loadBrandConfig } from './src/utils/brand.js';

// Load brand config to get baseUrl
const brandConfig = loadBrandConfig();

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	base: brandConfig.baseUrl,
	build: {
		inlineStylesheets: 'auto',
		assets: 'assets',
	},
	vite: {
		build: {
			cssCodeSplit: true,
			target: 'es2020',
			minify: 'terser',
			rollupOptions: {
				output: {
					manualChunks: (id) => {
						// Split vendor dependencies
						if (id.includes('node_modules')) {
							return 'vendor';
						}
					}
				}
			},
			terserOptions: {
				compress: {
					drop_console: true,
					drop_debugger: true,
				},
			}
		}
	},
	integrations: [
		mdx(),
		sitemap(),
		tailwind({
			configFile: './tailwind-brand.config.ts'
		})
	],
});
