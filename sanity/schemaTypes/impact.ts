import { defineField,defineType,defineArrayMember } from "sanity";
import { DocumentIcon, ImageIcon, UserIcon, } from '@sanity/icons'
 
export const impact = defineType({
    name: "impact",
    title: "Impact",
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
      name: "impactimage",
      title: "Main Image",
      type: "image",
    }),
     defineField({
      name: "sideheading",
      title: "Side Heading",
      type: "string",
    }),

    defineField({
      name: "content",
      type: "blockContent",
      title: "Body Content",
    }),
     defineField({
          name :"buttonElements",
          title: "Button Elements",
          type:"array",
          of: [
              defineArrayMember({
                type: "object",
                name: "buttonItems",
                title: "Button Items",
                fields: [
                  defineField({
                    name: 'buttonText',
                    type: 'string',
                    title: 'Button Text',
                  }),
                   defineField({
                    name: 'buttonicon',
                    type: 'image',
                    title: 'Button Icon ',
                  }),
                ]
         })   
          ]
        }),
   defineField({
              name: "simplelowerheading",
              type:"string",
              title:"Simple Heading",
            }),
              defineField({
              name: "colorlowerheading",
              type:"string",
              title:"color Heading",
            }),
    defineField({
      name: "bootomParagraph",
      title: "Bottom Paragraph",
      type: "text",
    }),
  ],
            
})