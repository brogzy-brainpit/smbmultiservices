import React from 'react'
import CountUp from 'react-countup';


function OurNumbers() {
  return (
    <div className='w-full'>
{/* <div className=' flex flex-3 font-custom text-footer pb-6 text-neutral-900'>
  Our Numbers Do the Talking for Us
</div> */}

     <div className='flex-1'>
       <div className=' px-2 breaker flex flex-col  w-full bged-400 justify-center items-center gap-0' >
<div className='breaker-chil flex w-full justify-betwee'>
  <div className='bg-green-30 p-2 border  border-b-0 border-neutral-900 flex justify-center items-center flex-col flex-1'>
 <h2 className='font-custom text-heading1 text-neutral-900'>
 {/* <CountUp className='text-heading1' decimal={0} end={2009}  delay={3000}  duration={1} /> */}
 2009
  </h2>
 <p className='text-par font-normal text-neutral-900'>Year Established</p>
</div>
<div className='bg-green-30 p-2 border border-b-0 border-l-0 border-neutral-900 flex justify-center items-center flex-col'>
<h2 className='font-custom text-heading text-neutral-900 '>
 <CountUp className='text-heading1' end={30} decimals={0} suffix="+" delay={3000} enableScrollSpy  duration={2} />
  </h2>
 <p className='text-par font-normal text-neutral-900'>Years of Combined Senior Management Experience</p>
</div>
</div>


<div className='breaker-chil flex w-full justify-between'>
  <div className='bg-green-30 p-2 border border-r-0 border-neutral-900 flex justify-center items-center flex-col'>
 <h2 className='font-custom text-heading text-neutral-900'>
 <CountUp className='text-heading1' end={9} decimals={0} suffix="+" delay={3000} enableScrollSpy  duration={2} />
  </h2>
 <p className='text-par font-normal text-neutral-900'>Featured Client Organisations</p>
</div>
<div className='bg-green-30 p-2 border border-neutral-900 flex justify-center items-center flex-col flex-1'>
<h2 className='font-custom text-heading text-neutral-900'>
 <CountUp className='text-heading1' end={3}  suffix="" delay={3000} enableScrollSpy  duration={2} />
  </h2>
 <p className='text-par font-normal text-neutral-900'>Core Service Divisions</p>
</div>
</div>
      </div>

     </div>

    </div>
  )
}

export default OurNumbers