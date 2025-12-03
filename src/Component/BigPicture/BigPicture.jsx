import React from 'react'
import { motion } from "framer-motion"
import carousel from "../../assets/Features-carousel-v1.png"

function BigPicture() {

  const container = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className='flex p-8 gap-8 justify-center items-start flex-wrap'>

      {/*==================text side========================*/}
      <motion.div
        className='flex flex-col gap-4 justify-start items-start lg:w-1/2 w-full border-t-2  border-[#E9E9E9]  pt-4'
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h1
          className='font-bold capitalize lg:text-4xl text-2xl'
          variants={item}
        >
          See the Big Picture
        </motion.h1>

        <motion.p
          className='text-[#929292] font-semibold'
          variants={item}
        >
          Area turns your data into clear, vibrant visuals that show you exactly what's happening in each region.
        </motion.p>

        <motion.div
          className='flex justify-center flex-col gap-4 mt-2 '
          variants={container}
        >
          {[
            { number: "01", text: "Spot Trends in Seconds: No more digging through numbers." },
            { number: "02", text: "Get Everyone on the Same Page: Share easy-to-understand reports with your team." },
            { number: "03", text: "Make Presentations Pop: Interactive maps and dashboards keep your audience engaged." },
            { number: "04", text: "Your Global Snapshot: Get a quick, clear overview of your entire operation." }
          ].map((detail, index) => (
            <motion.div
              className='flex gap-4 items-start border-t-2  border-[#E9E9E9] p-4'
              key={index}
              variants={item}
            >
              <h1 className='text-2xl font-bold text-[#929292]'>{detail.number}</h1>
              <p className='text-[#6f6f6f] font-medium'>{detail.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='p-2 rounded-4xl bg-[#8E9C78] capitalize font-bold 
            cursor-pointer hover:bg-[#485C11] transition-colors text-white'
        >
          Discover More
        </motion.button>
      </motion.div>

      {/*========================img side====================*/}
      <motion.div
        className='flex justify-center items-center'
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <img src={carousel} alt="carousel" />
      </motion.div>

    </div>
  )
}

export default BigPicture
