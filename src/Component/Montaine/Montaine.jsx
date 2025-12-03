import React from 'react'
import MontaineImg from "../../assets/Hero-Imagemontaine.png"
import MontaineImgPhone from "../../assets/Hero-Imagemontaine-2.png"
import AnimatedContent from './AnimatedContent'
function Montaine() {
    return (
        <div className='flex justify-center items-center p-8'>
            <AnimatedContent
                distance={150}
                direction="horizontal"
                reverse={false}
                duration={1.2}
                ease="bounce.out"
                initialOpacity={0.2}
                animateOpacity
                scale={1.1}
                threshold={0.2}
                delay={0.3}
            >
                <img src={MontaineImg} alt="MontaineImg" className='lg:block hidden' />
                <img src={MontaineImgPhone} alt="MontaineImgPhone" className='lg:hidden block' />
            </AnimatedContent>

        </div>
    )
}

export default Montaine
