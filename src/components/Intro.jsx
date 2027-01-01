import InfiniteScrollX from '@/effects/InfiniteScrollX'
import SlideUpText from '@/effects/SlideUpText'
import React, { useRef } from 'react'
import globe from '../../public/smbassets/map.svg';
import { motion, useScroll, useTransform} from 'framer-motion';
import Section from '@/layout/Section';
import GridColumn from '@/layout/GridColumn';
import OurNumbers from './OurNumbers';


function Intro() {
   const globeRef = useRef();
    const { scrollYProgress } = useScroll({
      target: globeRef,
      offset: ['start end', 'end start']
    })
    const scale = useTransform(scrollYProgress, [0, 1], [0.2, 1.3])
  return (
  <div ref={globeRef} className="relative w-full min-h-screen pt-[2vh] overflow-clip">
  <motion.div
    style={{ scale}}
    className="bg-slate-400   "
  >
    <img src={globe.src} className="mx-auto opacity-[.4] absolute left-1/2 top-[40vh] -translate-x-1/2 object-cove w-[400px]" alt="Globe" />
  </motion.div>

 <div className='w-full bg-[#8fb355 p-4 '>
     <InfiniteScrollX className={'font-custom pr-[50px] text-[68px] leading-[58px] md:text-[120px] md:leading-[78px] lg:text-[154px] lg:leading-[118px] uppercase'} text={'Building Today. Engineering Tomorrow - '}/>
 </div>
<Section className={"w-full"}>
    <GridColumn>
<div className='col-span-full lg:col-span-6 bg-red-0'>
  <h2 className='text-heading1 leading-[.9] capitalize font-extrabold font-custom text-brand-background-dark '>
              <SlideUpText delay={0.05} initialDelay={.1} once={false} gap='12px'
               text={"About Us"}/>
              </h2>
    <h4 className='font-custom2 mb-12 text-[28px] text-brand-accent uppercase'>
      [ A short introduction ]
      </h4>

      <div className='w-full flex items-start gap-8 flex-col py-8'>
  <h4 className='font-body text-para leading-[1.2] w-10/12'>
      <SlideUpText margin='-180px' once={true} gap='4px' center={false} duration={0.4} delay={0.002} className="text-[#C9FD74] capitalize font-normal text-[18px] leading-normal inline-flex overflow-hidden" 
     text={"More Than Construction. A Commitment to Lasting Value."}/> 
    </h4>
    <h4 className='font-body text-para leading-[1.2] w-10/12'>
      <SlideUpText initialDelay={.2} margin='-180px' once={true} gap='4px' center={false} duration={0.4} delay={0.002} className="text-[#C9FD74] capitalize font-normal text-[18px] leading-normal inline-flex overflow-hidden" 
     text={"SM&B Multi Services Ltd is an indigenous Nigerian engineering and general contracting company delivering building solutions, engineering services and value-added support across diverse sectors."}/> 
    </h4>
    <h4 className='font-body text-para leading-[1.2] w-10/12'>
      <SlideUpText initialDelay={.3} margin='-180px' once={true}
       gap='4px' center={false} duration={0.4} delay={0.002} className="text-[#C9FD74] capitalize font-normal text-[18px] leading-normal inline-flex overflow-hidden" 
     text={"Incorporated in 2009, we bring together experienced professionals, strategic industry partnerships and a client-focused approach to every engagement."}/> 
    </h4>
  </div>
  </div>


  <div className='col-span-full lg:col-span-6 flex items-start gap-8 flex-col px-4 py-8'>
 <OurNumbers/>
  </div>

    </GridColumn>
</Section>

</div>
  )
}

export default Intro