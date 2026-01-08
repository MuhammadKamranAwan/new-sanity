import { defineArrayMember, defineField, defineType } from "sanity";

export const headerBanner = defineType({
  name: "header",
  title: "Header_Banner",
  type: "document",

  preview: {
    select: {
      title: "mainheading",
      media: "logo",
    },
  },
  fields: [
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "navlinks",
      title: "Navigation Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "navItem",
          title: "Navigation Item",
          fields: [
            defineField({
              name: "label",
              type: "string",
              title: "Label",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "link",
              type: "url",
              title: "Link",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "link",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "buttonElements",
      title: "Button Elements",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "buttonItems",
          title: "Button Items",
          fields: [
            defineField({
              name: "buttonText",
              type: "string",
              title: "Button Text",
            }),
            defineField({
              name: "buttonicon",
              type: "image",
              title: "Button Icon ",
            }),
          ],
          preview: {
            select: {
              title: "buttonText",
              media: "buttonicon",
            },
          },
        }),
      ],
    }),
    

    defineField({
      name: "dbacimg",
      title: "Desktop Background Image",
      type: "image",
    }),
    defineField({
         name: "mbacimg",
      title: "mobile Background Image",
      type: "image",
    }),

    defineField({
      name: "mainheading",
      title: "Main Heading",
      type: "string",
    }),
  ],
});
