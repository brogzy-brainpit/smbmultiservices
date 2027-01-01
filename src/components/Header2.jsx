
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import logo from "../../public/images/logo.svg"
import Image from 'next/image.js'
import Button from './Button'
import {AnimatePresence, motion} from 'framer-motion'
import { Umbrella } from 'lucide-react'
import Logo from './Logo'
import Section from '@/layout/Section'
import GridColumn from '@/layout/GridColumn'



function Header() {
const [MenuAktiv,setMenuAktiv]=useState(false)

  return (
        <div className={` ${MenuAktiv?'backdrop-blur-lg':''} pointer-events-none  transition-all duration-300 py-4 fixed  w-full h-full  z-40  bgred-700`}>
<Section padding={false} className={'px-5 w-full'}>
<GridColumn>
  <div className='w-full col-start-1 col-span-full lg:col-start-7 lg:col-span-6 self-start pointer-events-auto'>
    <Menu MenuAktiv={MenuAktiv} setMenuAktiv={setMenuAktiv}/>
  </div> 

</GridColumn>

</Section>


</div>
  )
}

const Menu=({MenuAktiv,setMenuAktiv})=>{
  const Links = [
  { title: "Home", url: "about" },
  { title: "About", url: "about" },
  { title: "Services", url: "about" },
  { title: "Blog", url: "about" },
  { title: "Faq", url: "about" },
];
const menu= { 
     closed:{
      height:'0px',
      // width:'0px',
      //  right:'50%',
      //  top:'50%',
      transition:{duration:0.8,delay:.4, ease:[0.76, 0, 0.24, 1]},
    }, 
      opened:{
      // height:isTabletOrMobile?'380px':'450px',
      // width:isTabletOrMobile?'280px':'300px',
      height:'450px',
      // width:'300px',
      //  right:'0%',
      //  top:'0%',
      transition:{duration:0.8, ease:[0.76, 0, 0.24, 1],},
    },
   }
   const burgerLinksParent={
    initial: { },
    enter: {
     transition: {
        delayChildren: 0.5, // 👈 wait before starting
        staggerChildren: 0.08,      // 👈 delay between items
       
      },
  },
     exit: {
       transition: {
        staggerDirection: -1,
        delayChildren: 0, // 👈 wait before starting
        staggerChildren: 0.08,      // 👈 delay between items
       
      },
    },
  };
    const burgerLinks={
    initial: { opacity: 0,x:'120px',y:'100px',rotateX:90 },
    enter: {
      opacity:1,x:'0px',y:'0px',rotateX:0,
      transition:{
         type:'tween',
         duration: 0.65, 
            ease: [.215,.61,.355,1],
            opacity: { duration: 0.35}
      }

    },
     exit:{ opacity: 0,x:'20px',y:'20px',rotateX:90 },
  };
  return(
    <div  className='flex  flex-col gap4 rounded-[3rem] lg:rounded-[2rem] bg-brand-white  shadow-xl p-2 w-full lgw-fit'>
    <div className='flex justify-between  items-center gap-10 relative '>
      {/* <motion.div transition={{delay:.3}} animate={{opacity:MenuAktiv?1:0}} className='block pointer-events-none '> */}
      <motion.div transition={{delay:.3}} animate={{opacity:MenuAktiv?1:1}} className='block pointer-events-none '>
        <Logo width='120'/>
      </motion.div>

      <div onClick={()=>{setMenuAktiv(!MenuAktiv)}} className='cursor-pointer bg-brand-accent p-[4px] text-white rounded-full h-[4em] w-[4em] lg:h-[2.8em] lg:w-[2.8em] flex justify-center items-center'>
        <div className={`before:bg-slate-600   w-full after:bg-slate-600  burger text-black flex justify-center items-center flex-col
         ${MenuAktiv?'burger activeBurger':''}`}>

        </div>
      </div>
    </div>
        <motion.div variants={menu} initial={'closed '} animate={MenuAktiv?'opened':'closed'}  exit={'closed'}>
      <AnimatePresence mode='wait'>
        {MenuAktiv && 
         <motion.div variants={burgerLinksParent} initial={'initial'} animate={'enter'}  exit={'exit'} className= "flex-[2] bgpurple-700 flex flex-col gap-4 py-6 pt-[5em] pl-[1.3em] pr-[0.8em] pb-[2em]  ">
                     {Links.map(({title,url})=>{
                       return (
                        <motion.div variants={burgerLinks}  >

                          <Link className="text-[3em] leading-[1.2] text-black font-custom font-black capitalize cursor-pointer" href={url}>{title}</Link>
                        </motion.div>
                      )
                     })}
                     {/* <motion.div variants={burgerLinks} className="perspective" >
                          <Link className="text-para text-white font-custom2 italic font-black capitalize cursor-pointer" href={"/"}>projects</Link>
                        </motion.div>
                         <motion.div variants={burgerLinks} className="perspective" >
                          <Link className="text-para text-white font-custom2 italic font-black capitalize cursor-pointer" href={"/"}>others</Link>
                        </motion.div> */}

         </motion.div>
        }
      </AnimatePresence>
        </motion.div>

    </div>

  )

}
export default Header