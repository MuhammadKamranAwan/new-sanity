import { client } from "@/sanity/lib/client";

export const data = await client.fetch(`*[_type == 'header']`)
export const bannerdata = await client.fetch(`*[_type == 'header'] {_id, mainheading, mbacimg, dbacimg}`)
export const missiondata = await client.fetch(`*[_type == 'ourmission'] {_id,simpleheading,colorheading,missionimage, body, buttonElements}`)
export const celebration = await client.fetch(`*[_type == 'celebrationchance'] `)
export const unparalleleddata = await client.fetch(`*[_type == 'unparalleled'] `)
export const impctdata = await client.fetch(`*[_type == 'impact'] {_id,simpleheading,colorheading,simplelowerheading,colorlowerheading,bootomParagraph,sideheading,impactimage, body, buttonElements}`)
// console.log("impctdata", impctdata);

export const waysdata= await client.fetch(`*[_type == 'ways'] {_id,mainheading,content,mainimage} `)
// console.log("waysdata", waysdata);

export const wherwgoesdata= await client.fetch(`*[_type == 'wheretogoes'] {_id,simpleheading,colorheading,cardContent,buttonElements} `)
export const supportusdata= await client.fetch(`*[_type == 'supportus'] {_id,simpleheading,colorheading,mainimage,paragraph,buttonElements,} `)
// console.log("supportusdata", supportusdata);
export const footerdata= await client.fetch(`*[_type == 'footer'] {_id,navlinks,footerlogo,platform,copyrightText} `);
console.log("footerdata", footerdata);