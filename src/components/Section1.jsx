import GridColumn from '@/layout/GridColumn'
import GridRow from '@/layout/GridRow'
import Section from '@/layout/Section'
import Heading1 from '@/typography/Heading1'
import Paragraph from '@/typography/Paragraph'
import React from 'react'
import Button from './Button'
import CustomButton from './CustomButton'
import Image from 'next/image'
import Heading2 from '@/typography/Heading2'
import { motion } from 'framer-motion'
import SlideUpText from '@/effects/SlideUpText'
import { Plane, Plus } from 'lucide-react'
import LandingVideo from './LandingVideo'
import hero from '../../public/smbassets/hero.jpg'
import Logo from './Logo'

function Section1({preLoaderOut}) {
 
  const MotionImage=motion(Image)
  return (
    <div className='relative w-full h-svh overflow-hidden bg-brand-secondary'>
      {/* fallback hero */}
      <div className='absolute inset-0'>
     <MotionImage transition={{duration:2.8,delay:0.4,ease:[1, 0.24, 0.80, 1]}} initial={{scale:1.3}} animate={{scale:preLoaderOut?1:1.3}} exit={{scale:1.3}}
  src={hero}
  fill
  className="object-cover w-full h-full object-[50%_40%]"
  alt=""
/>
     </div>
      <LandingVideo preLoaderOut={preLoaderOut} link={"/videos/hero.mp4"}/>
 <div className='absolute inset-0  w-full h-full bg-black/45'/> 
  <div class="custom-gradient pointer-events-none absolute left-0 top-0 z-30 h-full w-full animate-pan-overlay opacity-5">
     </div>
 <Section padding={false} className={'relative px-5 pb-5 pt-40 lg:pt-28 z-[1] h-full  w-full'} >
          <GridColumn gridLines className={'h-full'}>
            <div className='col-span-full lg:col-span-9 order-2 lg:order-1 flex justify-end flex-col'>
             <p 
    className={'uppercase mb-4 text-white text-[20px] leading-[20px] md:text-[40px] md:leading-[48px] lg:text-[54px] lg:leading-[48px] font-custom2 transition-all duration-200 ease-in-out'}
     text="A short journey into" >ENGINEERING · CONSTRUCTION · DEVELOPMENT</p>
           <h2 className={'text-display leading-[.9] text-left bg-red500 font-custom capitaliz text-brand-white mb-2 lg:mb-0'}>
          <SlideUpText className={""}  delay={0.082}  once={false}  preLoaderOut={preLoaderOut} gap='.2em'
           text={"WE BUILD WHAT LASTS."}/>
           {/* text={"Reclaim Your Strength With Expert Theraphy"}/> */}
           </h2>
           </div>
           {/* second part */}
          <div className='row col-start-2 col-span-5 bg-red-500 lg:col-span-3 order-1 lg:order-2 flex justify-end flex-col'>
            <p className={'text-para leading-[1.6]  font-body text-left mb-4 text-brand-white'}>
              <span className='bg-brand-accent  p-[4px] mr-1 rounded-lg font-custom'>SM&B Multiservice</span> 
              -We deliver integrated building, engineering and infrastructure solutions designed to create lasting value. Turning ambitious ideas into enduring results.
            </p>
            <div className='fle gap-4 justify-center items-center'>
              <Button className='w-fit' label={'Explore More'}/>
            </div>
          </div>
          
         </GridColumn>
        
      </Section>
     

    </div>
  )
}

export default Section1