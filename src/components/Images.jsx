import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'
import {ScrollTrigger} from "gsap/all";
import { Linear } from 'gsap';


function Images() {
  const first =useRef(null);
  const third =useRef(null);
  const parent =useRef(null);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({
      scrollTrigger:{
        trigger:parent.current,
        start:"0 90%",
        scrub:1
      }
    })
    tl
    .to(first.current,{
      x:"40%",
      ease:Linear
    },'a')
     .to(third.current,{
      x:"-40%",
      ease:Linear
    },'a')
  
  })
  return (
    <div ref={parent} className='w-full h-[70vh] sm:h-[100vh] bg-white flex items-center justify-center overflow-hidden'>
      <div className='w-[40%] sm:w-[20%] sm:h-[70%] h-1/2 relative'>
      <div className='absolute w-20 sm:w-40 sm:h-[15rem] h-[7rem] -right-1/3 top-6'>
      <img ref={first} src="https://a.storyblok.com/f/133769/348x494/21becfd449/home-news-3.jpg/m/1200x1703/filters:quality(90)" alt="" />
      </div>
      <div className='absolute w-[8rem] sm:w-[20rem] aspect-video -left-1/2 sm:-left-2/3 top-[18%] '>
      <video  autoPlay loop muted className='w-full h-full absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2' src="imagevid1.mp4"></video>
      
      </div>
      <div className='absolute w-[6rem] sm:w-[17rem]  aspect-video -left-[50%] bottom-10'>
        <img ref={third} className='w-full h-full absolute top-1/2 left-[35%] sm:left-[46%]  -translate-x-1/2  ' src="https://a.storyblok.com/f/133769/758x508/8a1ff60d00/home-news-4.jpg/m/1200x804/filters:quality(90)" alt="" />
      </div>
      <div className='absolute w-[9rem] sm:w-[17rem] aspect-[1.5/1] -right-[70%] sm:-right-[50%] -bottom-[37%] sm:-bottom-[20%]'>
      <video   autoPlay loop muted className='w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' src="https://a.storyblok.com/f/133769/x/88b4bf7989/news-rino-pelle.mp4"></video>
      </div>
      <img className='w-full h-full object-cover' src="https://a.storyblok.com/f/133769/748x1278/5784aa7150/home-news-1.jpg/m/1200x2050/filters:quality(90)" alt="" /> 
      </div>
    </div>
  )
}

export default Images
