import { motion } from "motion/react";

export  function AnimatedPara(params: { para: string } ) {
  return (
    <motion.p
              className="text-slate-900 font-normal text-[18px] leading-[30px] "
              initial={{
                y: 15,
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
              {params.para}
            </motion.p>
  )
}

export  function AnimatedSecondPara(params: { para: string } ) {
  return (
    <motion.p
              className="text-black font-normal text-[16px] leading-[25px] "
              initial={{
                y: 10,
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
              {params.para}
            </motion.p>
  )
}
