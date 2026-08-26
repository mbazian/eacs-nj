import { defineCollection, z } from "astro:content";

const boardMinutes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    school_year: z.string(),
    url: z.string().optional(),
  }),
});

const publicNotices = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    url: z.string().optional(),
  }),
});

const bids = defineCollection({
  type: "content",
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
