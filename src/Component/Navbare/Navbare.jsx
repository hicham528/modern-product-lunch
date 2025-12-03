import React, { useState } from "react";
import menuIcon from "../../assets/Menu-icon.png";
import closeIcon from "../../assets/close-icon.png";
import { MdArrowOutward } from "react-icons/md";
import { motion } from "framer-motion"; // ✅ corrige l'import (pas 'motion/react')

function Navbare() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}         // 👇 commence hors de l’écran
      animate={{ y: 0, opacity: 1 }}           // 👇 descend et devient visible
      transition={{ duration: 0.8, ease: "easeOut" }} // 👇 animation fluide
     className="
    fixed top-0 left-0 w-full
    lg:p-6 p-4 
    flex justify-between items-center 
    shadow-[0px_4px_6px_0px_rgba(0,_0,_0,_0.1)] 
    bg-white 
    z-50
  "
>
      <h1 className="font-bold lg:text-4xl text-2xl capitalize">Area</h1>

      {/* ================== MENU DESKTOP ================== */}
      <div className="hidden lg:flex lg:w-[65%] justify-between items-center">
    <ul className="flex gap-7">
  {[
    { text: "Benefits", id: "benefits" },
    { text: "Specification", id: "specification" },
    { text: "How-to", id: "how-to" },
    { text: "Contact Us", id: "contact" }
  ].map((item) => (
    <li
      key={item.id}
      className="font-semibold capitalize hover:text-gray-500 transition-colors"
    >
      <a href={`#${item.id}`}>{item.text}</a>
    </li>
  ))}
</ul>


        <button className="rounded-3xl flex gap-2 items-center justify-center cursor-pointer transition-colors hover:bg-[#8E9C78] font-bold lg:w-[200px] p-2 text-white capitalize bg-[#485C11]">
          Learn more <MdArrowOutward />
        </button>
      </div>

      {/* ================== MENU MOBILE ICON ================== */}
      <div className="lg:hidden block">
        <img
          src={isMenuOpen ? closeIcon : menuIcon}
          alt="menu icon"
          className="w-8 h-8 cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </div>

      {/* ================== MENU MOBILE DROPDOWN ================== */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute top-16 left-0 w-full bg-white shadow-lg p-6 flex flex-col gap-4 lg:hidden z-50"
        >
          <ul className="flex flex-col gap-4 backdrop-blur-md bg-white/30 p-4 rounded-xl shadow-md z-50">
            {["Benefits", "Specification", "How-to", "Contact Us"].map((item) => (
              <li
                key={item}
                className="font-semibold capitalize hover:text-gray-500 transition-colors"
              >
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>

          <button className="rounded-3xl flex gap-2 items-center justify-center cursor-pointer transition-colors hover:bg-[#8E9C78] font-bold p-2 text-white capitalize bg-[#485C11]">
            Learn more <MdArrowOutward />
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}

export default Navbare;
