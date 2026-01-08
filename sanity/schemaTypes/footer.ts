import { defineType,defineField,defineArrayMember } from "sanity";
export const Footer = defineType({
    name: "footer",
    title: "Footer_Section",
    type: "document",
    fields: [
        defineField({
            name: "footerlogo",
            title: "Logo",
            type: "image"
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
                    }),
                    defineField({
                      name: "link",
                      type: "url",
                      title: "Link",
                    }),
                  ],
                }),
              ],
            }),

defineField({
      name: "platform",
      title: "Platform",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "platformItem",
          title: "Platform Item",
          fields:[
            defineField({
              name:"platformName",
              title:"Platform Name",
              type:"string",
              options: {
        list: [
          { title: "Instagram", value: "instagram" },
          { title: "Facebook", value: "facebook" },
          { title: "Twitter", value: "twitter" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "YouTube", value: "youtube" },
          { title: "Google", value: "google" },
        ],
      },
      validation: (Rule) => Rule.required(),
            }),
            defineField({
              name:"url",
              title:"Profile URL",
              type:"url",
              validation: (Rule) => Rule.required(),
            })
          ]
        })
      ]
}),

    defineField({
      name: "copyrightText",
      title: "Copyright Text",
      type: "string",
    })
  
    ]
    })
