import fs from 'fs';
import path from 'path';
import type { Config } from 'tailwindcss';

interface BrandConfig {
    theme: {
        primary: string;
    };
    accentColor: string;
    heroColor1: string;
    heroColor2: string;
    heroColor3: string;
}

function loadBrandConfig(): BrandConfig {
    const brand = process.env.BRAND || 'devdocs';
    const brandPath = path.join(process.cwd(), 'brands', `${brand.toLowerCase()}.json`);

    try {
        const brandData = fs.readFileSync(brandPath, 'utf-8');
        return JSON.parse(brandData) as BrandConfig;
    } catch (error) {
        console.warn(`Could not load brand config for "${brand}", falling back to devdocs`);
        const fallbackPath = path.join(process.cwd(), 'brands', 'devdocs.json');
        const fallbackData = fs.readFileSync(fallbackPath, 'utf-8');
        return JSON.parse(fallbackData) as BrandConfig;
    }
}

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
                'hero-1': brandConfig.heroColor1,
                'hero-2': brandConfig.heroColor2,
                'hero-3': brandConfig.heroColor3,
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
};

export default config;