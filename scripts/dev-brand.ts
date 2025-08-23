#!/usr/bin/env node

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

// Get brand from command line argument
const brand = process.argv[2];

if (!brand) {
    console.error('Please specify a brand: devdocs, swiftdocs, ledgerdocs, or hackathondocs');
    console.error('Usage: npm run dev:brand <brand>');
    console.error('Example: npm run dev:brand devdocs');
    process.exit(1);
}

const validBrands = ['devdocs', 'swiftdocs', 'ledgerdocs', 'hackathondocs'] as const;
type Brand = typeof validBrands[number];

if (!validBrands.includes(brand.toLowerCase() as Brand)) {
    console.error(`Invalid brand: ${brand}`);
    console.error(`Valid brands are: ${validBrands.join(', ')}`);
    process.exit(1);
}

// Check if brand config exists
const brandPath = path.join(process.cwd(), 'brands', `${brand.toLowerCase()}.json`);
if (!fs.existsSync(brandPath)) {
    console.error(`Brand config not found: ${brandPath}`);
    process.exit(1);
}

console.log(`🎨 Starting development server for ${brand} brand...`);

// Start dev server with brand environment variable
const devProcess = spawn('astro', ['dev'], {
    stdio: 'inherit',
    env: { ...process.env, BRAND: brand.toLowerCase() }
});

devProcess.on('close', (code) => {
    process.exit(code || 0);
});

devProcess.on('error', (error) => {
    console.error(`Failed to start dev server: ${error.message}`);
    process.exit(1);
});