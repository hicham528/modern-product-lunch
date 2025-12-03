import React from 'react';
import imgDesc from "../../assets/Ipad-desctop.png";
import iphoneImg from "../../assets/iPhone.png"
import BlurText from "./BlurText ";
import AnimatedContent from './AnimatedContent '
function HomePage() {
    const handleAnimationComplete = () => {
  console.log('Animation completed!');
};
  return (
    <div className="h-[100vh] w-full mt-24">
    
<BlurText
  text="browse everything"
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-6xl md:text-8xl lg:text-9xl capitalize font-bold text-center flex justify-center items-center"
/>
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
  <div className="relative w-full  flex justify-center items-center flex-col">
        <span className="bg-[#485C11] block w-[90%] h-[70%] rounded-3xl absolute bottom-0"></span>
        <img
          src={imgDesc}
          loading="lazy"
          className="w-[70%] z-[99] relative lg:block hidden"
          alt="imgDesc"
        />
            <img
          src={iphoneImg}
          loading="lazy"
          className="w-[70%] z-[99] relative lg:hidden block"
          alt="iphoneImg"
        />
      </div>
</AnimatedContent>
    
    </div>
  );
}

export default HomePage;
