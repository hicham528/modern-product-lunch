import React from "react";
import { motion } from "framer-motion";
import icon1 from "../../assets/Cable-icon.png";
import icon2 from "../../assets/Earth-icon.png";
import icon3 from "../../assets/Account-icon.png";
import icon4 from "../../assets/Chart-icon.png";

function Benefits() {
  const info = [
    {
      id: 1,
      icon: icon1,
      title: "Amplify Insights",
      text: "Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.",
    },
    {
      id: 2,
      icon: icon2,
      title: "Control Your Global Presence",
      text: "Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere.",
    },
    {
      id: 3,
      icon: icon3,
      title: "Remove Language Barriers",
      text: "Adapt to diverse markets with built-in localization for clear communication and enhanced user experience.",
    },
    {
      id: 4,
      icon: icon4,
      title: "Visualize Growth",
      text: "Generate precise, visually compelling reports that illustrate your growth trajectories across all regions.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // effet cascade entre les cartes
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div id="benefits" className="p-8 flex flex-col gap-6 -mt-5 lg:mt-36 items-start">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-[#485C11] capitalize font-semibold text-xl text-start"
      >
        Benefits
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-black capitalize font-bold text-3xl text-start"
      >
        We’ve cracked the code.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-[#929292] font-semibold text-start"
      >
        Area provides real insights, without the data overload.
      </motion.p>

      {/* ================= DETAILS INFO ================= */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex gap-6 flex-wrap justify-start shadow-[0px_4px_6px_0px_rgba(0,_0,_0,_0.1)]"
      >
        {info.map((card) => (
          <motion.div
            key={card.id}
            variants={itemVariants}
            className="flex justify-arround flex-col cursor-pointer gap-3 p-4 lg:w-[22%] w-full bg-white shadow-md rounded-2xl hover:shadow-lg transition-all duration-300"
          >
            <img src={card.icon} alt={card.title} className="w-4 h-4" />
            <h1 className="text-lg font-semibold  capitalize">{card.title}</h1>
            <p className="text-[#707070] text-sm leading-relaxed">{card.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Benefits;
