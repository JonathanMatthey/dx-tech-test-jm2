import fs from 'fs'
import path from 'path'

export interface BrandConfig {
  title: string
  baseUrl: string
  accentColor: string
  heroColor1: string
  heroColor2: string
  heroColor3: string
  description: string
  theme: {
    primary: {
      50: string
      100: string
      200: string
      300: string
      400: string
      500: string
      600: string
      700: string
      800: string
      900: string
    }
  }
}

let currentBrand: BrandConfig | null

export function loadBrandConfig (brandName?: string): BrandConfig {
  if (currentBrand) {
    return currentBrand
  }

  const brand = brandName || process.env.BRAND || 'devdocs'
  const brandPath = path.join(
    process.cwd(),
    'brands',
    `${brand.toLowerCase()}.json`
  )

  try {
    const brandData = fs.readFileSync(brandPath, 'utf-8')
    currentBrand = JSON.parse(brandData) as BrandConfig
    return currentBrand
  } catch (error) {
    console.warn(
      `Could not load brand config for "${brand}", falling back to devdocs`
    )
    const fallbackPath = path.join(process.cwd(), 'brands', 'devdocs.json')
    const fallbackData = fs.readFileSync(fallbackPath, 'utf-8')
    currentBrand = JSON.parse(fallbackData) as BrandConfig
    return currentBrand
  }
}

export function getBrandColors () {
  const brand = loadBrandConfig()
  return {
    accent: brand.accentColor,
    hero1: brand.heroColor1,
    hero2: brand.heroColor2,
    hero3: brand.heroColor3,
    primary: brand.theme.primary
  }
}
