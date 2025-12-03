import React from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";

function Table() {
  const invoices = [
    {
      invoice: "Area",
      Line1: "Ultra-fast browsing",
      Line2: "Advanced AI insights",
      Line3: "Seamless integration",
      Line4: "Advanced AI insights",
      Line5: "Ultra-fast browsing",
      Line6: "Full UTF-8 support",
      icon: <AiOutlineCheck className="text-green-500 inline-block mr-2" />,
    },
    {
      invoice: "WebSurge",
      Line1: "Ultra-fast browsing",
      Line2: "Advanced AI insights",
      Line3: "Seamless integration",
      Line4: "Advanced AI insights",
      Line5: "Ultra-fast browsing",
      Line6: "Full UTF-8 support",
      icon: <AiOutlineCheck className="text-green-500 inline-block mr-2" />,
    },
    {
      invoice: "HyperView",
      Line1: "Ultra-fast browsing",
      Line2: "Advanced AI insights",
      Line3: "Seamless integration",
      Line4: "Advanced AI insights",
      Line5: "Ultra-fast browsing",
      Line6: "Full UTF-8 support",
      icon: <IoMdClose className="text-red-500 inline-block mr-2" />,
    },
  ];

  const lineKeys = ["Line1", "Line2", "Line3", "Line4", "Line5", "Line6"];

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const lineVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex p-4 justify-center items-center">
      <div className="flex lg:flex-row flex-col gap-6 rounded-4xl border-2 w-[90%] border-[#929292]">
        {invoices.map((tabl, index) => (
          <motion.div
            key={index}
            className="flex flex-col gap-4 lg:w-1/3 w-full bg-white shadow-md rounded-lg"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: index * 0.3 }}
          >
            <h1 className="text-gray-500 lg:text-3xl capitalize font-bold border-b-2 border-[#929292] text-center p-2">
              {tabl.invoice}
            </h1>
            <div className="flex flex-col gap-2 p-4">
              {lineKeys.map((line, i) => (
                <motion.p
                  key={i}
                  className="font-semibold"
                  variants={lineVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.5, delay: i * 0.2 + index * 0.3 }}
                >
                  {tabl.icon}
                  {tabl[line]}
                </motion.p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Table;
