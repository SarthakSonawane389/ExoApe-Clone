import React, { useEffect, useRef } from 'react'
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";


function Playreel() {
  
  const parent =useRef(null);
  const videodiv = useRef(null);
  const play = useRef(null);
  const reel = useRef(null);
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  var tl = gsap.timeline({
      scrollTrigger: {
      trigger: parent.current,
      top: "0 0", // 
      scrub: 2,
      pin: true,
     
    },
  })
  tl
  .to(videodiv.current, {
  
    width: "105%",
    height: "120%",
    ease: [0.77, 0, 0.175, 1], // use as array, not string
  },'a')
  .to(play.current,{
    x: "100%",
    scale:1.2,
    ease: [0.77, 0, 0.175, 1],
  },'a')
  .to(reel.current,{
    x: "-100%",
    scale:1.2,
    ease: [0.77, 0, 0.175, 1],
  },'a')
}, []);

  return (
    <div ref={parent} className='w-full h-screen overflow-hidden relative  bg-black'>
        <div ref={videodiv} className='w-40 sm:w-96 overflow-hidden aspect-video bg-red-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
        <video autoPlay loop muted className='w-full h-full absolute scale-[1.2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' src="video5.mp4"></video>
        </div>
      <div className="overlay absolute w-full h-full flex flex-col justify-between py-20 text-white">
        <div className='w-full flex items-center justify-center gap-3 '>
            <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4" data-v-669b4a84=""><path d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z" fill="currentColor" data-v-669b4a84=""></path></svg>
            <h3 className='text-sm'>Work in Motion</h3>
        </div>
        <h1 className='w-full flex justify-center gap-20 sm:gap-96 items-center'>
        <div ref={play} className='text-4xl sm:text-8xl font-light gap-32'>Play</div>
        <div ref={reel} className='text-4xl sm:text-8xl font-light gap-32'>Reel</div>
        </h1>
        <p className='text-center px-10 text-xs'>Our work is best experienced in motion.Don't forget to put on your headphones.</p>
      </div>
      
    </div>
  )
}

export default Playreel
