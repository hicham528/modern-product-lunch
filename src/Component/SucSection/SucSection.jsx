import React from 'react'
import { motion } from "framer-motion";

function SucSection() {
  const data = [
    {
      number: "01",
      title: "Get Started",
      text: "With our intuitive setup, you’re up and running in minutes."
    },
    {
      number: "02",
      title: "Customize and Configure",
      text: "Adapt Area to your specific requirements and preferences."
    },
    {
      number: "03",
      title: "Grow Your Business",
      text: "Make informed decisions to exceed your goals."
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className='flex flex-col gap-4 p-4' id='how-to'>
      {/*==============head content==============*/}
      <motion.div 
        className='flex justify-between items-center border-t-2 border-[#929292] p-4'
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className='capitalize font-bold text-2xl'>Map Your Success</h1>
        <motion.button
          className="p-2 rounded-4xl bg-[#8E9C78] capitalize font-bold cursor-pointer lg:text-xl text-sm hover:bg-[#485C11] transition-colors text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Discover More
        </motion.button>
      </motion.div>

      {/*============bottom content================*/}
      <motion.div
        className='flex gap-4 justify-center items-center border-t-2 border-[#929292] p-4 lg:flex-row flex-col'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {data.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col gap-2 p-4 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition-shadow"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
          >
            <h1 className="text-[#929292] font-bold text-8xl">{item.number}</h1>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-600">{item.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default SucSection;
