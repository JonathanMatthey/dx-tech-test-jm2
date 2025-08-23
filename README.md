# Multi-Brand Documentation System

Astro-based docs site with dynamic brand theming. Each brand has its own colors, title, and deployment.

## Setup
```bash
npm install
```

## Development
```bash
npm run dev:brand reactdocs
npm run dev:brand swiftdocs  # or devdocs, ledgerdocs, hackathondocs
```

## Build
```bash
npm run build:brand reactdocs  # single brand
npm run build:all              # all brands
```

Builds to `dist-brands/<brand>/` ready for deployment.

## Brand System
Edit `brands/*.json` to add/modify brands. Colors auto-generate Tailwind themes.