import Magnetic from '@/common/Magnetic'
import { AArrowDown, ArrowBigRight, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function Button({label,bgColor='',className='',link='/'}) {
  return (
    <Magnetic>
    <Link href={link} className={` ${className} max-h-14 flex items-center  justify-between cursor-pointer capitalize font-custom font-light rounded-full bg-brand-white shadow-xl text-black py- p-[6px] min-w-[10em]`}>
        <span className='ml h-full'>
        {label}

        </span>
      <div className='ml-2 w-10 h-10 flex justify-center items-center rounded-full bg-brand-accent text-white'>
<ArrowRight className='w-[50%]'/>
      </div>
        </Link>
    </Magnetic>
  )
}

export default Button