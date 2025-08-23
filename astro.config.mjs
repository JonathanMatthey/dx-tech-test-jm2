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
	integrations: [
		mdx(),
		sitemap(),
		tailwind({
			configFile: './tailwind-brand.config.ts'
		})
	],
});
