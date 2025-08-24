export interface BrandConfig {
  title: string;
  baseUrl: string;
  accentColor: string;
  description: string;
  githubUrl?: string;
  theme: {
    primary: {
      50: string;
      100: string;
      200: string;
      300: string;
      400: string;
      500: string;
      600: string;
      700: string;
      800: string;
      900: string;
    };
  };
}

export interface BrandColors {
  accent: string;
  primary: BrandConfig["theme"]["primary"];
}
