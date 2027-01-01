import SlideUpText from '@/effects/SlideUpText'
import GridColumn from '@/layout/GridColumn'
import Section from '@/layout/Section'
import Image from 'next/image'
import React, { useRef } from 'react'
import {motion, useScroll, useTransform} from 'framer-motion'
import ParallaxImage from './ParallaxImage'
import { useMediaQuery } from "react-responsive";


function AboutUs() {
  const track=useRef(null)
  const isTabletOrMobile = useMediaQuery({ query: '(max-width: 1224px)' })

  // const {scrollYProgress}= useScroll({target:track,offset:['start end','start start']})
  const {scrollYProgress}= useScroll({target:track,offset:['start center','start start']})
 const y= useTransform(scrollYProgress,[0,1],['0%', '100%'])
 
 
  return (
    <div className='hsvh'>
      <Section >
        <GridColumn>
          <div className='col-span-8 bgslate-600'>
            <h2 className='text-heading1 capitalize font-extrabold font-custom text-brand-background-dark '>
          <SlideUpText delay={0.05} initialDelay={.1} once={false} gap='12px' text={"about us"}/>

            </h2>
            <h2 className='text-heading3 text-balance font-body text-brand-background-dark '>
          <SlideUpText delay={0.002} 
          initialDelay={.2} once={false} gap='.4em'
           text={"A cutting-edge physiotheraphy sanctuary, crafted for atheletes, adventurers, and active spirits seeking to restore strength, overcome pain, and unlock their full physical potential."}/>
              
          </h2>
          </div>
        </GridColumn>
         <GridColumn className={'my-10'}>
          <div ref={track} className='col-span-full grid  gap-3 grid-cols-12'>
           <div className=' relative col-span-10 lg:col-span-8 pb-[66.66%]   rounded-xl shadow-xl shadow-black/30 overflow-clip'>
          
           <ParallaxImage  src={'/images/physio04.jpg'} />
           </div>
            <motion.div  style={{y:isTabletOrMobile?'0%':y}} className=' self-end lg:self-start relative col-span-8 lg:col-span-4 pb-[66.66%] rounded-xl overflow-clip'>
            {/* <MotionImage style={{y:parallaxImage,scale:1.4}} className='object-cover' src={'/images/008.png'} fill={true}/> */}
           <ParallaxImage  src={'/images/physio01.jpg'} />
            
           </motion.div>
           
          </div>
        </GridColumn>
      </Section>
    </div>
  )
}

export default AboutUs