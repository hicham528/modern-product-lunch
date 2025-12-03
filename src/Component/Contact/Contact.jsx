import React from 'react'
import { BsArrowUpRight } from "react-icons/bs";
function Contact() {
  return (
    <div className='flex justify-center items-center flex-col gap-4
    lg:h-[60vh]'  id='contact'>
         <h1 className=' capitalize font-bold lg:text-6xl text-3xl text-center'>Connect with us</h1>
         <p className=' capitalize text-[#929292] text-center'>Schedule a quick call to learn how Area can turn your regional data into a powerful <br/>
          advantage.</p>
           <button
          className="p-2 flex justify-center items-center gap-4 rounded-4xl hover:bg-[#8E9C78] capitalize w-[50%] font-bold cursor-pointer bg-[#485C11] transition-colors text-white"
        >
          learn more <BsArrowUpRight />
        </button>
    </div>
  )
}

export default Contact
