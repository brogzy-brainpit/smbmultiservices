import { Umbrella } from 'lucide-react'
import Link from 'next/link'
import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'


function Logo({preLoaderOut=null,width='100%'}) {
  const svgRef=useRef(null)
  const inView= useInView(svgRef,{once:false})
    const svgSlide={
    initial:{}
,
     enter:{
       // clipPath:'inset(0 0 0 0)',
      transition: {
        duration:1,
        delayChildren:0.2, // 👈 wait before starting
        staggerChildren:0.09,  
            // 👈 delay between items
      },
    },
    exit:{},
  }
  const pathSlide={
    initial:(i)=>({
      y:70,
      opacity:0,
      clipPath: i==1?'inset(0 0 100% 0)':'inset(100% 0 0 0)',

    }),
     enter:(i)=>({
      y:0,
      opacity:1,
      clipPath:'inset(0 0 0 0)',
      transition:{ type: "spring",
        stiffness:120,
        damping:17,
        ease:[0.76, 0, 0.24, 1]
      },
    }),
    exit:(i)=>({
        y:70,
      opacity:0,
      clipPath: i==1?'inset(0 0 100% 0)':'inset(100% 0 0 0)',
    }),
  }
  return (
     <div>
       <motion.div className='font-custom flex  uppercase' ref={svgRef} variants={svgSlide} initial='initial' exit='exit' animate={inView?'enter':'initial'} width={width} viewBox="0 0 651 105" fill="none" xmlns="http://www.w3.org/2000/svg">
<motion.p variants={pathSlide} > s</motion.p>
<motion.p variants={pathSlide} > m</motion.p>
<motion.p variants={pathSlide} > &</motion.p>
<motion.p variants={pathSlide} > b</motion.p>
</motion.div>
     </div>

  )
}

export default Logo