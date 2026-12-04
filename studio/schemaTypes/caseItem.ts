import {defineArrayMember, defineField, defineType} from 'sanity'

export const caseItem = defineType({
  name: 'caseItem',
  title: 'Карточки кейсов',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Название',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Краткое описание',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'date',
      title: 'Дата для отображения',
      description: 'Например: Июль 2026',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'sortOrder',
      title: 'Порядок на сайте',
      description: 'Меньшее число — выше в списке',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().integer().min(0),
    }),

    defineField({
      name: 'cover',
      title: 'Обложка',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'gallery',
      title: 'Галерея',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {
            hotspot: true,
          },
        }),
      ],
    }),

    defineField({
      name: 'details',
      title: 'Детали мероприятия',
      type: 'object',
      validation: (rule) => rule.required(),

      fields: [
        defineField({
          name: 'format',
          title: 'Формат',
          type: 'string',
          validation: (rule) => rule.required(),
        }),

        defineField({
          name: 'city',
          title: 'Город',
          type: 'string',
          validation: (rule) => rule.required(),
        }),

        defineField({
          name: 'location',
          title: 'Локация',
          type: 'string',
          validation: (rule) => rule.required(),
        }),

        defineField({
          name: 'guestsCount',
          title: 'Количество гостей',
          type: 'number',
          validation: (rule) => rule.required().integer().min(0),
        }),

        defineField({
          name: 'conception',
          title: 'Концепция',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),

        defineField({
          name: 'idea',
          title: 'Главная идея',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'date',
      media: 'cover',
    },
  },

  orderings: [
    {
      title: 'Порядок на сайте',
      name: 'sortOrderAsc',
      by: [{field: 'sortOrder', direction: 'asc'}],
    },
  ],
})