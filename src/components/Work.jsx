import React, { useState } from 'react'
import { motion } from 'framer-motion'

function Work() {
    const [elems,setelems]=useState([ 
        {heading:"Pixelflakes",subHeading:"Architectural Marketing Agency",image:"https://a.storyblok.com/f/133769/2409x3000/cfd16e1a58/cambium-carbon-hero.jpg/m/1300x1619/filters:quality(90)",video:"video2.mp4"},
        {heading:"Rino & Pelle",subHeading:"Efforless chic lifestyle",image:"https://a.storyblok.com/f/133769/2409x3000/c155d3e27e/amaterasu-hero.jpg/m/1300x1619/filters:quality(90)",video:"video1.mp4"},
        {heading:"Cambium",subHeading:"Pioneering Sustainable Solutions",image:"https://a.storyblok.com/f/133769/2400x2990/540fb12941/columbia-pictures-thumbnail.jpg/m/1100x1370/filters:quality(90)",video:"video3.mp4"},
    
        {heading:"Pixelflakes",subHeading:"Architectural Marketing Agency",image:"https://a.storyblok.com/f/133769/2409x3000/cfd16e1a58/cambium-carbon-hero.jpg/m/1300x1619/filters:quality(90)",video:"video4.mp4"},
            
          
    ])
  return (
    <div className='w-full relative'>
       <div className='max-w-screen-2xl mx-auto py-20 px-5 sm:px-10'>
           <div className="featured flex gap-3">
            <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4" data-v-669b4a84=""><path d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z" fill="currentColor" data-v-669b4a84=""></path></svg>
            <h3 className='capitalize'>featured projects</h3>
             </div>

            <h1 className='text-6xl sm:text-[13rem] sm:leading-none sm:tracking-tight overflow-hidden  my-5'>
             <motion.span 
             initial ={{rotate:90,y:"40%",opacity:0}} 
             whileInView={{rotate:0,y:0,opacity:1}} 
             transition={{ease:[0.22,1,0.36,1],duration:0.8}}
             viewport={{once:true}}
             className='inline-block origin-left'> Work </motion.span>
              </h1>
            <p className='leading-2 text-md'>Highlights of cases that we passionately built with forward-thinking clients and friends over the years.</p>
            <div className='elems mt-10 sm:flex sm:flex-wrap sm:gap-5'>
                {elems.map((items,index)=>{
                  return   <div className="elem w-full sm:w-[48%] mt-10 ">
                    <div className='video w-full h-[104vw] sm:h-[50vw] relative overflow-hidden'>
                        <motion.img 
                        initial={{opacity:1}}
                        whileHover={{opacity:0}}
                         dat-scroll data-scroll-speed="-.5"
                          className='hidden sm:absolute sm:z-[2] sm:top-0 sm:left-0 sm:block w-full h-full object-cover' 
                          src={items.image} alt="" />
                        <video autoPlay muted loop className='block relative z-[1]  w-full  h-full scale-[1.3] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' src={items.video}></video> 
                    </div>
                
                <div className="mt-4">
                    <h3>{items.heading}</h3>
                    <h3 className='capitalize opacity-40'>{items.subHeading}</h3>
                    </div> 
                </div>
                })}
               
            </div>
            
          
           
       </div>
    </div>
  )
}

export default Work
