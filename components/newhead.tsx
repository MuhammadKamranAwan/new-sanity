"use client";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { IoMenu, IoClose } from "react-icons/io5";
import { useState } from "react";
import { motion } from "motion/react";
import { urlFor } from "@/sanity/lib/image";

const open = {
  open: {
    height: "35vh",
    opacity: 1,
  },
  closed: {
    height: "0vh",
    opacity: 0,
  },
  transition: {
    duration: 0.5,
  },
};
export default function NewHeader({ data }: { data: any }) {
    const [isopen, setOpen] = useState(false);
  const toggle = () => {
    setOpen(!isopen);
  };
    return(
        <>
        {data.map((value: any) => (
        <nav
          key={value._id}
          className="flex justify-between items-center w-full  "
        >
          <Image
            src={urlFor(value.logo).url()}
            width={62}
            height={67}
            alt="logo"
            className="h-[60px]"
          />

          <ul className="md:flex hidden gap-10 text-md font-medium pl-11">
            {value.navlinks.map((linkItem: any) => (
                <Link key={linkItem._key} href={linkItem.link}>{linkItem.label}</Link>
            ))}
            
           
          </ul>
          {isopen ? (
            <IoClose
              className="md:hidden block text-[38px] mr-3"
              onClick={toggle}
            />
          ) : (
            <IoMenu
              className="md:hidden block text-[38px] mr-3"
              onClick={toggle}
            />
          )}
          {isopen && (
            <motion.div
              className="md:hidden  flex flex-col px-3  bg-[#014a4b] absolute top-20 left-0 w-full  text-white py-5 z-10  gap-4 font-medium text-md"
              variants={open}
              initial="closed"
              animate="open"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              {value.navlinks.map((linkItem: any) => (
                <Link key={linkItem._key} href={linkItem.link}>{linkItem.label}</Link>
            ))}
            </motion.div>
          )}
          {value.buttonElements.map((buttonItem: any) => (
            <div key={buttonItem._key} className="md:px-6  md:flex hidden  items-center gap-1  py-3 bg-[#014753] rounded-bl-full hover:bg-black hover:text-white hover:outline-1 rounded-r-full">
            <Link href={"#"} className="text-sm flex gap-1 md:text-md  font-semibold ">
            <Image alt={""} width={16} height={16}  src={urlFor(buttonItem.buttonicon).url()}/>
              {buttonItem.buttonText}
            </Link>
          </div>
          ))}
          
        </nav>
      ))}</>
    )
}