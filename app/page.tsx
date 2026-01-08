"use client";
import { bannerdata } from "@/lib/sanitydata";
import Image from "next/image";
import Link from "next/link";
import { PortableTextComponents } from "@/components/PortableTextComponents";
import { urlFor } from "@/sanity/lib/image";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { easeInOut, motion, number } from "motion/react";
import { useEffect } from "react";
import { unparalleleddata } from "@/lib/sanitydata";
import { missiondata } from "@/lib/sanitydata";
import { PortableText } from "@portabletext/react";
import { celebration } from "@/lib/sanitydata";
import { waysdata } from "@/lib/sanitydata";
import { wherwgoesdata } from "@/lib/sanitydata";
import { impctdata } from "@/lib/sanitydata";
import { supportusdata } from "@/lib/sanitydata";
import {
  Chocolate_Classical_Sans,
  Monsieur_La_Doulaise,
  Montserrat,
} from "next/font/google";
import { div } from "motion/react-client";
import { delay } from "motion";
import { AnimatedPara } from "@/components/animated";
import { AnimatedSecondPara } from "@/components/animated";
import React from "react";
import { Outfit } from "next/font/google";
const montserrat = Montserrat();
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "700"] });
export default function Home() {
  useEffect(() => {
    // console.log(bannerdata);
  }, []);
  // console.log(impctdata);
  console.log("wherwgoesdata in page.tsx", wherwgoesdata);
  return (
    <>
      <div className="bg-white text-black">
        <div
          className={`w-full h-auto ${montserrat.className} overflow-x-hidden`}
        >
          {/* main section starts here */}
          {bannerdata.map((value: any) => (
            <div
              key={value._id}
              style={{
                backgroundImage: `url(${urlFor(value.dbacimg).url()})`,
              }}
              className={` bg-center bg-cover w-full  h-[88dvh] flex gap-6`}
            >
              <motion.p
                className="text-white text-6xl font-bold absolute top-46 left-5 animate-fadeIn "
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: 1.5,
                }}
                initial={{
                  y: -100,
                  opacity: 0,
                }}
              >
                {value.mainheading}
              </motion.p>
            </div>
          ))}
          {/* main section ends here */}

          {/* Our mission section starts here */}
          <div className="bg-white text-black">
            {missiondata.map((mission: any) => (
              <div
                key={mission._id}
                className={`flex  justify-center items-center px-5 py-8 gap-3 ${montserrat.className}`}
              >
                <Image
                  src={urlFor(mission.missionimage).url()}
                  width={600}
                  height={600}
                  alt={"image"}
                />
                <div className="flex justify-center  flex-col p-2.5 max-w-[50%] ">
                  <motion.h1
                    className="text-black text-5xl font-bold"
                    initial={{
                      y: -39,
                      opacity: 0,
                    }}
                    whileInView={{
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.7,
                    }}
                    viewport={{
                      once: true,
                      amount: "all",
                    }}
                  >
                    {mission.simpleheading}{" "}
                    <span className="text-[#0B8185] text-left leading-[30px] ">
                      {mission.colorheading}
                    </span>
                  </motion.h1>
                  <div key={mission.body._key} className="flex flex-col gap-1">
                    <motion.div
                      className="text-slate-600 font-normal text-[18px] leading-[30px] "
                      initial={{
                        y: 85,
                        opacity: 0,
                      }}
                      whileInView={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.6,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                    >
                      <PortableText
                        value={mission.body}
                        components={PortableTextComponents}
                      />
                    </motion.div>

                    <motion.div
                      className="flex items-center mt-2"
                      initial={{
                        y: 90,
                        opacity: 0,
                      }}
                      whileInView={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.6,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                    >
                      {mission.buttonElements.map((buttonItem: any) => (
                        <Link
                          key={buttonItem._key}
                          href="#"
                          className="group inline-flex justify-center items-center px-8 py-4 
               bg-[#014753] rounded-bl-full rounded-r-full font-semibold 
               text-white gap-1 transition-colors duration-300 hover:outline-1 hover:outline-[#08595b]
               hover:bg-white"
                        >
                          <Image
                            alt={""}
                            width={16}
                            height={16}
                            src={urlFor(buttonItem.buttonicon).url()}
                          />
                          <motion.span className="text-[16px] group-hover:text-[#08595b]">
                            {buttonItem.buttonText}
                          </motion.span>
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Our mission section ends here */}

          {/* Celebration chance starts here */}
          <div>
            {celebration.map((celebrate: any) => (
              <div
                key={celebrate._id}
                className={`flex justify-center px-6 items-center gap-6 ${montserrat.className} my-10 bg-white text-black`}
              >
                <div>
                  <Image
                    src={urlFor(celebrate.nainimage).url()}
                    height={600}
                    width={600}
                    alt={"image"}
                  ></Image>{" "}
                </div>

                <div className="max-w-[50%] flex flex-col  gap-2 px-4">
                  <motion.h1
                    className="text-5xl font-bold leading-[50px]"
                    initial={{
                      x: 150,
                      opacity: 0,
                    }}
                    whileInView={{
                      x: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeInOut",
                    }}
                    viewport={{
                      once: true,
                      amount: 0.5,
                    }}
                  >
                    {celebrate.simpleheading}{" "}
                    <span className="text-[#0B8185] text-left leading-[30px] ">
                      {celebrate.colorheading}{" "}
                    </span>{" "}
                  </motion.h1>
                  <motion.div
                    className="text-slate-600 font-normal text-[18px] leading-[30px] "
                    initial={{
                      y: 85,
                      opacity: 0,
                    }}
                    whileInView={{
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.6,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.5,
                    }}
                  >
                    <PortableText
                      value={celebrate.content}
                      components={PortableTextComponents}
                    />
                  </motion.div>

                  <div className="flex  gap-3 mt-2 ">
                    <motion.div
                      className="text-left"
                      initial={{
                        y: 30,
                        opacity: 0,
                      }}
                      whileInView={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.6,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                    >
                      {celebrate.buttonElements.map((buttonItem: any) => (
                        <Link
                          key={buttonItem._key}
                          href="#"
                          className="group inline-flex justify-center items-center px-7 py-3 
             bg-[#014753] rounded-bl-full rounded-r-full font-semibold 
             text-white gap-1 transition-colors duration-300 
             hover:bg-white  hover:outline-1 hover:outline-[#08595b]"
                        >
                          <Image
                            alt={""}
                            width={16}
                            height={16}
                            src={urlFor(buttonItem.buttonicon).url()}
                          />
                          <span className="text-[17px] group-hover:text-[#08595b]">
                            {buttonItem.buttonText}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Celebration chance ends here */}

          {/*unparalleled experience section starts here */}
          <div>
            {unparalleleddata.map((unparalleled: any) => (
              <div key={unparalleled._id}
                className={`flex flex-col relative  justify-center my-17 px-6 gap-3 ${montserrat.className} mb-10`}
              >
                <motion.h1
                  className=" text-left max-w-[80%] text-5xl font-bold leading-[50px]"
                  initial={{
                    x: -170,
                    opacity: 0,
                  }}
                  whileInView={{
                    x: 0,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.9,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}
                >
                  {unparalleled.simpleheading}{" "}
                  <span className="text-[#0B8185]">
                    {unparalleled.colorheading}
                  </span>
                </motion.h1>
                <div className="flex px-5 py-6 rounded-bl-4xl rounded-tr-4xl bg-slate-100 w-full">
                  <div className="max-w-[60%] flex flex-col gap-3">
                    <motion.div
                      initial={{
                        y: 50,
                        opacity: 0,
                      }}
                      whileInView={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.7,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                    >
                      <motion.div
                        className="text-slate-600 font-normal text-[18px] leading-[30px] "
                        initial={{
                          y: 85,
                          opacity: 0,
                        }}
                        whileInView={{
                          y: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.6,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.5,
                        }}
                      >
                        <PortableText
                          value={unparalleled.content}
                          components={PortableTextComponents}
                        />
                      </motion.div>
                      {unparalleled.buttonElements.map((buttonItem: any) => (
                        <Link key={buttonItem._key}
                          href="#"
                          className="group inline-flex justify-center items-center px-7 py-3 
               bg-[#014753] rounded-bl-full rounded-r-full font-semibold group-hover:outline-1
               text-white gap-1 transition-colors duration-300 hover:outline-1 hover:outline-[#08595b]
               hover:bg-white"
                        >
                          <Image
                            alt={""}
                            width={16}
                            height={16}
                            src={urlFor(buttonItem.buttonicon).url()}
                          />
                          <span className="text-[17px] group-hover:text-[#08595b]">
                            {buttonItem.buttonText}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                  <motion.div
                    className="absolute top-18 right-14"
                    initial={{
                      x: 150,
                      opacity: 0,
                    }}
                    whileInView={{
                      x: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 1.3,
                      ease: "easeInOut",
                    }}
                    viewport={{
                      once: true,
                      amount: 0.5,
                    }}
                  >
                    <Image
                      src={urlFor(unparalleled.missionimage).url()}
                      height={450}
                      width={450}
                      alt={"imge"}
                    ></Image>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
          {/* unparalleled experience section ends here */}

          {/* imapct section starts here */}
          <div>
            {impctdata.map((impact: any) => (
              <div
                key={impact._id}
                className={`flex justify-center items-center  gap-3 overflow-x-hidden pl-2 mt-19 ${montserrat.className} `}
              >
                <div className="inline-flex bg-[#0B8185]  justify-center items-center rounded-bl-4xl rounded-tr-4xl  w-29 h-132">
                  <h1 className="rotate-271 text-5xl font-bold text-white ">
                    {impact.sideheading}
                  </h1>
                </div>
                <Image
                  src={urlFor(impact.impactimage).url()}
                  height={450}
                  width={480}
                  alt={"imge"}
                ></Image>
                <div className="bg-[#0B8185] py-20 pr-15 text-left flex  max-w-[50%]">
                  <div className="max-w-full flex flex-col gap-3 px-4 z-20 bg-white py-12 rounded-tr-4xl">
                    <motion.h1
                      className="text-5xl font-bold leading-[50px]"
                      initial={{
                        x: 150,
                        opacity: 0,
                      }}
                      whileInView={{
                        x: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: "easeInOut",
                      }}
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                    >
                      {impact.simpleheading}{" "}
                      <span className="text-[#0B8185] text-left leading-[30px] ">
                        {impact.colorheading}
                      </span>{" "}
                    </motion.h1>
                    <div className="flex flex-col  gap-2">
                      <motion.div
                        className="text-slate-600 font-normal text-[18px] leading-[30px] "
                        initial={{
                          x: -170,
                          opacity: 0,
                        }}
                        whileInView={{
                          x: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.9,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.5,
                        }}
                      >
                        <PortableText
                          value={impact.body}
                          components={PortableTextComponents}
                        />
                      </motion.div>
                      <motion.div
                        className="mt-2"
                        initial={{
                          y: 50,
                          opacity: 0,
                        }}
                        whileInView={{
                          y: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.7,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.5,
                        }}
                      >
                        {impact.buttonElements.map((buttonItem: any) => (
                          <Link
                            key={impact._id}
                            href="#"
                            className="group inline-flex justify-center items-center px-7 py-3 
               bg-[#014753] rounded-bl-full rounded-r-full font-semibold group-hover:outline-1
               text-white gap-1 transition-colors duration-300 hover:outline-1 hover:outline-[#08595b]
               hover:bg-white"
                          >
                            <Image
                              alt={""}
                              width={16}
                              height={16}
                              src={urlFor(buttonItem.buttonicon).url()}
                            />
                            <span className="text-[17px] group-hover:text-[#08595b]">
                              {buttonItem.buttonText}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* imapct section ends here */}

          {/* suport hhe peopple for the planet section starts here */}
          {impctdata.map((impact: any) => (
            <div key={impact._id} className=" px-10 flex flex-col  gap-3 my-22">
              <motion.h1
                className="text-5xl font-bold leading-[50px]"
                initial={{
                  y: -60,
                  opacity: 0,
                }}
                whileInView={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
              >
                {impact.simplelowerheading}{" "}
                <span className="text-[#0B8185] text-left leading-[30px] ">
                  {impact.colorlowerheading}
                </span>{" "}
              </motion.h1>
              <motion.p
                className="text-slate-600 font-normal text-[18px] leading-[30px]"
                initial={{
                  y: 60,
                  opacity: 0,
                }}
                whileInView={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
              >
                {impact.bootomParagraph}
              </motion.p>
            </div>
          ))}

          {/* suport hhe people for the planet section ends here */}

          {/* ways to give section starts here */}
          <div>
            {waysdata.map((ways: any) => (
              <div key={ways._id} className="w-full h-auto bg-[url('/bcagrpoung.webp')] bg-cover bg-center flex justify-center items-center py-7 my-7 bg-no-repeat px-5">
                <div
                  className="bg-[#03000082] text-white flex   rounded-tr-[83px]
py-12  items-center justify-center flex-col"
                >
                  <motion.h1
                    className="text-white text-[50px] font-bold leading-[46px] text-center max-w-[80%]mx-auto"
                    initial={{
                      y: -34,
                      opacity: 0,
                    }}
                    whileInView={{
                      y: 0,
                      opacity: 1,
                    }}
                    transition={{
                      duration: 1.5,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.8,
                    }}
                  >
                    {ways.mainheading}
                  </motion.h1>
                  <div className="flex justify-center items-center gap-2  mt-8">
                    <div className="flex flex-col gap-7 max-w-[34%]">
                      <motion.div
                        className={`${outfit.className} flex text-left  gap-1 z-11    
       `}
                        initial={{
                          x: -110,
                          opacity: 0,
                        }}
                        whileInView={{
                          x: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.9,
                          ease: "easeInOut",
                        }}
                        viewport={{
                          once: true,
                          amount: 0.8,
                        }}
                      >
                        <Image
                          src={""}
                          alt={"img"}
                          width={100}
                          height={101}
                          className=""
                        ></Image>
                        <div>
                          <div className="flex flex-col gap-1">
                            <h1 className="text-white text-2xl font-semibold max-w-full ">
                              one-Time Donations
                            </h1>
                            <p className="text-[rgb(255, 255, 255)] max-w-full text-[17px] font-light leading-[26px] z-20   relative">
                              Make an immediate impact by contributing a
                              one-time donation of any amount. Every dollar goes
                              toward funding urgent environmental and relief
                              efforts.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        className={`${outfit.className}  flex  gap-1 z-20    
       `}
                        initial={{
                          x: -90,
                          opacity: 0,
                        }}
                        whileInView={{
                          x: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.7,
                          ease: "easeInOut",
                        }}
                        viewport={{
                          once: true,
                          amount: 0.8,
                        }}
                      >
                        <Image
                          src={"/second.svg"}
                          alt={"img"}
                          width={100}
                          height={101}
                          className=""
                        ></Image>
                        <div className="flex flex-col ">
                          <h1 className="text-white text-2xl font-semibold z-20   relative">
                            Monthly Giving
                          </h1>
                          <p className="text-[rgb(255, 255, 255)] text-[17px] font-light leading-[26px] z-20   relative">
                            Become a sustaining donor and support ongoing
                            conservation projects year-round. Your recurring
                            donation ensures lasting impact and continued
                            progress.
                          </p>
                        </div>
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{
                        y: 110,
                        opacity: 0,
                      }}
                      whileInView={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.7,
                        ease: "easeInOut",
                      }}
                      viewport={{
                        once: true,
                        amount: 0.8,
                      }}
                    >
                      <Image
                        src={urlFor(ways.mainimage).url()}
                        height={345}
                        width={345}
                        alt={"img"}
                      ></Image>
                    </motion.div>

                    <motion.div
                      className="flex flex-col gap-7 max-w-[34%]"
                      initial={{
                        x: 90,
                        opacity: 0,
                      }}
                      whileInView={{
                        x: 0,
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.7,
                        ease: "easeInOut",
                      }}
                      viewport={{
                        once: true,
                        amount: 0.8,
                      }}
                    >
                      <div
                        className={`${outfit.className} flex text-left  gap-1 z-11    
       `}
                      >
                        <div className="flex flex-col gap-1 text-right">
                          <h1 className="text-white text-2xl text-right font-semibold max-w-full ">
                            Sponsorship
                          </h1>
                          <p className="text-[rgb(255, 255, 255)] max-w-full text-[17px] font-light leading-[26px] z-20   relative">
                            Align your business with a cause that matters.
                            Partner with us to drive meaningful change while
                            gaining visibility for your company’s commitment to
                            sustainability.
                          </p>
                        </div>

                        <Image
                          src={"/first.svg"}
                          alt={"img"}
                          width={100}
                          height={101}
                          className=""
                        ></Image>
                      </div>
                      <div
                        className={`${outfit.className}  flex  gap-1 z-20    
       `}
                      >
                        <div className="flex flex-col text-right">
                          <h1 className="text-white text-2xl font-semibold z-20   relative">
                            Legacy Giving
                          </h1>
                          <p className="text-[rgb(255, 255, 255)] text-[17px] font-light leading-[26px] z-20   relative">
                            Leave a lasting legacy by including The People for
                            The Planet in your estate planning. Your gift will
                            help protect the planet for future generations.
                          </p>
                        </div>
                        <Image
                          src={"/second.svg"}
                          alt={"img"}
                          width={100}
                          height={101}
                          className=""
                        ></Image>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* ways to give section ends here */}

          {/* where money goes section starts here */}
          <div>
            {wherwgoesdata.map((wheredoes: any, index: any) => (
              <div key={index}>
                <div className="flex justify-between items-center mt-13 mb-7 px-8">
                  <h1 className="text-5xl font-bold leading-[50px]">
                    {wheredoes.simpleheading}{" "}
                    <span className="text-[#0B8185]">
                      {wheredoes.colorheading}
                    </span>
                  </h1>
                  <div>
                    {wheredoes.buttonElements.map((buttonItem: any) => (
                      <Link
                        key={buttonItem._key}
                        href="#"
                        className="group inline-flex justify-center items-center px-7 py-3 
               bg-[#014753] rounded-bl-full rounded-r-full font-semibold group-hover:outline-1
               text-white gap-1 transition-colors duration-300 hover:outline-1 hover:outline-[#08595b]
               hover:bg-white"
                      >
                        <Image
                          alt={""}
                          width={16}
                          height={16}
                          src={urlFor(buttonItem.buttonicon).url()}
                        />
                        <span className="text-[17px] group-hover:text-[#08595b]">
                          {buttonItem.buttonText}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex  justify-center  gap-4 px-5 mb-12 ">
                    {wheredoes.cardContent.map((cardItem: any, index: any) => (
                      <motion.div
                        key={index}
                        className="flex flex-col items-center gap-1 shadow-xl p-[15px] pb-[46px] outline-2 outline-slate-200 max-w-[25%] rounded-tr-[50px] rounded-bl-[50px]"
                        initial={{
                          x: -80,
                          opacity: 0,
                        }}
                        whileInView={{
                          x: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.7,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.7,
                        }}
                      >
                        <Image
                          src={urlFor(cardItem.image).url()}
                          height={70}
                          width={70}
                          alt={"svg"}
                        ></Image>
                        <h1 className="text-[rgb(17, 55, 74] text-[22px] text-center font-bold">
                          {cardItem.heading} <br />
                          <span className="text-[#0B8185] text-center  text-[22px] font-bold">
                            EFFORTS
                          </span>
                        </h1>
                        <p className="text-center max-w-[85%]">
                          {cardItem.paragraph}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* where money goes section ends here */}

          {/* your support fuels section starts here */}
          {supportusdata.map((mission: any) => (
            <div
              key={mission._id}
              className="flex items-center justify-between  py-8 px-6 gap-19 bg-amber-50"
            >
              <motion.div
                key={mission._id}
                style={{
                  backgroundImage: `url(${urlFor(mission.mainimage).url()})`,
                }}
                className="bg-cover bg-center bg-no-repeat w-[715px] h-[425px]"
                initial={{
                  x: -100,
                  opacity: 0,
                }}
                whileInView={{
                  x: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.7,
                }}
                viewport={{
                  once: true,
                  amount: 0.7,
                }}
              ></motion.div>
              <div className="flex flex-col gap-3">
                <motion.h1
                  className="text-5xl font-bold leading-[50px]"
                  initial={{
                    y: -60,
                    opacity: 0,
                  }}
                  whileInView={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}
                >
                  {mission.simpleheading}{" "}
                  <span className="text-[#0B8185]">
                    {mission.colorheading}
                  </span>{" "}
                </motion.h1>
                <motion.p>{mission.paragraph}</motion.p>
                <motion.div
                  className="inline-flex "
                  initial={{
                    y: 60,
                    opacity: 0,
                  }}
                  whileInView={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}
                >
                  <div>
                    {mission.buttonElements.map((buttonItem: any) => (
                      <Link
                        key={buttonItem._key}
                        href="#"
                        className="group inline-flex justify-center items-center px-7 py-3 
               bg-[#014753] rounded-bl-full rounded-r-full font-semibold group-hover:outline-1
               text-white gap-1 transition-colors duration-300 hover:outline-1 hover:outline-[#08595b]
               hover:bg-white"
                      >
                        <Image
                          alt={""}
                          width={16}
                          height={16}
                          src={urlFor(buttonItem.buttonicon).url()}
                        />
                        <span className="text-[17px] group-hover:text-[#08595b]">
                          {buttonItem.buttonText}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}

          {/* your support fuels section ends here */}
        </div>
      </div>
    </>
  );
}
