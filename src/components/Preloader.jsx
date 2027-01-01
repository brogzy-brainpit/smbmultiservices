import React, { useRef } from 'react'
import {motion, useInView} from 'framer-motion'
import { Palmtree, Plane, PlaneIcon, PlaneLanding, PlaneLandingIcon, Umbrella } from 'lucide-react'

function Preloader() {
  const svgRef=useRef(null)
  const inView= useInView(svgRef,{once:false})
    const columns={
    initial:{}
,
     enter:{
       // clipPath:'inset(0 0 0 0)',
      transition: {
        duration:1,
        delayChildren:0.2, // 👈 wait before starting
        // staggerDelay:1,  
        staggerChildren:0.09,  
            // 👈 delay between items
      },
    },
    exit:{
       transition: {
        duration:2,
        delayChildren:0.2, // 👈 wait before starting
        // staggerDelay:1,  
        staggerChildren:0.04,  
        // staggerChildren:0.1,  
            // 👈 delay between items
      },
    },
  }
  const oneColumn={
    initial:(i)=>({
      // y:100,
      // opacity:0,
      // clipPath: 'inset(0 0 0 0)',
      scaleX: 1,
      transformOrign:'left',

    }),
     enter:(i)=>({
      // y:0,
      // opacity:1,
      // clipPath:'inset(0 0 0 0)',
          scaleX: 1,
          transformOrign:'left',
      transition:{ type: "spring",
        stiffness:120,
        damping:17,
        ease:[0.76, 0, 0.24, 1]
      },
    }),
    exit:(i)=>({
        // y:-100,
      // opacity:0,
      // clipPath: 'inset(0 0 0 100%)',
           scaleX: 0,
           transformOrign:'left',
        transition:{ 
          // duration:3,
        //   type: "spring",
        // stiffness:120,
        // damping:10,
        // mass:0.1,
        // ease:[0.76, 0, 0.24, 1]
      },
    }),
  }
  const as=[1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6,7,8,9,0,]
  return (
     <div className='fixed top left-0 w-full h-full bg-purple600 z-preloader'>
       <motion.div className='flex gap-0 w-full h-full' ref={svgRef} variants={columns} initial='initial' exit='exit' animate={inView?'enter':'initial'}>
   {as.map(()=>{
    return (
      <motion.div className='w-[10%] bg-white h-full origin-right ' variants={oneColumn}>
        {/* dd */}
      </motion.div>
    )
   })}
</motion.div>
     </div>

  )
}


export default Preloader



































