import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const apiSpecs = defineCollection({
  loader: glob({ base: "./src/content/api-specs", pattern: "**/*.json" }),
  schema: z.object({
    openapi: z.string(),
    info: z.object({
      title: z.string(),
      version: z.string(),
      description: z.string().optional(),
    }),
    paths: z.record(z.any()),
  }),
});

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(),
    author: z.string(),
  }),
});

const tutorials = defineCollection({
  loader: glob({ base: "./src/content/tutorials", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    author: z.string(),
  }),
});

export const collections = { 
  apiSpecs,
  blog, 
  tutorials 
};