import GridColumn from '@/layout/GridColumn'
import Section from '@/layout/Section'
import { useScroll, useTransform,motion, useSpring } from 'framer-motion'
import Image from 'next/image'
import React, { useRef } from 'react'

function Values() {
  const cont=useRef(null)
  const {scrollYProgress} =useScroll({target:cont,offset:['start start','end end']})
  const bb= useSpring(scrollYProgress,{stiffness:120,damping:20,mass:0.9})
  const trans= useTransform(bb,[0,1],[1.5,1])
const   motionImage= motion(Image)
  return (
    <div ref={cont}  className='relative  in-h-svh  [clip-path:polygon(0%_0%,_100%_0%,_100%_100%,_0%_100%)]'>
               <div  className='sticky overflow-hidden top-[0%] [clip-path:polygon(0%_0%,_100%_0%,_100%_100%,_0%_100%)] w-full h-svh'>
               {/* <h2 className='relative z-50 top-0  bg-slate-500 p-10'>
hello world
               </h2> */}
               <div className='absolute z-50 top-0  bg-black/55 w-full h-full'/>
               <motion.img style={{scale:trans}} className='object-cover h-full w-full' src={'/images/physio06.png'} fill={true}/>
              </div>
                   <div className='z-10 relative h-svh flex flex-col items-center justify-center'>
                    <h2 className='text-heading1 font-bold text-white font-custom capitalize'>
                      play
                    </h2>
                    <p  className='text-para text-white font-body text-center max-w-[30em] '>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero eius quos temporibus laborum aliquam molestias est! Velit veritatis id dolorem.
                    </p>
                   </div>
                    <div className='z-10 relative h-svh flex flex-col items-center justify-center'>
                    <h2 className='text-heading1 font-bold text-white font-custom capitalize'>
                      believe
                    </h2>
                    <p  className='text-para text-white font-body text-center max-w-[30em] '>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero eius quos temporibus laborum aliquam molestias est! Velit veritatis id dolorem.
                    </p>
                   </div>
                    <div className='z-10 relative h-svh flex flex-col items-center justify-center'>
                    <h2 className='text-heading1 font-bold text-white font-custom capitalize'>
                     confidence
                    </h2>
                    <p  className='text-para text-white font-body text-center max-w-[30em] '>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero eius quos temporibus laborum aliquam molestias est! Velit veritatis id dolorem.
                    </p>
                   </div>
                   
                  
                  
      
    </div>
  )
}

export default Values
