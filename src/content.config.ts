import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const boardMinutes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/board-minutes" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    school_year: z.string(),
    url: z.string().optional(),
  }),
});

const publicNotices = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/public-notices" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    url: z.string().optional(),
  }),
});

const bids = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/bids" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    url: z.string().optional(),
  }),
});

export const collections = {
  "board-minutes": boardMinutes,
  "public-notices": publicNotices,
  bids,
};
