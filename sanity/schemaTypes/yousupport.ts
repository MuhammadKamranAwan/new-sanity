import { defineType,defineField,defineArrayMember } from "sanity";
export const supportus = defineType({
    name: "supportus",
    title: "Support_Us",
    type: "document",
    fields: [
        defineField({
              name: "simpleheading",
              type:"string",
              title:"Simple Heading",
            }),
    defineField({
              name: "colorheading",
              type:"string",
              title:"color Heading",
            }),
        defineField({
            name: "mainimage",
            title: "Main Image",
            type: "image"
       }),
      defineField({
        name:"paragraph",
        title:"Brief Paragraph",
        type:"string"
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
              title: "Button Icon (preffered as svg )",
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
    ]
    })