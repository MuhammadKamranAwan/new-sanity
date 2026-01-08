import { defineType,defineField,defineArrayMember} from "sanity";
export const wheretogoes = defineType({
    name: "wheretogoes",
    title: "Where_To_Go",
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
            name :"cardContent",
            title: "Card Content",
            type:"array",
            of: [
               defineArrayMember({
                 type: "object",
                 name:"cardItems",
                 title:"Card Content Items",
                 fields: [
            defineField({
              name: 'image',
              type: 'image',
              title: 'Card Image',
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