import React from "react";
import { motion } from "framer-motion"; // ✅ import pour l’animation
import logo1 from "../../assets/Logo.png";
import logo2 from "../../assets/Logo1.png";
import logo3 from "../../assets/Logoicon33.png";
import logo4 from "../../assets/Logoicon44.png";
import logo5 from "../../assets/Logoicon55.png";

function Companies() {
  // Animation des enfants (logos)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3, // délai avant que les enfants s’animent
        staggerChildren: 0.2, // délai entre chaque logo
      },
    },
  };

  // Animation de chaque logo
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="p-8 flex flex-col gap-6 -mt-5 lg:mt-36 items-start">
      {/* Titre animé */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-[#929292] capitalize font-semibold text-3xl text-start"
      >
        Trusted by
      </motion.h1>

      {/* Logos animés en cascade */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex justify-between flex-w items-center w-full max-w-5xl flex-wrap lg:gap-8 "
      >
        {[logo1, logo2, logo3, logo4, logo5].map((logo, index) => (
          <motion.img
            key={index}
            src={logo}
            alt={`logo-${index + 1}`}
            variants={itemVariants}
            className="w-24 md:w-32 lg:w-36 object-containe"
          />
        ))}
      </motion.div>
    </div>
  );
}

export default Companies;
