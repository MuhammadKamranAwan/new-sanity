import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

export const PortableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <Image
        src={urlFor(value).url()}
        alt={value.alt || "Image"}
        width={800}
        height={500}
        className="rounded-lg my-6"
      />
    ),
  },

  block: {
    h1: ({ children }: any) => (
      <h1 className="text-4xl font-bold my-4">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-3xl font-semibold my-3">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-2xl font-semibold my-2">{children}</h3>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 pl-4 italic my-4">
        {children}
      </blockquote>
    ),
    normal: ({ children }: any) => (
      <p className="text-base leading-7 my-2">{children}</p>
    ),
  },

  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        {children}
      </a>
    ),
  },
};
