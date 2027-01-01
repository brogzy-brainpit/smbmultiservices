import SlideUpText from '@/effects/SlideUpText'
import GridColumn from '@/layout/GridColumn'
import Section from '@/layout/Section'
import Image from 'next/image'
import React from 'react'

function StayWithUs() {
  return (
    <div>
      <Section>
        <GridColumn>
          <div className='col-span-8 mb-10 bgslate-600'>
            <h2 className='text-heading1 leading-[.9] capitalize font-extrabold font-custom text-brand-background-dark '>
              <SlideUpText delay={0.05} initialDelay={.1} once={false} gap='12px' text={"our Team"}/>
              </h2>
              <h4 className='font-custom2 mb-12 text-[28px] text-brand-accent uppercase'>
      [The Engine Boys ]
      </h4>
            <h2 className='text-para leading-[1.2] text-balance font-body text-brand-background-dark '>
          <SlideUpText delay={0.002} initialDelay={.2} once={false} gap='10px' text={"Behind every successful project is a team of people who understand what it takes to deliver. At SM&B Multi Services Ltd, our leadership brings together experience across construction, property development and supply chain strategy, supported by a wider network of skilled professionals and strategic partners."}/>
              
          </h2>
          </div>
        </GridColumn>
         <GridColumn className={'my-10'}>
          <div className='col-span-full grid  gap-3 grid-cols-12'>
            <div className='self-end lg:self-start relative col-span-3 pb-[66.66%] rounded-xl overflow-clip'>
            <Image className='object-cover' src={'/smbassets/portfolio/teamonwork.png'} fill={true}/>
           </div>
           <div className=' relative col-span-6 pb-[66.66%] rounded-xl shadow-xl shadow-black/30 overflow-clip'>
            <Image className='object-cover' src={'/smbassets/portfolio/teamonwork02.png'} fill={true}/>
           </div>
            <div className='lg:self-end self-start relative col-span-8 col-start-4 lg:col-span-3 pb[66.66%] rounded-xl overflow-clip'>
            {/* <Image className='object-cover' src={'/images/service01.png'} fill={true}/> */}
            {/* hello */}
            <h2 className='  mt-6 text-[1.2em] leading-[1.2] text-balance font-body text-brand-background-dark '>
          <SlideUpText delay={0.002} initialDelay={.1} once={false} gap='8px' text={"With over 30 years of combined senior management experience, we bring the knowledge, collaboration and commitment needed to turn complex requirements into lasting solutions."}/>
          
          </h2>
           </div>
           
          </div>
        </GridColumn>
      </Section>
    </div>
  )
}

export default StayWithUs