import { li } from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { footerdata } from "@/lib/sanitydata";
import {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaRegCopyright,
} from "react-icons/fa6";
import { Montserrat } from "next/font/google";
const montserrat = Montserrat();
import { urlFor } from "@/sanity/lib/image";
export default function Footer() {
  return (
    <>
      {footerdata.map((item: any) => (
        <div
          key={item._id}
          className={`bg-black px-4 py-10 ${montserrat.className} `}
        >
          <div className="flex items-center justify-between">
            <Image
              src={urlFor(item.footerlogo).url()}
              height={78}
              width={78}
              alt={"img"}
            ></Image>
            {item.navlinks.map((linkItem: any) => (
              <ul
                key={linkItem._key}
                className="md:flex hidden gap-10 text-md font-medium pl-11 text-white"
              >
                <Link key={linkItem._key} href={linkItem.link}>
                  {linkItem.label}
                </Link>
              </ul>
            ))}
            <div  key={item._id} className="flex items-center gap-2">
              {item.platform.map((itemm: any) => (
                <div key={itemm._key}>
                  {itemm.platformName === "google" ? (
                    <div className="p-3 rounded-full bg-[#0B8185]">
                      <Link target={"_blank"} href={itemm.url}>
                        <FaFacebookF className="text-white " />
                      </Link>
                    </div>
                  ) : null}
                  {itemm.platformName === "instagram" ? (
                    <div  className="p-3 rounded-full bg-[#0B8185]">
                      <Link target={"_blank"} href={itemm.url}>
                        <FaInstagram className="text-white "/>
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {/* {item.platform== "google" ?
         <div className="p-3 rounded-full bg-[#0B8185]">
            <Link target={"_blank"} href={item.url}>
      <FaFacebookF className="text-white "/>
      </Link>
      </div>: null

         } */}

            {/* <div className="flex items-center gap-2">
            <div className=" p-3 rounded-full bg-[#0B8185]">
      <FaXTwitter className="text-white " />
      </div>
      
      <div className="p-3 rounded-full bg-[#0B8185]">
      <FaInstagram className="text-white "/>
      </div>
      <div className="p-3 rounded-full bg-[#0B8185]">
      <FaLinkedinIn className="text-white "/>
      </div>
        </div > */}
          </div>
          <hr className="w-full mt-4 text-slate-50 text-[1px] py-2" />

          <div className="flex gap-1 text-center items-center justify-center">
            <FaRegCopyright className="text-white" />
            <p className="text-white text-center">{item.copyrightText}</p>
          </div>
        </div>
      ))}
    </>
  );
}
