import React from 'react'
import { motion } from "framer-motion";
import HeroImg from "../../assets/Hero image.png";
import heroImgPhone from "../../assets/Hero image-2.png";

function Rout() {
  return (
    <div className='flex justify-center items-center p-4'>

      {/* Desktop Image */}
      <motion.img
        src={HeroImg}
        alt="HeroImg"
        className='lg:block hidden'
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Mobile Image */}
      <motion.img
        src={heroImgPhone}
        alt="heroImgPhone"
        className='lg:hidden block'
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

    </div>
  );
}

export default Rout;
