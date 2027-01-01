import SlideUpText from '@/effects/SlideUpText'
import GridColumn from '@/layout/GridColumn'
import Section from '@/layout/Section'
import { useAnimate } from 'framer-motion'
import Image from 'next/image'
import React, { useRef } from 'react'

function Section2() {
  const data=[
    {
      name:'Construction of islamic Centre',
      location:'sokoto',
      client:'Future Leaders Model Educational Foundation 2019',
      src:'/smbassets/portfolio/ref01.jpeg',
      year:2019,
    },
    {
      name:'wistle tank',
      location:'abraham paul',
      client:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere architecto iure.',
      // src:'/smbassets/portfolio/siteimage.png',
      src:'/smbassets/portfolio/ref02.jpeg',
      year:2023,
    },{
      name:'Construction of Mosques',
      location:'abuja',
      client:'Qatar Charity Foundation',
      src:'/smbassets/portfolio/ref04.jpeg',
      year:2020,
    },
     {
      name:'Ongoing Construction of Central Multipurpose Laboratories',
      location:'University of Port harcourt, Rivers State.',
      client:'TETFUND',
      src:'/smbassets/portfolio/ongoing01.png',
      year:'PRESENT',
    }
     
  ]
  return (
    <div className='bg-brand-accent min-h-[50v '>
      <Section>

      <GridColumn gridLines className={"mb-20"}>
      <div className='mb-10 col-span-6'>
        <h2 className='font-custom leading-none text-brand-white uppercase text-heading1'>
          <SlideUpText delay={0.05} initialDelay={.1} once={false} gap='12px'
               text={"FEATURED"}/>
              
          </h2>
        <h2 className='ml-[100px] lg:ml-[200px] font-custom text-brand-white leading-none uppercase text-heading1'>
          <SlideUpText delay={0.05} initialDelay={.3} once={false} gap='12px'
               text={"WORKS"}/>
          {/* <span className='font-custom2 opacity-[.4]'>(04)</span> */}
          </h2>
      </div>
      <div className='col-start-3 col-span-4 lg:col-span-6 lg:col-start-7 row-start-2'>
        <div className='text-brand-white font-body text-para'>

          <SlideUpText delay={0.002} initialDelay={.2} once={false} gap='10px'
               text={"Turning Expertise Into Tangible Results. Our experience spans residential developments, institutional facilities, commercial construction and infrastructure-related projects. Every project represents an opportunity to apply our expertise, strengthen partnerships and deliver lasting value."}/>
          </div>
      </div>

      </GridColumn>
      <Double projects={[data[0],data[1]]}/>
      <Double projects={[data[2],data[3]]} reverse={true}/>
      </Section>

    </div>
  )
}

export default Section2


const Double=({reverse,projects})=>{
    const [scope, animate] = useAnimate();
     const ease = [0.9, 0, 0.1, 1];
  
  const manageMouseMove=(e)=>{
   const {clientX}=e
   const xPercent= (clientX/innerWidth) *100
    // console.log(xPercent*0.33)
    
    // firstImage.current.style.width= 66.66 - (xPercent *0.33)+ '%'
    // secondImage.current.style.width= 33.33 + (xPercent *0.33)+ '%'
      animate(
      firstImage.current,
      { width: reverse?33.33 + (xPercent *0.33)+ '%':66.66 - (xPercent *0.33)+ '%' },
      { duration: 0.3,ease:'easeOut' }
    );
      animate(
      secondImage.current,
      { width: reverse?66.66 - (xPercent *0.33)+ '%' :33.33 + (xPercent *0.33)+ '%' },
      { duration: 0.3,ease:'easeOut' }


    );
  }
 
  const firstImage= useRef(null)
  const secondImage= useRef(null)
  return (
    <div ref={scope}  onMouseMove={manageMouseMove}  className={`${reverse?'lg:flex-row-reverse':''} gap-3 flex flex-col lg:flex-row  min-h-[85vh]  lg:h-[48vw]`}>
      <div ref={firstImage} className='w-[66.66%] bg-pink600 self-start lg:self-start justify-start lg:justify-start'>
      <div className='relative pb-[66.66%]'>
           <Image fill={true} className='object-cover' src={projects[0].src}/>
        </div>
      <div className='mt-3'>
        <p className='font-custom text-white text-para font-bold'>{projects[0].name}</p>
        <p className='text-white opacity-55 text-[1em] font-body my-2 '>{projects[0].client}</p>
        <p className='lg:w-[80%] text-balance text-[1em] font-body text-white mb-2'>{projects[0].description}</p>
        <p className='text-white opacity-55 text-[1em] font-body '>{projects[0].year}</p>
      </div>
      </div> 
       <div ref={secondImage} className='w-[33.33%] bg-pink600 self-end lg:self-start justify-end lg:justify-start'>
      <div className='relative pb-[66.66%]'>
           <Image fill={true} className='object-cover' src={projects[1].src}/>
      </div>
      <div className='mt-3'>
        <p className='font-custom text-white text-para font-bold'>{projects[1].name}</p>
        <p className='text-white opacity-55 text-[1em] font-body my-2 '>{projects[1].client}</p>
        <p className='lg:w-[80%] text-balance text-[1em] font-body text-white mb-2'>{projects[1].description}</p>
        <p className='text-white opacity-55 text-[1em] font-body '>{projects[1].year}</p>
      </div>
      </div> 
       
    </div>
  )
}