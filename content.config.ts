import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    news: defineCollection({
      type: 'page', source: 'news/**/*.md',
      schema: z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) })
    })
  }
})
