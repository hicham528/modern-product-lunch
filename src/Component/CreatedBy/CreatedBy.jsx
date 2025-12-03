import React from "react";
import { motion } from "framer-motion";
import ImgLaptop from "../../assets/Image3BallLaptop.png";
import ImgPhone from "../../assets/Image3BallPhone.png";

function CreatedBy() {
  // Animation variants
  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  const textVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex lg:flex-row flex-col p-4 lg:h-[80vh] gap-4">
      {/*===============left side==================*/}
      <motion.img
        src={ImgLaptop}
        alt="ImgLaptop"
        className="lg:block hidden"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8 }}
      />
      <motion.img
        src={ImgPhone}
        alt="ImgPhone"
        className="lg:hidden block"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8 }}
      />

      {/*==============right side================ */}
      <motion.div
        className="lg:w-1/2 w-full flex flex-col gap-4 justify-center items-start"
        variants={textVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p className="font-bold capitalize lg:text-3xl text-xl">
          “I was skeptical, but Area has <br />
          completely transformed the way I<br />
          manage my business. The data <br />
          visualizations are so clear and <br />
          intuitive, and the platform is so easy
          <br /> to use. I can't imagine running my<br />
          company without it.”
        </p>
        <h4 className="font-semibold">John Smith</h4>
        <h5 className="font-semibold text-[#485C11]">Head of Data</h5>
      </motion.div>
    </div>
  );
}

export default CreatedBy;
