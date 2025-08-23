/// <reference types="astro/client" />

// Extend global JSX namespace for Astro
declare global {
  namespace JSX {
    type Element = astroHTML.JSX.Element;
    type IntrinsicElements = astroHTML.JSX.IntrinsicElements;
  }
}

