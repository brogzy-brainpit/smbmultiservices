import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import React, { useRef } from 'react'

function ParallaxImage({src,y='-70px'}) {
      const track=useRef(null)
     const {scrollYProgress}= useScroll({target:track,offset:['start end','end start']})

   const imageY= useSpring(useTransform(scrollYProgress,[0,1],['20%', '0%']),{stiffness:150,damping:20,mass:.1})
   const MotionImage=motion(Image)
  return (
      <div ref={track} className='w-full h-full  relativ '>
    <MotionImage style={{y:imageY,scale:1.4}}
             className="object-cover w-full h-full  object-[50%_40%]" 
             src={src} 
             fill={true}/>

             </div>
  )
}

export default ParallaxImage