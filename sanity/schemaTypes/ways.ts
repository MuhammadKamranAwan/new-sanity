import { defineArrayMember, defineField,defineType } from "sanity";



export const ways = defineType({
    name: "ways",
    title: "Ways_to_Contribute",
    type: "document",
    fields: [
        defineField({
              name: "mainheading",
              type:"string",
              title:"Main Heading",
            }),
              
      defineField({
            name: "mainimage",
            title: "Main Image",
            type: "image"
        }),
        defineField({
            name :"content",
            title: "Body Content",
            type:"array",
            of: [
               defineArrayMember({
                 type: "object",
                 name:"bodycontentItems",
                 title:"Body Content Items",
                 fields: [
            defineField({
              name: 'iconImage',
              type: 'image',
              title: 'Icon Image',
            }),
             defineField({
              name: 'heading',
              type: 'string',
              title: 'Heading',
            }),
            defineField({
              name: 'paragraph',
              type: 'string',
              title: 'brief Paragraph',
            }),
            
          ],
               })
               
            ]
        })
    ]
    })