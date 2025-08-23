import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().optional(),
      heroImage: image().optional(),
    }),
});

const tutorials = defineCollection({
  // Load Markdown and MDX files in the `src/content/tutorials/` directory.
  loader: glob({ base: "./src/content/tutorials", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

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

export const collections = { blog, tutorials, apiSpecs };
