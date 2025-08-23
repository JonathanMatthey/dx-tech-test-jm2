import fs from "fs";
import path from "path";
import type { BrandConfig, BrandColors } from "../types/brand";

let currentBrand: BrandConfig | null;

export function loadBrandConfig(brandName?: string): BrandConfig {
  if (currentBrand) {
    return currentBrand;
  }

  const brand = brandName || process.env.BRAND || "devdocs";
  const brandPath = path.join(
    process.cwd(),
    "brands",
    `${brand.toLowerCase()}.json`
  );

  try {
    const brandData = fs.readFileSync(brandPath, "utf-8");
    currentBrand = JSON.parse(brandData) as BrandConfig;
    return currentBrand;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `Could not load brand config for "${brand}", falling back to devdocs`
      );
    }
    try {
      const fallbackPath = path.join(process.cwd(), "brands", "devdocs.json");
      const fallbackData = fs.readFileSync(fallbackPath, "utf-8");
      currentBrand = JSON.parse(fallbackData) as BrandConfig;
      return currentBrand;
    } catch (fallbackError) {
      throw new Error(
        `Failed to load both "${brand}" and fallback "devdocs" brand configs`
      );
    }
  }
}

export function getBrandColors(): BrandColors {
  const brand = loadBrandConfig();
  return {
    accent: brand.accentColor,
    hero1: brand.heroColor1,
    hero2: brand.heroColor2,
    hero3: brand.heroColor3,
    primary: brand.theme.primary,
  };
}
