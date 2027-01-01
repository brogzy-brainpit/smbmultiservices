"use client";
import { useEffect, useRef } from "react";
import Matter from "matter-js";
import Heading1 from "@/typography/Heading1";
import { useMediaQuery } from "react-responsive";

export default function MatterJS({children,inView}) {
  const containerRef = useRef(null);
 const isTabletOrMobile = useMediaQuery({ query: '(max-width: 1000px)' });
  useEffect(() => {
    if(inView){

    const container = containerRef.current;

    // ENGINE ONLY (NO RENDER)
    const engine = Matter.Engine.create();
    const runner = Matter.Runner.create();
    
    Matter.Runner.run(runner, engine);

    

    // FIX: container MUST be relative + overflow hidden
    container.style.position = "relative";
    container.style.overflow = "hidden";

    // const labels = ["constructions", "engine boys", "architecture", "Building","Development","constructions", "engine boys", "architecture", "Building","Development","constructions", "engine boys", "architecture", "Building","Development",];
   const labels = [
      {text:"constructions",size:'large',bg:"#000",col:"#fff"},
      {text:"engine boys",size:'large',bg:"#000",col:"#fff"},
      {text:"architecture",size:'large',bg:"#000",col:"#fff"},
      {text:"Building",size:'large',bg:"#000",col:"#fff",},
      {text:"Development",size:'large',bg:"#000",col:"#fff"},
      {text:"constructions",size:'large',bg:"#000",col:"#fff"},
      {text:"engine boys",size:'large',bg:"#000",col:"#fff"},
      {text:"architecture",size:'large',bg:"#000",col:"#fff"},
      {text:"Building",size:'large',bg:"#000",col:"#fff"},
      {text:"Development",size:'large',bg:"#000",col:"#fff"},
      {text:"constructions",size:'large',bg:"#000",col:"#fff"},
      {text:"engine boys",size:'large',bg:"#000",col:"#fff"},
      {text:"architecture",size:'large',bg:"#000",col:"#fff"},
      {text:"Building",size:'large',bg:"#000",col:"#fff"},
      {text:"Development",size:'large',bg:"#000",col:"#fff"},
     ];
    //   const labels = [
    //   {text:"constructions",size:'large',bg:"#21fabc",col:"#000"},
    //   {text:"engine boys",size:'large',bg:"#dcfabc",col:"#000"},
    //   {text:"architecture",size:'large',bg:"#fcce2f",col:"#2a2e3a"},
    //   {text:"Building",size:'large',bg:"#000",col:"#fff"},
    //   {text:"Development",size:'large',bg:"#D0DFE3",col:"#000"},
    //   {text:"constructions",size:'large',bg:"#038083",col:"#fff"},
    //   {text:"engine boys",size:'large',bg:"#CCB6DC",col:"#000"},
    //   {text:"architecture",size:'large',bg:"#5898DD",col:"#000"},
    //   {text:"Building",size:'large',bg:"#D8531F",col:"#fff"},
    //   {text:"Development",size:'large',bg:"#8D8D57",col:"#fff"},
    //   {text:"constructions",size:'large',bg:"#8699B0",col:"#fff"},
    //   {text:"engine boys",size:'large',bg:"#21fabc",col:"#000"},
    //   {text:"architecture",size:'large',bg:"#21fabc",col:"#000"},
    //   {text:"Building",size:'large',bg:"#21fabc",col:"#000"},
    //   {text:"Development",size:'large',bg:"#21fabc",col:"#000"},
    //  ];

    const items = labels.map((text) => {
      const el = document.createElement("div");
      // const el = document.createElement("img");
      el.innerText = text.text;
      el.style.padding = "18px 18px";
      el.style.borderRadius = "50px";
      el.style.background = text.bg;
      el.style.color = text.col;
      el.style.width = "9em";
      el.classList = ` font-custom2 text-para uppercase text-center items-center justify-center ${text.size=='small'?'w-[2.4em] 10-[2.4em] lg:w-[3em] lg:10-[3em]':'w-[4em] 10-[4em] lg:w-[5em] lg:10-[5em]'} `;
  
      el.src = text.img;
      el.style.position = "absolute";
      // el.style.whiteSpace = "nowrap";
      el.style.userSelect = "none";
      el.style.pointerEvents = "none";
      container.appendChild(el);

      const radius = isTabletOrMobile?40:50;

      const body = Matter.Bodies.circle(
        Math.random() * (window.innerWidth - radius * 2) + radius,
        Math.random() * (window.innerHeight - radius * 2) + radius,
        radius,
        {
          restitution: 0.9,
          frictionAir: 0.02,
          inertia: Infinity,
        }
      );

      return { el, body, radius };
    });
    

    Matter.World.add(
      engine.world,
      items.map((i) => i.body)
    );

    // THIN WALLS (NEVER CAUSE OVERFLOW)
    const walls = [
      Matter.Bodies.rectangle(
        window.innerWidth / 2,
        0,
        window.innerWidth,
        10,
        { isStatic: true }
      ),
      Matter.Bodies.rectangle(
        window.innerWidth / 2,
        window.innerHeight,
        window.innerWidth,
        10,
        { isStatic: true }
      ),
      Matter.Bodies.rectangle(
        0,
        window.innerHeight / 2,
        10,
        window.innerHeight,
        { isStatic: true }
      ),
      Matter.Bodies.rectangle(
        window.innerWidth,
        window.innerHeight / 2,
        10,
        window.innerHeight,
        { isStatic: true }
      ),
    ];
    Matter.World.add(engine.world, walls);

    // MOUSE REPELLING
    window.addEventListener("mousemove", (e) => {
      items.forEach(({ body }) => {
        const dx = body.position.x - e.clientX;
        const dy = body.position.y - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          Matter.Body.applyForce(body, body.position, {
            x: dx * 0.002,
            y: dy * 0.002,
          });
        }
      });
    });

    // SYNC HTML TO PHYSICS
    Matter.Events.on(engine, "afterUpdate", () => {
      items.forEach(({ el, body }) => {
        el.style.left = body.position.x - el.offsetWidth / 2 + "px";
        el.style.top = body.position.y - el.offsetHeight / 2 + "px";
      });
    });
    }

  }, [inView]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative  overflow-hidden"
    >

     {children}
    </div>
  );
}
