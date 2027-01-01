import {AnimatePresence} from 'framer-motion';
import SmoothScroll from "@/providers/Lenis";
import Header from "@/components/Header";
import Section1 from "@/components/Section1";
import Preloader from "@/components/Preloader";
import { useEffect, useState } from "react";
import Projects from '@/components/Section2';
import AboutUs from '@/components/AboutUs';
import Values from '@/components/Values';
import OurTeam from '@/components/StayWithUs';
import Intro from '@/components/Intro';
import MatterJS from '@/components/MatterJS';
import CTA from '@/components/CTA';
import Packages from '@/components/Packages';
import OrganizationSchema from '@/components/OrganizationSchema';

function PageContent() {
   const [isLoading,setIsLoading]=useState(true)
   const [preLoaderOut,setPreLoaderOut]=useState(false)

  useEffect(()=>{

    setPreLoaderOut(true)
   const timer=  setTimeout(() => {
    // setIsLoading(false)
    document.body.style.cursor="default"
    window.scrollTo({top:0})
    
    }, 400);
    return ()=>clearTimeout(timer)
  },[])
  return (
    <>
<OrganizationSchema/>
    <SmoothScroll>
    {/* <AnimatePresence initial={false} mode="wait" onExitComplete={()=>{setPreLoaderOut(true)}}>
    {isLoading &&  <Preloader key={'preloader'}/>}
     <Preloader key={'preloader'}/>
    </AnimatePresence> */}
      <Header preLoaderOut={preLoaderOut}/>
      <Section1 preLoaderOut={preLoaderOut}/>
      <Intro preLoaderOut={preLoaderOut}/>
      <OurTeam preLoaderOut={preLoaderOut}/>
      <Packages/>
      {/* <AboutUs preLoaderOut={preLoaderOut}/> */}
      {/* <Values preLoaderOut={preLoaderOut}/> */}
      <Projects/>

      
      <CTA/>
        

    </SmoothScroll>
    </>
  );
}

export default function Home() {
  return (
    <main>
        <PageContent />
    </main>
  );
}
