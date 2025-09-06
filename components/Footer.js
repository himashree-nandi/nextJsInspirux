"use client";

import Image from 'next/image'
// import Logo from './Logo'
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const boxRef = useRef(null);
      useEffect(()=>{
      gsap.from(boxRef.current,{
        x: 500,
        duration: 2,
        ease:"elastic.inOut",
        scrollTrigger:{
          trigger: boxRef.current,
          scroller:"body",
          markers:true,
          start:"top 85%"
        }
      });
  })
  return (
    
    <>
    <div className="min-h-screen relative">
</div>
     <footer className="  pb-0 px-0 overflow-hidden w-full relative"
>
    <div className=' container pl-3 max-[1030px]:gap-[70px]'>
      <div className='order-none z-auto float-none flex-shrink block m-0 relative overflow-visible box-border h-12 p-0 w-[375px] max-[1030px]:w-full max-[1030px]:pl-5'>
    <div className="mt-7 translate-x-0 translate-y-0 rotate-0 scale-100 inset-0 left-0 m-0 max-w-[375px] w-[375px] max-h-[51px] h-[51px] px-0 pt-0 pb-0 pl-[20px]"
>

  <p className=' block'>DROP US A LINE, AND WE’LL GET IN TOUCH!</p>
  <a href='https://cal.com/inspirux/intro?user=inspirux' className=' box-border underline font-bold '>
             SCHEDULE A CALL</a>
    </div>
  </div>
  <div>
       <div className='flex flex-row justify-between flex-wrap items-center pl-10 sm:gap-[20px] mt-10 text-[15px] max-[600px]:justify-start max-[1030px]:pr-5 max-[1030px]:w-full max-[1030px]:pl-'>
                <a href='#'>
                <div
                //  className="hover:text-green-400 cursor-pointer"
                className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" 
                >DRIBBLE</div>

            </a>
             <a href='#'>
                <div className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >BEHANCE</div>

            </a>
             <a href='#'>
                <div  className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full">
                  LINKEDIN</div>

            </a><a href='#'>
                <div className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" 
                >INSTAGRAM</div>

            </a>
                <a href="#">
                  <div className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" 
               >FACEBOOK</div>
                </a>
                <a href="#">
                  <div className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" 
               >YOUTUBE</div>
                </a>
            </div>
            <br/>
            <br/>
            <a href='mailto:hello@inspirux.com' 
            className=' relative flex items-start text-7xl md:text-5xl sm:text-[5px] mb-10 max-[1030px]:pr-5 max-[1030px]:gap-[2vw] max-[600px]:pb-[5px] max-[600px]:text-xl border-b border-[#3a3a3a]   '   >         
              
              <span>HELLO@INSPIRUX.COM</span>

                <div href="#" className="m-2 ">
            <Image src={"/footerArrow2.png"} width={40} height={10} alt="" className='object-cover w-[2.4vw] h-auto transition-all duration-[800ms] ease-[cubic-bezier(.19,1,.22,1)]  hover:rotate-[80deg]'/>
            </div>
            </a>
            <div className=' flex flex-row justify-around my-10 max-[600px]:grid max-[600px]:gap-[30px]'>
             <ul className='flex-col max-[600px]:gap-[10px] w-full flex gap-[15px]'>
              <li><a href='#' className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >+447463615117</a></li>
              <li><a >LYTCHETT HOUSE, 13 FREELAND</a></li>
              <li><a>PARK, WARHAM ROAD, POOLE</a></li>
              <li><a>DORSET, BH16 6FA</a></li>

             </ul>
             <ul className='flex-col max-[600px]:gap-[10px] w-full flex gap-[15px]'>
              <li><a href='#'className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >WORKS</a></li>
             <li><a href='#' className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >EXPERTISE</a></li>
              <li><a href='#'className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >ABOUT</a></li>
              <li><a href='#' className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >INSIGHTS</a></li>

             </ul><ul className='flex-col max-[600px]:gap-[10px] w-full flex gap-[15px]'>
              <li><a href='#' className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >CHEERS</a></li>
              <li><a href='#' className="relative inline-block before:content-[''] before:absolute before:bottom-[-1px] before:h-[1px] before:w-0 before:bg-white before:rounded-fullish before:transition-all before:duration-400 hover:before:w-full" >CONTACT</a></li>
             </ul>
            </div>
            <div className='flex justify-between pr-10 max-[1030px]:pr-5 max-[600px]:flex-col-reverse max-[600px]:gap-2.5 my-8'>
              <p className='text-[#4c4c4c] text-[17px] leading-[120%] tracking-[0.5px] max-[1240px]:text-[10px] m-0'>© ALL RIGHTS RESERVED, INSPIRUX 2024</p>
              <p className='text-[#4c4c4c] text-[17px] leading-[120%] tracking-[0.5px] max-[1240px]:text-[10px] m-0'>LET'S MAKE YOUR IDEAS TO LIFE ❤️</p>
            </div>
       </div>
       </div>
   {/* <Logo/> */}
   <div 
      className="w-full overflow-hidden bg-[#b3ec11] h-[40vh] relative max-[1030px]:max-h-[250px]  text-center items-center bg-fixed">
      <h1  ref={boxRef} className='font-extrabold text-black text-center w-auto lg:text-[300px] md:text-10xl text-8xl lg:mt-[1vw] md:mt[5vw] mt-8vw'>inspirux</h1>
   </div>
    </footer>
    </>
  )
}
