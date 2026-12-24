import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Zod schemas mirroring keystatic.config.ts.
 *
 * Keystatic's `blocks` field serializes each item as
 * `{ discriminant: <block name>, value: <block fields> }`.
 */

const iconSchema = z.enum(['bolt', 'shield', 'star', 'sparkles', 'heart', 'check']);

// Optional anchor id for every block. A leading "#" is accepted in the CMS
// and stripped so `id="contacts"` can be linked as href="#contacts".
const blockId = z
  .string()
  .optional()
  .transform((value) => (value ?? '').trim().replace(/^#/, ''))
  .pipe(z.string().regex(/^[A-Za-z][A-Za-z0-9_-]*$|^$/, 'Use letters, numbers, - and _ only'));
const blockBase = { id: blockId };

const heroSchema = z.object({
  ...blockBase,
  headline: z.string(),
  subheadline: z.string().default(''),
  ctaText: z.string().default(''),
  ctaUrl: z.string().default(''),
  secondaryText: z.string().default(''),
  secondaryUrl: z.string().default(''),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
});

const imageHeroButtonSchema = z.object({
  label: z.string(),
  url: z.string(),
});

const floatPositionSchema = z.enum(['top', 'bottom', 'center', 'left', 'right']);

const imageHeroSchema = z.object({
  ...blockBase,
  image: z.string(),
  mobileImage: z.string().default(''),
  imageAlt: z.string().default(''),
  floatingGroups: z
    .array(
      z.object({
        label: z.string().default(''),
        position: floatPositionSchema.default('bottom'),
        offsetX: z.string().default(''),
        offsetY: z.string().default(''),
        buttons: z.array(imageHeroButtonSchema).default([]),
      })
    )
    .default([]),
  floatingButtons: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
        position: floatPositionSchema.default('bottom'),
        offsetX: z.string().default(''),
        offsetY: z.string().default(''),
      })
    )
    .default([]),
});

const splitHeroSchema = z.object({
  ...blockBase,
  eyebrow: z.string().default(''),
  headline: z.string(),
  body: z.string().default(''),
  ctaText: z.string().default(''),
  ctaUrl: z.string().default(''),
  secondaryText: z.string().default(''),
  secondaryUrl: z.string().default(''),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  imagePosition: z.enum(['left', 'right']).default('right'),
});

const valueStripSchema = z.object({
  ...blockBase,
  title: z.string().default(''),
  items: z
    .array(
      z.object({
        title: z.string(),
        body: z.string().default(''),
      })
    )
    .default([]),
});

const featuresSchema = z.object({
  ...blockBase,
  title: z.string(),
  items: z
    .array(
      z.object({
        icon: iconSchema.default('star'),
        title: z.string(),
        body: z.string(),
      })
    )
    .default([]),
});

const calloutSchema = z.object({
  ...blockBase,
  tone: z.enum(['neutral', 'highlight', 'notice']).default('neutral'),
  message: z.string(),
  actionLabel: z.string().default(''),
  actionUrl: z.string().default(''),
});

const richTextSchema = z.object({
  ...blockBase,
  // Markdown content: images use ![alt](/path-in-public/image.webp).
  content: z.string(),
});

// Lists every entry in src/content/blog; the cards link to /blog/<slug>.
const blogListSchema = z.object({
  ...blockBase,
});

const mediaTextSchema = z.object({
  ...blockBase,
  label: z.string().default(''),
  title: z.string(),
  body: z.string().default(''),
  links: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
      })
    )
    .default([]),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  imagePosition: z.enum(['left', 'right']).default('right'),
  ctaText: z.string().default(''),
  ctaUrl: z.string().default(''),
});

const cardGridSchema = z.object({
  ...blockBase,
  label: z.string().default(''),
  title: z.string().default(''),
  intro: z.string().default(''),
  columns: z.enum(['2', '3']).default('3'),
  items: z
    .array(
      z.object({
        image: z.string().default(''),
        imageAlt: z.string().default(''),
        title: z.string(),
        body: z.string().default(''),
        linkLabel: z.string().default(''),
        linkUrl: z.string().default(''),
      })
    )
    .default([]),
});

const logoStripSchema = z.object({
  ...blockBase,
  title: z.string().default(''),
  items: z
    .array(
      z.object({
        image: z.string(),
        alt: z.string().default(''),
        url: z.string().default(''),
      })
    )
    .default([]),
});

const servicesSchema = z.object({
  ...blockBase,
  title: z.string(),
  intro: z.string().default(''),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  items: z
    .array(
      z.object({
        name: z.string(),
        description: z.string().default(''),
        duration: z.string().default(''),
        price: z.string().default(''),
      })
    )
    .default([]),
  note: z.string().default(''),
  ctaText: z.string().default(''),
  ctaUrl: z.string().default(''),
});

const stepsSchema = z.object({
  ...blockBase,
  title: z.string(),
  intro: z.string().default(''),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  items: z
    .array(
      z.object({
        title: z.string(),
        body: z.string().default(''),
        image: z.string().default(''),
        imageAlt: z.string().default(''),
      })
    )
    .default([]),
});

const statsSchema = z.object({
  ...blockBase,
  title: z.string().default(''),
  items: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
        detail: z.string().default(''),
      })
    )
    .default([]),
});

const testimonialsSchema = z.object({
  ...blockBase,
  title: z.string(),
  summary: z.string().default(''),
  summaryUrl: z.string().default(''),
  summaryLabel: z.string().default(''),
  items: z
    .array(
      z.object({
        quote: z.string(),
        author: z.string(),
        detail: z.string().default(''),
        rating: z.string().default(''),
      })
    )
    .default([]),
});

// Questions and answers are stored as markdown strings; Faq.astro renders them.
const faqSchema = z.object({
  ...blockBase,
  title: z.string(),
  intro: z.string().default(''),
  items: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
});

const hoursSchema = z.object({
  ...blockBase,
  title: z.string(),
  locations: z
    .array(
      z.object({
        label: z.string().default(''),
        address: z.string(),
        bookLabel: z.string().default(''),
        bookUrl: z.string().default(''),
        mapLabel: z.string().default(''),
        mapUrl: z.string().default(''),
      })
    )
    .default([]),
  phone: z.string().default(''),
  email: z.string().default(''),
  hours: z
    .array(
      z.object({
        day: z.string(),
        time: z.string(),
      })
    )
    .default([]),
  note: z.string().default(''),
});

const statementSchema = z.object({
  ...blockBase,
  label: z.string().default(''),
  text: z.string(),
  emphasis: z.string().default(''),
});

const photoPairSchema = z.object({
  ...blockBase,
  title: z.string(),
  intro: z.string().default(''),
  items: z
    .array(
      z.object({
        image: z.string(),
        alt: z.string().default(''),
      })
    )
    .default([]),
});

const blockSchema = z.discriminatedUnion('discriminant', [
  z.object({ discriminant: z.literal('hero'), value: heroSchema }),
  z.object({ discriminant: z.literal('splitHero'), value: splitHeroSchema }),
  z.object({ discriminant: z.literal('valueStrip'), value: valueStripSchema }),
  z.object({ discriminant: z.literal('features'), value: featuresSchema }),
  z.object({ discriminant: z.literal('callout'), value: calloutSchema }),
  z.object({ discriminant: z.literal('richText'), value: richTextSchema }),
  z.object({ discriminant: z.literal('blogList'), value: blogListSchema }),
  z.object({ discriminant: z.literal('mediaText'), value: mediaTextSchema }),
  z.object({ discriminant: z.literal('cardGrid'), value: cardGridSchema }),
  z.object({ discriminant: z.literal('logoStrip'), value: logoStripSchema }),
  z.object({ discriminant: z.literal('services'), value: servicesSchema }),
  z.object({ discriminant: z.literal('steps'), value: stepsSchema }),
  z.object({ discriminant: z.literal('stats'), value: statsSchema }),
  z.object({ discriminant: z.literal('testimonials'), value: testimonialsSchema }),
  z.object({ discriminant: z.literal('faq'), value: faqSchema }),
  z.object({ discriminant: z.literal('hours'), value: hoursSchema }),
  z.object({ discriminant: z.literal('statement'), value: statementSchema }),
  z.object({ discriminant: z.literal('photoPair'), value: photoPairSchema }),
  z.object({ discriminant: z.literal('imageHero'), value: imageHeroSchema }),
]);

const pages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    blocks: z.array(blockSchema).default([]),
    closing: z
      .object({
        title: z.string().default(''),
        line: z.string().default(''),
      })
      .optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    image: z.string().default(''),
    imageAlt: z.string().default(''),
    content: z.string(),
  }),
});

export const collections = { pages, blog };
