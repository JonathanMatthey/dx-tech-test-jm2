#!/usr/bin/env node

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

// Get brand from command line argument
const brand = process.argv[2];

if (!brand) {
    // Get available brands from filesystem
    const brandsDir = path.join(process.cwd(), 'brands');
    const availableBrands = fs.readdirSync(brandsDir)
        .filter(file => file.endsWith('.json'))
        .map(file => path.basename(file, '.json'));
    
    console.error(`Please specify a brand: ${availableBrands.join(', ')}`);
    console.error('Usage: npm run dev:brand <brand>');
    console.error('Example: npm run dev:brand devdocs');
    process.exit(1);
}

// Check if brand config exists (this replaces the hardcoded validation)
const brandPath = path.join(process.cwd(), 'brands', `${brand.toLowerCase()}.json`);
if (!fs.existsSync(brandPath)) {
    // Get available brands from filesystem for error message
    const brandsDir = path.join(process.cwd(), 'brands');
    const availableBrands = fs.readdirSync(brandsDir)
        .filter(file => file.endsWith('.json'))
        .map(file => path.basename(file, '.json'));
        
    console.error(`Invalid brand: ${brand}`);
    console.error(`Valid brands are: ${availableBrands.join(', ')}`);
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