import React from "react";
import { motion } from "framer-motion";

function ChoseArea() {
  return (
    <motion.div
    id="specification"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="flex justify-center items-center flex-col border-t-2 m-4
    border-[#929292] gap-4 lg:h-[80vh]"
    >
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="capitalize text-[#485C11] font-semibold text-3xl"
      >
        Specs
      </motion.h3>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="capitalize lg:text-8xl text-3xl font-bold"
      >
        Why Choose Area?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="capitalize font-semibold text-[#929292] text-center"
      >
        You need a solution that keeps up. That’s why we developed Area. A developer-friendly approach to
        <br />
        streamline your business.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="p-2 rounded-4xl bg-[#8E9C78] capitalize font-bold 
            cursor-pointer hover:bg-[#485C11] transition-colors text-white"
      >
        Discover More
      </motion.button>
    </motion.div>
  );
}

export default ChoseArea;
