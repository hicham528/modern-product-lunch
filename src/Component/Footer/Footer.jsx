import React from 'react'
import Man from "../../assets/Union.png"
function Footer() {
  return (
    <div className='flex flex-col gap-4 m-4 border-t-2 border-[#929292] pt-4'>
        <ul className='flex gap-4 lg:flex-row flex-col'>
            <li><a href="#" className=' capitalize font-semibold transition-colors hover:text-[#929292]'>Benefits</a></li>
            <li><a href="#" className=' capitalize font-semibold transition-colors hover:text-[#929292]'>Specifications</a></li>
            <li><a href="#" className=' capitalize font-semibold transition-colors hover:text-[#929292]'>How-to</a></li>
        </ul>
        <div className='flex justify-between items-end'>
            <img src={Man} alt="Man" className='h-[50px] w-[30px]'/>
            <p className='text-[#485C11]'>© Area.    2025</p>
            <p className='text-[#485C11]'>All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer
