import {defineArrayMember, defineField, defineType} from 'sanity'

export const rateItem = defineType({
  name: 'rateItem',
  title: 'Тарифы',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Название',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'price',
      title: 'Стоимость',
      type: 'number',
      validation: (rule) => rule.required().integer().min(0),
    }),

    defineField({
      name: 'image',
      title: 'Изображение',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'inclusions',
      title: 'Составляющие тарифа',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'text',
          rows: 2,
        }),
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'price',
			media: "image"
    },
  },

  orderings: [
    {
      title: 'Цена: по возрастанию',
      name: 'priceAsc',
      by: [{field: 'price', direction: 'asc'}],
    },
  ],
})
