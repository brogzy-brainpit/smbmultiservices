"use client";
import React, { useState, useRef } from "react";
import CursorImageTrail from "@/effects/CursorImageTrail";
// import { Button } from "@/components/ui/button";

export default function MouseTrail({style='minimal',children}) {
  const [animationStyle, setAnimationStyle] = useState(style);
  const buttonRef = useRef(null);

  const toggleAnimationStyle = () => {
    // setAnimationStyle((prev) => (prev === "minimal" ? "dynamic" : "minimal"));

    if (buttonRef.current) {
      buttonRef.current.classList.add("animate-pulse-once");
      setTimeout(() => {
        buttonRef.current?.classList.remove("animate-pulse-once");
      }, 500);
    }
  };
const images=["/smbassets/portfolio/charityF01.jpeg","/smbassets/portfolio/charityF02.jpeg","/smbassets/portfolio/charityF03.jpeg","/smbassets/portfolio/charityF04.jpeg","/smbassets/portfolio/charityF05.jpeg","/smbassets/portfolio/charityF06.jpeg","/smbassets/portfolio/charityF07.jpeg","/smbassets/portfolio/sokoto01.jpeg","/smbassets/portfolio/sokoto02.jpeg","/smbassets/portfolio/sokoto03.jpeg","/smbassets/portfolio/sokoto04.jpeg","/smbassets/portfolio/sokoto05.jpeg","/smbassets/portfolio/sokoto06.jpeg","/smbassets/portfolio/sokoto07.jpeg",]
  return (
    <CursorImageTrail
      renderImageBuffer={50}
      rotationRange={25}
      animationStyle={animationStyle}
      images={images}
    
    >
      {children}
    </CursorImageTrail>
  );
}
