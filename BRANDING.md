# Multi-Brand System

Build different versions of the docs with different colors and branding.

## Brands

- **DevDocs** - Blue theme
- **SwiftDocs** - Red theme
- **LedgerDocs** - Green theme
- **HackathonDocs** - Purple theme

## Usage

```bash
# Development
npm run dev:brand devdocs
npm run dev:brand swiftdocs

# Build
npm run build:brand devdocs
npm run build:brand swiftdocs

# Build all
npm run build:all
```

## Adding a Brand

1. Create `brands/newbrand.json` with title, colors, and description
2. Use `npm run dev:brand newbrand` to test it
