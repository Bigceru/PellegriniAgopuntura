import { config, fields, collection } from '@keystatic/core';

const isProduction = process.env.NODE_ENV === 'production';

// Repository that Keystatic commits to in production. `PUBLIC_` is required:
// this config is bundled into the browser admin UI, where `process` does not
// exist. Set PUBLIC_KEYSTATIC_GITHUB_REPO="owner/repo" at build time.
const repoString = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO || 'your-user/your-repo';
const [owner, name] = repoString.split('/');

const idField = () =>
  fields.text({
    label: 'Anchor ID',
    description: 'Optional id for direct links, without #: contacts links as #contacts. Leave empty to keep the default.',
  });

const floatPositionOptions = [
  { label: 'Top (row)', value: 'top' },
  { label: 'Bottom (row)', value: 'bottom' },
  { label: 'Center (row)', value: 'center' },
  { label: 'Left (column)', value: 'left' },
  { label: 'Right (column)', value: 'right' },
];

const floatOffsetFields = () => ({
  offsetX: fields.text({
    label: 'Horizontal offset (X)',
    description:
      'CSS length: 24px, 2rem, 10%, calc(50% + 8px). Shifts from the centre for top/bottom/center, or is the distance from the edge for left/right.',
  }),
  offsetY: fields.text({
    label: 'Vertical offset (Y)',
    description:
      'CSS length: 24px, 2rem, 10%, calc(50% + 8px). Distance from the edge for top/bottom, or shifts from the centre for center/left/right.',
  }),
});

const floatingButtonFields = () => ({
  label: fields.text({
    label: 'Button label',
    validation: { isRequired: true },
  }),
  url: fields.text({
    label: 'Link',
    description: 'Section anchor (#cura), page path (/contact), or full URL.',
    validation: { isRequired: true },
  }),
});

export default config({
  storage: isProduction
    ? {
        kind: 'github',
        repo: { owner, name },
      }
    : {
        kind: 'local',
      },
  collections: {
    pages: collection({
      label: 'Pages',
      slugField: 'title',
      path: 'src/content/pages/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({
          name: {
            label: 'Page title',
            description: 'Also used to generate the page URL.',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'SEO description',
          description: 'Shown in search results and social previews.',
          multiline: true,
          validation: { length: { max: 160 } },
        }),
        blocks: fields.blocks(
          {
            hero: {
              label: 'Hero',
              schema: fields.object({
                id: idField(),
                headline: fields.text({
                  label: 'Headline',
                  validation: { isRequired: true },
                }),
                subheadline: fields.text({
                  label: 'Subheadline',
                  multiline: true,
                }),
                ctaText: fields.text({
                  label: 'Button label',
                  description: 'Leave empty to hide the button.',
                }),
                ctaUrl: fields.text({
                  label: 'Button URL',
                  description: 'Example: /contact or https://example.com',
                }),
                secondaryText: fields.text({
                  label: 'Second button label',
                  description: 'A quieter action beside the main one. Leave empty to hide.',
                }),
                secondaryUrl: fields.text({
                  label: 'Second button URL',
                  description: 'Example: #trattamenti',
                }),
                image: fields.text({
                  label: 'Hero photograph',
                  description:
                    'Path in /public, for example /taste/photo.webp. Leave empty for a text-only hero.',
                }),
                imageAlt: fields.text({
                  label: 'Photograph description',
                  description: 'What the photograph shows, read by screen readers.',
                }),
              }),
            },
            imageHero: {
              label: 'Image hero',
              schema: fields.object({
                id: idField(),
                image: fields.text({
                  label: 'Image',
                  description: 'Path in /public, for example /taste/photo.webp.',
                  validation: { isRequired: true },
                }),
                mobileImage: fields.text({
                  label: 'Mobile image',
                  description:
                    'Optional path in /public shown on phones (max 639px), for example /taste/photo_mobile.jpeg.',
                }),
                imageAlt: fields.text({
                  label: 'Image description',
                  description: 'What the image shows, read by screen readers.',
                }),
                floatingGroups: fields.array(
                  fields.object({
                    label: fields.text({
                      label: 'Accessible label',
                      description: 'Optional name for the group, read by screen readers.',
                    }),
                    position: fields.select({
                      label: 'Position',
                      description:
                        'Top, bottom and center lay the buttons out in a row; left and right in a column.',
                      options: floatPositionOptions,
                      defaultValue: 'bottom',
                    }),
                    ...floatOffsetFields(),
                    buttons: fields.array(
                      fields.object(floatingButtonFields()),
                      {
                        label: 'Buttons',
                        validation: { length: { min: 1, max: 8 } },
                        itemLabel: (props) => props.fields.label.value || 'Button',
                      }
                    ),
                  }),
                  {
                    label: 'Floating button groups',
                    description: 'Multiple positioned lists can be added.',
                    validation: { length: { max: 6 } },
                    itemLabel: (props) =>
                      props.fields.label.value || props.fields.position.value || 'Group',
                  }
                ),
                floatingButtons: fields.array(
                  fields.object({
                    ...floatingButtonFields(),
                    position: fields.select({
                      label: 'Position',
                      options: floatPositionOptions,
                      defaultValue: 'bottom',
                    }),
                    ...floatOffsetFields(),
                  }),
                  {
                    label: 'Individual floating buttons',
                    description: 'Each button with its own position and offsets.',
                    validation: { length: { max: 12 } },
                    itemLabel: (props) => props.fields.label.value || 'Button',
                  }
                ),
              }),
            },
            splitHero: {
              label: 'Split hero',
              schema: fields.object({
                id: idField(),
                eyebrow: fields.text({
                  label: 'Eyebrow',
                  description: 'Optional short line above the headline.',
                }),
                headline: fields.text({
                  label: 'Headline',
                  validation: { isRequired: true },
                }),
                body: fields.text({
                  label: 'Body',
                  description:
                    'Markdown is supported: paragraphs, **bold**, and [links](https://example.com).',
                  multiline: true,
                }),
                ctaText: fields.text({
                  label: 'Button label',
                  description: 'Leave empty to hide the button.',
                }),
                ctaUrl: fields.text({
                  label: 'Button URL',
                  description: 'Example: /contact or https://example.com',
                }),
                secondaryText: fields.text({
                  label: 'Second button label',
                  description: 'A quieter action beside the main one. Leave empty to hide.',
                }),
                secondaryUrl: fields.text({
                  label: 'Second button URL',
                  description: 'Example: #trattamenti',
                }),
                image: fields.text({
                  label: 'Hero photograph',
                  description: 'Path in /public, for example /taste/photo.webp.',
                  validation: { isRequired: true },
                }),
                imageAlt: fields.text({
                  label: 'Photograph description',
                  description: 'What the photograph shows, read by screen readers.',
                }),
                imagePosition: fields.select({
                  label: 'Image position',
                  options: [
                    { label: 'Right', value: 'right' },
                    { label: 'Left', value: 'left' },
                  ],
                  defaultValue: 'right',
                }),
              }),
            },
            valueStrip: {
              label: 'Value strip',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Accessible label',
                  description: 'Optional label for screen readers.',
                }),
                items: fields.array(
                  fields.object({
                    title: fields.text({
                      label: 'Point',
                      validation: { isRequired: true },
                    }),
                    body: fields.text({
                      label: 'Detail',
                      multiline: true,
                    }),
                  }),
                  {
                    label: 'Points',
                    validation: { length: { min: 1, max: 6 } },
                    itemLabel: (props) => props.fields.title.value || 'Point',
                  }
                ),
              }),
            },
            features: {
              label: 'Features grid',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                items: fields.array(
                  fields.object({
                    icon: fields.select({
                      label: 'Icon',
                      options: [
                        { label: 'Bolt', value: 'bolt' },
                        { label: 'Shield', value: 'shield' },
                        { label: 'Star', value: 'star' },
                        { label: 'Sparkles', value: 'sparkles' },
                        { label: 'Heart', value: 'heart' },
                        { label: 'Check', value: 'check' },
                      ],
                      defaultValue: 'star',
                    }),
                    title: fields.text({
                      label: 'Card title',
                      validation: { isRequired: true },
                    }),
                    body: fields.text({
                      label: 'Card body',
                      multiline: true,
                      validation: { isRequired: true },
                    }),
                  }),
                  {
                    label: 'Feature cards',
                    validation: { length: { min: 1, max: 12 } },
                    itemLabel: (props) => props.fields.title.value || 'Feature card',
                  }
                ),
              }),
            },
            callout: {
              label: 'Callout / CTA banner',
              schema: fields.object({
                id: idField(),
                tone: fields.select({
                  label: 'Style tone',
                  options: [
                    { label: 'Neutral', value: 'neutral' },
                    { label: 'Highlight', value: 'highlight' },
                    { label: 'Notice', value: 'notice' },
                  ],
                  defaultValue: 'neutral',
                }),
                message: fields.text({
                  label: 'Message',
                  description: 'Markdown is supported: **bold**, - lists, [links](https://example.com).',
                  multiline: true,
                  validation: { isRequired: true },
                }),
                actionLabel: fields.text({
                  label: 'Action label',
                  description: 'Leave empty to hide the action link.',
                }),
                actionUrl: fields.text({
                  label: 'Action URL',
                }),
              }),
            },
            richText: {
              label: 'Rich content / text',
              schema: fields.object({
                id: idField(),
                content: fields.text({
                  label: 'Content',
                  description:
                    'Markdown is supported: ## headings, - lists, **bold**, [links](https://example.com), and images ![alt](/assets/photo.webp). Put image files in /public.',
                  multiline: true,
                  validation: { isRequired: true },
                }),
              }),
            },
            blogList: {
              label: 'Blog list',
              schema: fields.object({
                id: idField(),
              }),
            },
            mediaText: {
              label: 'Media + text',
              schema: fields.object({
                id: idField(),
                label: fields.text({
                  label: 'Eyebrow',
                  description: 'Optional line above the heading.',
                }),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                body: fields.text({
                  label: 'Body',
                  description:
                    'Markdown is supported: paragraphs, - lists, **bold**, and [links](https://example.com).',
                  multiline: true,
                }),
                links: fields.array(
                  fields.object({
                    label: fields.text({
                      label: 'Link label',
                      validation: { isRequired: true },
                    }),
                    url: fields.text({
                      label: 'URL',
                      validation: { isRequired: true },
                    }),
                  }),
                  {
                    label: 'Benefit links',
                    validation: { length: { max: 12 } },
                    itemLabel: (props) => props.fields.label.value || 'Link',
                  }
                ),
                image: fields.text({
                  label: 'Photograph',
                  description: 'Path in /public, for example /taste/photo.webp.',
                }),
                imageAlt: fields.text({
                  label: 'Photograph description',
                  description: 'What the photograph shows, read by screen readers.',
                }),
                imagePosition: fields.select({
                  label: 'Image position',
                  options: [
                    { label: 'Right', value: 'right' },
                    { label: 'Left', value: 'left' },
                  ],
                  defaultValue: 'right',
                }),
                ctaText: fields.text({
                  label: 'Button label',
                  description: 'Leave empty to hide the button.',
                }),
                ctaUrl: fields.text({
                  label: 'Button URL',
                }),
              }),
            },
            cardGrid: {
              label: 'Card grid',
              schema: fields.object({
                id: idField(),
                label: fields.text({
                  label: 'Eyebrow',
                  description: 'Optional line above the heading.',
                }),
                title: fields.text({
                  label: 'Section title',
                }),
                intro: fields.text({
                  label: 'Intro',
                  multiline: true,
                }),
                columns: fields.select({
                  label: 'Columns',
                  options: [
                    { label: '2 columns', value: '2' },
                    { label: '3 columns', value: '3' },
                  ],
                  defaultValue: '3',
                }),
                items: fields.array(
                  fields.object({
                    image: fields.text({
                      label: 'Card image',
                      description: 'Path in /public, for example /taste/photo.webp.',
                    }),
                    imageAlt: fields.text({
                      label: 'Image description',
                      description: 'What the image shows, read by screen readers.',
                    }),
                    title: fields.text({
                      label: 'Card title',
                      validation: { isRequired: true },
                    }),
                    body: fields.text({
                      label: 'Card body',
                      multiline: true,
                    }),
                    linkLabel: fields.text({
                      label: 'Link label',
                    }),
                    linkUrl: fields.text({
                      label: 'Link URL',
                    }),
                  }),
                  {
                    label: 'Cards',
                    validation: { length: { min: 1, max: 9 } },
                    itemLabel: (props) => props.fields.title.value || 'Card',
                  }
                ),
              }),
            },
            logoStrip: {
              label: 'Logo strip',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Accessible label',
                  description: 'Optional label for screen readers.',
                }),
                items: fields.array(
                  fields.object({
                    image: fields.text({
                      label: 'Logo image',
                      description: 'Path in /public, for example /taste/logo.svg.',
                      validation: { isRequired: true },
                    }),
                    alt: fields.text({
                      label: 'Logo description',
                      description: 'What the logo says, read by screen readers.',
                    }),
                    url: fields.text({
                      label: 'Link URL',
                      description: 'Optional link around the logo.',
                    }),
                  }),
                  {
                    label: 'Logos',
                    validation: { length: { min: 1, max: 8 } },
                    itemLabel: (props) => props.fields.alt.value || 'Logo',
                  }
                ),
              }),
            },
            services: {
              label: 'Treatments & pricing',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                intro: fields.text({
                  label: 'Intro',
                  description: 'Optional line shown under the section title.',
                  multiline: true,
                }),
                image: fields.text({
                  label: 'Section photograph',
                  description: 'Path in /public, for example /taste/photo.webp. Leave empty for a list alone.',
                }),
                imageAlt: fields.text({
                  label: 'Photograph description',
                  description: 'What the photograph shows, read by screen readers.',
                }),
                items: fields.array(
                  fields.object({
                    name: fields.text({
                      label: 'Treatment name',
                      validation: { isRequired: true },
                    }),
                    description: fields.text({
                      label: 'Description',
                      multiline: true,
                    }),
                    duration: fields.text({
                      label: 'Duration',
                      description: 'Free text, for example "60 min" or "4 × 45 min".',
                    }),
                    price: fields.text({
                      label: 'Price',
                      description: 'Free text, for example "£65". Leave empty to hide.',
                    }),
                  }),
                  {
                    label: 'Treatments',
                    validation: { length: { min: 1, max: 12 } },
                    itemLabel: (props) => props.fields.name.value || 'Treatment',
                  }
                ),
                note: fields.text({
                  label: 'Footnote',
                  description: 'Optional small print below the list.',
                  multiline: true,
                }),
                ctaText: fields.text({
                  label: 'Action label',
                  description: 'Optional button under the list, for example "Prenota una prima visita".',
                }),
                ctaUrl: fields.text({
                  label: 'Action URL',
                  description: 'Where the action button goes.',
                }),
              }),
            },
            steps: {
              label: 'Steps / what to expect',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                intro: fields.text({
                  label: 'Intro',
                  description: 'Optional line shown under the section title.',
                  multiline: true,
                }),
                image: fields.text({
                  label: 'Wide photograph',
                  description: 'Path in /public, for example /taste/photo.webp. Shown under the steps.',
                }),
                imageAlt: fields.text({
                  label: 'Photograph description',
                  description: 'What the photograph shows, read by screen readers.',
                }),
                items: fields.array(
                  fields.object({
                    title: fields.text({
                      label: 'Step title',
                      validation: { isRequired: true },
                    }),
                    body: fields.text({
                      label: 'Step body',
                      multiline: true,
                    }),
                    image: fields.text({
                      label: 'Step photograph',
                      description: 'Optional path in /public, for example /taste/photo.webp.',
                    }),
                    imageAlt: fields.text({
                      label: 'Photograph description',
                      description: 'What the photograph shows, read by screen readers.',
                    }),
                  }),
                  {
                    label: 'Steps',
                    validation: { length: { min: 1, max: 8 } },
                    itemLabel: (props) => props.fields.title.value || 'Step',
                  }
                ),
              }),
            },
            stats: {
              label: 'Stats band',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  description: 'Optional — useful for screen readers when the band has no visible heading.',
                }),
                items: fields.array(
                  fields.object({
                    value: fields.text({
                      label: 'Value',
                      description: 'Big text, for example "75 min" or "1:1".',
                      validation: { isRequired: true },
                    }),
                    label: fields.text({
                      label: 'Label',
                      validation: { isRequired: true },
                    }),
                    detail: fields.text({
                      label: 'Detail',
                      description: 'Optional supporting line.',
                      multiline: true,
                    }),
                  }),
                  {
                    label: 'Stats',
                    validation: { length: { min: 2, max: 6 } },
                    itemLabel: (props) => props.fields.label.value || 'Stat',
                  }
                ),
              }),
            },
            testimonials: {
              label: 'Testimonials',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                summary: fields.text({
                  label: 'Review summary',
                  description: 'Optional line under the title, for example "100+ five-star reviews".',
                }),
                summaryUrl: fields.text({
                  label: 'Review summary URL',
                  description: 'Optional link on the review summary.',
                }),
                summaryLabel: fields.text({
                  label: 'Summary link label',
                  description: 'Screen-reader text for the summary link.',
                }),
                items: fields.array(
                  fields.object({
                    quote: fields.text({
                      label: 'Quote',
                      multiline: true,
                      validation: { isRequired: true },
                    }),
                    author: fields.text({
                      label: 'Author',
                      description: 'Initials or a name, as agreed with the client.',
                      validation: { isRequired: true },
                    }),
                    detail: fields.text({
                      label: 'Detail',
                      description: 'Optional context, for example "Acupuncture client, 2024".',
                    }),
                    rating: fields.text({
                      label: 'Rating',
                      description: 'Optional stars, for example "★★★★★".',
                    }),
                  }),
                  {
                    label: 'Testimonials',
                    validation: { length: { min: 1, max: 9 } },
                    itemLabel: (props) => props.fields.author.value || 'Testimonial',
                  }
                ),
              }),
            },
            faq: {
              label: 'FAQ',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                intro: fields.text({
                  label: 'Intro',
                  description: 'Optional line shown beside the questions.',
                  multiline: true,
                }),
                items: fields.array(
                  fields.object({
                    question: fields.text({
                      label: 'Question',
                      description:
                        'Markdown is supported: **bold**, *italic* and [links](https://example.com).',
                      validation: { isRequired: true },
                    }),
                    answer: fields.text({
                      label: 'Answer',
                      description:
                        'Markdown is supported: paragraphs, - lists, **bold**, and [links](https://example.com). Write as much as the answer needs.',
                      multiline: true,
                      validation: { isRequired: true },
                    }),
                  }),
                  {
                    label: 'Questions',
                    validation: { length: { min: 1, max: 20 } },
                    itemLabel: (props) => props.fields.question.value || 'Question',
                  }
                ),
              }),
            },
            hours: {
              label: 'Opening hours & contact',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                locations: fields.array(
                  fields.object({
                    label: fields.text({
                      label: 'Location name',
                      description: 'For example the practice or poliambulatorio.',
                    }),
                    address: fields.text({
                      label: 'Address',
                      description: 'One line per row.',
                      multiline: true,
                      validation: { isRequired: true },
                    }),
                    bookLabel: fields.text({
                      label: 'Booking link label',
                      description: 'Leave empty to hide the booking link.',
                    }),
                    bookUrl: fields.text({
                      label: 'Booking link URL',
                      description: 'Where the booking link points.',
                    }),
                    mapLabel: fields.text({
                      label: 'Directions label',
                      description: 'Leave empty to hide the directions link.',
                    }),
                    mapUrl: fields.text({
                      label: 'Directions URL',
                      description: 'Where the directions link points.',
                    }),
                  }),
                  {
                    label: 'Locations',
                    itemLabel: (props) =>
                      props.fields.label.value || props.fields.address.value || 'Location',
                  }
                ),
                phone: fields.text({
                  label: 'Phone',
                  description: 'Shown as a tap-to-call link.',
                }),
                email: fields.text({
                  label: 'Email',
                  description: 'Shown as a mailto link.',
                }),
                hours: fields.array(
                  fields.object({
                    day: fields.text({
                      label: 'Day',
                      validation: { isRequired: true },
                    }),
                    time: fields.text({
                      label: 'Hours',
                      description: 'Free text, for example "9:00–18:00" or "Closed".',
                      validation: { isRequired: true },
                    }),
                  }),
                  {
                    label: 'Weekly hours',
                    itemLabel: (props) => props.fields.day.value || 'Day',
                  }
                ),
                note: fields.text({
                  label: 'Footnote',
                  multiline: true,
                }),
              }),
            },
            statement: {
              label: 'Statement',
              schema: fields.object({
                id: idField(),
                label: fields.text({
                  label: 'Small label',
                  description: 'Optional line above the statement.',
                }),
                text: fields.text({
                  label: 'Statement',
                  description: 'One or two sentences, 12 to 40 words, in the display face.',
                  multiline: true,
                  validation: { isRequired: true },
                }),
                emphasis: fields.text({
                  label: 'Accented word',
                  description: 'One word from the statement, set in the accent colour.',
                }),
              }),
            },
            photoPair: {
              label: 'Photograph pair',
              schema: fields.object({
                id: idField(),
                title: fields.text({
                  label: 'Section title',
                  validation: { isRequired: true },
                }),
                intro: fields.text({
                  label: 'Intro',
                  description: 'Optional line shown under the section title.',
                  multiline: true,
                }),
                items: fields.array(
                  fields.object({
                    image: fields.text({
                      label: 'Photograph',
                      description: 'Path in /public, for example /taste/photo.webp.',
                      validation: { isRequired: true },
                    }),
                    alt: fields.text({
                      label: 'Photograph description',
                      description: 'What it shows, read by screen readers.',
                    }),
                  }),
                  {
                    label: 'Photographs',
                    validation: { length: { min: 2, max: 2 } },
                    itemLabel: (props) => props.fields.alt.value || 'Photograph',
                  }
                ),
              }),
            },
          },
          {
            label: 'Page blocks',
            description: 'Add, reorder, or remove sections of this page.',
          }
        ),
        closing: fields.object(
          {
            title: fields.text({
              label: 'Closing title',
              description: 'Repeats the main action word for word.',
            }),
            line: fields.text({
              label: 'Closing line',
              description: 'One line under the title: the reply time or the first step.',
              multiline: true,
            }),
          },
          {
            label: 'Closing section',
            description: 'The last screen: its title, one line and the main action.',
          }
        ),
      },
    }),
    blog: collection({
      label: 'Blog',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({
          name: {
            label: 'Article title',
            description: 'Also used to generate the article URL.',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'Brief description',
          description: 'Shown under the title in the blog list.',
          multiline: true,
          validation: { isRequired: true, length: { max: 300 } },
        }),
        image: fields.text({
          label: 'Cover image',
          description: 'Path in /public, for example /taste/photo.webp.',
        }),
        imageAlt: fields.text({
          label: 'Image description',
          description: 'What the image shows, read by screen readers.',
        }),
        content: fields.text({
          label: 'Article text',
          description:
            'Markdown is supported: ## headings, - lists, **bold**, [links](https://example.com), and images ![alt](/taste/photo.webp).',
          multiline: true,
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
