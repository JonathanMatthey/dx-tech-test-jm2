import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const apiSpecs = defineCollection({
  // Load JSON files in the `src/content/api-specs/` directory.
  loader: glob({ base: "./src/content/api-specs", pattern: "**/*.json" }),
  // Type-check the API specification structure
  schema: z.object({
    openapi: z.string(),
    info: z.object({
      title: z.string(),
      version: z.string(),
      description: z.string().optional(),
      license: z
        .object({
          name: z.string(),
          url: z.string().optional(),
        })
        .optional(),
    }),
    servers: z
      .array(
        z.object({
          url: z.string(),
          description: z.string().optional(),
        })
      )
      .optional(),
    paths: z.record(z.any()),
    components: z
      .object({
        schemas: z.record(z.any()).optional(),
      })
      .optional(),
  }),
});

export const collections = { apiSpecs };
