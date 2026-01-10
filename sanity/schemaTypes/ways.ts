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
              name: "bacimage",
              type:"image",
              title:"Background Image",
            }),
              
      defineField({
            name: "mainimage",
            title: "Main Image",
            type: "image"
        }),
        
          
        defineField({
          name:"firstheading",
          type:"string",
          title:"First Heading",
        }),
        defineField({
          name:"firstdescription",
          type:"string",
          title:"First Description",
        }),
        defineField({
          name:"firstsvg",
          title:"First SVG Image",
          type:"image"
        }),
        defineField({
          name:"secondheading",
          type:"string",
          title:"Second Heading",
        }),
        defineField({
          name:"seconddescription",
          type:"string",
          title:"Second Description",
        }),
        defineField({
          name:"secondsvg",
          title:"Second SVG Image",
          type:"image"
        }),
         defineField({
          name:"thirdheading",
          type:"string",
          title:"third Heading",
        }),
        defineField({
          name:"thirddescription",
          type:"string",
          title:"Third Description",
        }),
        defineField({
          name:"thirdsvg",
          title:"Third SVG Image",
          type:"image"
        }),
         defineField({
          name:"foureading",
          type:"string",
          title:"Four Heading",
        }),
        defineField({
          name:"fourdescription",
          type:"string",
          title:"Four Description",
        }),
        defineField({
          name:"foursvg",
          title:"Four SVG Image",
          type:"image"
        }),
    ]
    })