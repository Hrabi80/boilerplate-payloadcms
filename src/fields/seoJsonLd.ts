import type { Field } from 'payload'

const schemaTypeOptions = [
  { label: 'WebPage', value: 'WebPage' },
  { label: 'Article', value: 'Article' },
  { label: 'FAQPage', value: 'FAQPage' },
  { label: 'BreadcrumbList', value: 'BreadcrumbList' },
  { label: 'Organization', value: 'Organization' },
  { label: 'LocalBusiness', value: 'LocalBusiness' },
  { label: 'AutoRental', value: 'AutoRental' },
  { label: 'Service', value: 'Service' },
]

export const seoJsonLdField: Field = {
  name: 'jsonLd',
  label: 'Structured Data',
  type: 'array',
  localized: true,
  admin: {
    initCollapsed: true,
    description:
      'Add schema entries for this page. The frontend generates the JSON-LD script automatically.',
  },
  labels: {
    singular: 'Schema entry',
    plural: 'Schema entries',
  },
  fields: [
    {
      name: 'inputMode',
      label: 'Entry mode',
      type: 'radio',
      defaultValue: 'generated',
      admin: {
        description: 'Use structured fields for most pages, or raw JSON-LD for advanced cases.',
        layout: 'horizontal',
      },
      options: [
        {
          label: 'Structured fields',
          value: 'generated',
        },
        {
          label: 'Raw JSON-LD',
          value: 'raw',
        },
      ],
    },
    {
      name: 'schemaType',
      label: 'Schema type',
      type: 'select',
      defaultValue: 'WebPage',
      options: schemaTypeOptions,
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
      },
      required: true,
    },
    {
      type: 'row',
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'url',
          type: 'text',
          admin: {
            width: '50%',
            description: 'Optional absolute or relative URL. Defaults to the page canonical URL.',
          },
        },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
      },
    },
    {
      name: 'sameAs',
      label: 'Same As URLs',
      type: 'array',
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
      },
      labels: {
        singular: 'URL',
        plural: 'URLs',
      },
      fields: [
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'additionalFields',
      label: 'Additional fields (JSON)',
      type: 'json',
      defaultValue: {},
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode !== 'raw',
        description: 'Optional JSON object merged into the generated schema.',
      },
    },
    {
      name: 'rawJson',
      label: 'Raw JSON-LD',
      type: 'json',
      defaultValue: {},
      admin: {
        condition: (_data, siblingData) => siblingData?.inputMode === 'raw',
        description: 'Full JSON-LD object or array. Used as-is.',
      },
    },
  ],
}
