import { defineField,defineType,defineArrayMember} from "sanity";
export const unparalleled = defineType({
    name: "unparalleled",
    title: "Unparalleled_Experience",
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
            name: "missionimage",
            title: "Main Image",
            type: "image"
        }),
        defineField({
            name: "content",
            title: "Body Content",
            type: "blockContent"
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
    ]
})