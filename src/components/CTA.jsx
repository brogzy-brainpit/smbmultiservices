import SlideUpText from '@/effects/SlideUpText'
import GridColumn from '@/layout/GridColumn'
import Section from '@/layout/Section'
import Image from 'next/image'
import React, { useRef } from 'react'
import {motion, useInView, useScroll, useTransform} from 'framer-motion'
import ParallaxImage from './ParallaxImage'
import { useMediaQuery } from "react-responsive";
import MouseTrail from '@/effects/MouseTrail'
import MatterJS from './MatterJS'
import Button from './Button'


function CTA() {
    const target= useRef(null)
 const inView= useInView(target,{once:true})
 
  return (
    <div ref={target} className='h-svh'>
    <MatterJS inView={inView}>

       {/* <MouseTrail> */}
        <section className="relative grid h-full place-content-center bg-white text-black dark:bg-black dark:text-neutral-200 antialiased">
        <GridColumn>
            <div className='col-span-full lg:col-span-8 col-start-1 lg:col-start-3'>

        <h2 className="flex text-center leading-[.9] font-custom justify-center items-center gap-2 text-display  font-extrabold uppercase tracking-wide transition-colors duration-500">
          {/* <Copy trigger={preLoaderOut} text={'hover me '}></Copy> */}
          <SlideUpText center delay={0.05} initialDelay={.1} once={false} gap='12px'
               text={"GOT A PROJECT IN MIND?"}/>
        </h2>
        <div className='flex gap-4 flex-col mt-7 items-center justify-center'>
          <p className='text-para font-body max-w-[40em] text-center '>
            Whether you're planning a new development, seeking engineering expertise or looking for a reliable contracting partner, SM&B is ready to explore how we can work together.

Let's turn your next project into something that lasts.
          </p>
        <Button link='/contact' label={"lets talk"} bgColor='#297194' className='bg-brand-accent'/>
        </div>
            </div>
        </GridColumn>

        <style jsx>{`
          @keyframes pulse {
            0% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.1);
            }
            100% {
              transform: scale(1);
            }
          }
          .animate-pulse-once {
            animation: pulse 0.5s ease-in-out;
          }
        `}</style> 
      </section>
      {/* </MouseTrail>  */}
    </MatterJS>
    </div>
  )
}

export default CTA