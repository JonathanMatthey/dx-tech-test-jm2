#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

interface BrandConfig {
    title: string;
    [key: string]: any;
}

// Get brand from command line argument
const brand = process.argv[2];

if (!brand) {
    // Get available brands from the brands directory
    const brandsDir = path.join(process.cwd(), 'brands');
    const availableBrands = fs.readdirSync(brandsDir)
        .filter(file => file.endsWith('.json') && file !== '.DS_Store')
        .map(file => path.basename(file, '.json'));
    
    console.error(`Please specify a brand from: ${availableBrands.join(', ')}`);
    console.error('Usage: npm run build:brand <brand>');
    console.error(`Example: npm run build:brand ${availableBrands[0]}`);
    process.exit(1);
}

// Check if brand config exists
const brandPath = path.join(process.cwd(), 'brands', `${brand.toLowerCase()}.json`);
if (!fs.existsSync(brandPath)) {
    console.error(`Brand config not found: ${brandPath}`);
    process.exit(1);
}

console.log(`🎨 Building ${brand} brand...`);

// Set environment variable and build
process.env.BRAND = brand.toLowerCase();

try {
    // Read brand config to get the title
    const brandConfig: BrandConfig = JSON.parse(fs.readFileSync(brandPath, 'utf-8'));
    const brandTitle = brandConfig.title.toLowerCase();

    // Clean previous build
    if (fs.existsSync('dist')) {
        execSync('rm -rf dist', { stdio: 'inherit' });
    }

    // Build the site
    execSync('astro build', {
        stdio: 'inherit',
        env: { ...process.env, BRAND: brand.toLowerCase() }
    });

    // Create brand-specific output directory
    const outputDir = path.join('dist-brands', brandTitle);
    
    // Ensure dist-brands directory structure exists
    if (!fs.existsSync('dist-brands')) {
        fs.mkdirSync('dist-brands', { recursive: true });
    }

    // Remove existing brand directory if it exists
    if (fs.existsSync(outputDir)) {
        execSync(`rm -rf "${outputDir}"`, { stdio: 'inherit' });
    }

    // Move build output to brand-specific directory
    execSync(`mv dist "${outputDir}"`, { stdio: 'inherit' });

    console.log(`✅ Successfully built ${brand} brand to ${outputDir}/`);

} catch (error) {
    console.error(`❌ Build failed for ${brand}:`, (error as Error).message);
    process.exit(1);
}