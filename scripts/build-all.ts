#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🎨 Building all brands...');

// Read all brand files from the brands directory
const brandsDir = path.join(process.cwd(), 'brands');
const brandFiles = fs.readdirSync(brandsDir)
    .filter(file => file.endsWith('.json') && file !== '.DS_Store')
    .map(file => path.basename(file, '.json'));

if (brandFiles.length === 0) {
    console.error('No brand configuration files found in brands/ directory');
    process.exit(1);
}

console.log(`Found ${brandFiles.length} brands: ${brandFiles.join(', ')}`);

// Build each brand
for (const brand of brandFiles) {
    console.log(`\n🔨 Building ${brand}...`);
    try {
        execSync(`npm run build:brand ${brand}`, { stdio: 'inherit' });
        console.log(`✅ Successfully built ${brand}`);
    } catch (error) {
        console.error(`❌ Failed to build ${brand}:`, (error as Error).message);
        process.exit(1);
    }
}

console.log('\n🎉 All brands built successfully!');