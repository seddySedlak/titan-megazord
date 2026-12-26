// content collections: members with their sections and items
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const item = z.object({
  type: z.string(),
  name: z.string(),
  price: z.number().int().nonnegative(),
  image: z.string(),
  short: z.string().optional(),
  link: z.url().optional(),
});

const members = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/members" }),
  schema: z.object({
    slug: z.string(),
    handle: z.string(),
    fullName: z.string(),
    order: z.number(),
    accent: z.string(),
    accentDark: z.string(),
    socials: z.array(z.object({ label: z.string(), url: z.url() })),
    sections: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        showTotal: z.boolean(),
        items: z.array(item),
      }),
    ),
  }),
});

export const collections = { members };
