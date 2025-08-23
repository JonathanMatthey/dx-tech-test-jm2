// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { loadBrandConfig } from "./utils/brand.js";

const brandConfig = loadBrandConfig();

export const SITE_TITLE = brandConfig.title;
export const SITE_DESCRIPTION = brandConfig.description;
