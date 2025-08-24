import type { Config } from 'tailwindcss';
import { loadBrandConfig } from './src/utils/brand';

const brandConfig = loadBrandConfig();

const config: Config = {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                sans: [
                    'Inter var',
                    'Inter',
                    '-apple-system',
                    'BlinkMacSystemFont',
                    'Segoe UI',
                    'Roboto',
                    'Helvetica Neue',
                    'Arial',
                    'Noto Sans',
                    'sans-serif',
                ],
            },
            colors: {
                primary: brandConfig.theme.primary,
                accent: brandConfig.accentColor,
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
};

export default config;