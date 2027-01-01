"use client";

import React, { useState } from "react";
import {AnimatePresence,motion,LayoutGroup} from "framer-motion";
import {Check,ArrowUpRight,Sparkles,Crown,ChevronRight} from "lucide-react";


const fullDetailPackages = [
  {
    name: "Building Solutions",
    badge: "Refresh",
    recommended: false,
    image: "/smbassets/portfolio/15.jpeg",
    included: [
      "Building Planning & Design",
      "Building Construction",
      "Building Maintenance",
      "Building Alteration & Redevelopment",
      "Landscaping & Interior Works",
    ],
  },

  {
    name: "Engineering Solutions",
    badge: "Most Popular",
    recommended: true,
    image: "/smbassets/portfolio/15.jpeg",
    included: [
      "Civil Works & Infrastructure",
      "Real Estate",
      "Borehole & Water Engineering",
    ],
  },

  {
    name: "Value-Added Services",
    badge: "V.I.P.",
    recommended: false,
    image: "/smbassets/portfolio/15.jpeg",
    included: [
      "Supply Chain Services",
      "Consultancy Services",
      "General Contracting",
      "Procurement & Logistics Support",
      "Facility Management",
    ],
  },
];


const categories = [
  {
    id: "fullDetail",
    label: "Full Detail",
    description:
      "The complete transformation. Interior and exterior care combined into one meticulous service.",
    packages: fullDetailPackages,
  },

];

/*ANIMATION VARIANTS */

const containerVariants = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },

  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.97,
  },

  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },

  exit: {
    opacity: 0,
    y: 20,
    scale: 0.97,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
};


export default function Packages() {
  const [activeCategory, setActiveCategory] = useState("fullDetail");

  const [activePackage, setActivePackage] = useState(null);

  const currentCategory =categories.find((category) => category.id === activeCategory
) || categories[0];

  const handleCategoryChange = (id) => {
    setActiveCategory(id);
    setActivePackage(null);
  };

  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-24 text-white sm:py-32">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-accent/5 blur-[140px]" />

        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-200px] top-[30%] h-[400px] w-[400px] rounded-full bg-white/[0.025] blur-[100px]"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="mb-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-brand-accent" />

              <span className="text-para font-custom2 uppercase tracking-[0.25em] text-brand-background">
                Our Services
              </span>
            </motion.div>

            <motion.h2
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-heading1 font-custom leading-[0.95] tracking-[-0.05em]"
            >
            
              Integrated Expertise.
              <br />

              <span className="text-brand-background">
                Comprehensive Solutions.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="max-w-md font-body text-minor leading-7 text-white/50 lg:pb-2"
          >
            We bring together complementary areas of expertise
             to support projects from concept to completion. 
             Through our building, engineering and value-added services,
              we provide practical solutions tailored to the demands of every 
              engagement.
          </motion.p>
        </div>

        {/* ===================================================
            CATEGORY SWITCHER
        =================================================== */}

        <LayoutGroup>
          
          {/* =================================================
              PACKAGE CARDS
          ================================================= */}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid gap-5 lg:grid-cols-3"
            >
              {currentCategory.packages.map(
                (pkg, index) => {
                  const isOpen =
                    activePackage === pkg.name;

                  return (
                    <motion.div
                      key={pkg.name}
                      variants={cardVariants}
                      layout
                      className={`group relative overflow-hidden rounded-[28px] border ${
                        pkg.recommended
                          ? "border-brand-background/40"
                          : "border-white/10"
                      } bg-[#111111]`}
                    >

                      {/* POPULAR GLOW */}

                      {pkg.recommended && (
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#C9FD74,transparent_45%)]" />
                      )}

                      {/* CARD CONTENT */}

                      <div className="relative p-6 sm:p-8">

                        {/* BADGE */}

                        <div className="mb-8 flex items-center justify-between">

                          {/* {pkg.badge ? (
                            <div
                              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-minor font-body font-semibold uppercase tracking-[0.15em] ${
                                pkg.recommended
                                  ? "bg-brand-accent text-brand-white"
                                  : "bg-white/5 text-white/50"
                              }`}
                            >
                              {pkg.recommended ? (
                                <Sparkles
                                  size={12}
                                  strokeWidth={2}
                                />
                              ) : (
                                <Crown
                                  size={12}
                                  strokeWidth={2}
                                />
                              )}

                              {pkg.badge}
                            </div>
                          ) : (
                            <div />
                          )} */}

                          <span className="text-heading1 leading-[.7] font-custom2 text-white/20">
                            0{index + 1}
                          </span>
                        </div>

                        {/* TITLE */}

                        <div className="mb-8">
                          <h3 className="text-heading3 font-custom tracking-[-0.04em]">
                            {pkg.name}
                          </h3>

                          {/* <p className="mt-2 text-minor font-body text-white/35">
                            Professional care, finished to
                            perfection.
                          </p> */}
                        </div>

                        {/* IMAGE */}

                        {pkg.image && (
                          <motion.div
                            className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-white/5"
                            whileHover="hover"
                          >
                            <motion.img
                              src={pkg.image}
                              alt={pkg.name}
                              variants={{
                                hover: {
                                  scale: 1.07,
                                },
                              }}
                              transition={{
                                duration: 0.8,
                                ease: [
                                  0.22,
                                  1,
                                  0.36,
                                  1,
                                ],
                              }}
                              className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          </motion.div>
                        )}

                        {/* INCLUDED */}

                        <div className="mb-8">

                          <div className="mb-4 flex items-center justify-between">

                            <span className="text-para font-body font-semibold uppercase tracking-[0.2em] text-white/30">
                              Services include
                            </span>

                            <span className="text-minor font-body text-white/20">
                              {pkg.included.length} services
                            </span>

                          </div>

                          <div className="space-y-3">

                            {(isOpen
                              ? pkg.included
                              : pkg.included.slice(0, 5)
                            ).map(
                              (
                                item,
                                itemIndex
                              ) => (
                                <motion.div
                                  key={item}
                                  initial={{
                                    opacity: 0,
                                    x: -10,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                  }}
                                  transition={{
                                    duration: 0.3,
                                    delay:
                                      itemIndex *
                                      0.025,
                                  }}
                                  className="flex items-center gap-3 text-minor font-body text-white/65"
                                >
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/5">
                                    <Check
                                      size={11}
                                      className={
                                        pkg.recommended
                                          ? "text-brand-background"
                                          : "text-white/40"
                                      }
                                    />
                                  </span>

                                  <span>
                                    {item}
                                  </span>
                                </motion.div>
                              )
                            )}

                          </div>

                          {/* MORE BUTTON */}

                          {pkg.included.length > 5 && (
                            <button
                              onClick={() =>
                                setActivePackage(
                                  isOpen
                                    ? null
                                    : pkg.name
                                )
                              }
                              className="mt-5 flex items-center gap-2 text-minor font-body font-medium text-brand-background"
                            >
                              {isOpen
                                ? "Show less"
                                : `View ${
                                    pkg.included
                                      .length -
                                    5
                                  } more`}

                              <motion.span
                                animate={{
                                  rotate: isOpen
                                    ? 90
                                    : 0,
                                }}
                              >
                                <ChevronRight
                                  size={13}
                                />
                              </motion.span>
                            </button>
                          )}

                        </div>

                        {/* CTA */}

                        <motion.a
                          href="/contact"
                          whileHover={{
                            scale: 1.02,
                          }}
                          whileTap={{
                            scale: 0.98,
                          }}
                          className={`group/btn flex w-full items-center justify-between rounded-full px-5 py-4 text-para font-custom font-medium transition-colors ${
                            pkg.recommended
                              ? "bg-brand-accent text-black hover:bg-[#d2ff3d]"
                              : "bg-brand-white text-brand-black hover:bg-brand-accent hover:text-brand-white"
                          }`}
                        >
                          <span>
                            Get Free Quote
                          </span>

                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover/btn:rotate-45">
                            <ArrowUpRight
                              size={16}
                            />
                          </span>
                        </motion.a>

                      </div>

                      {/* BOTTOM ACCENT */}

                      <motion.div
                        initial={{
                          scaleX: 0,
                        }}
                        whileInView={{
                          scaleX: pkg.recommended
                            ? 1
                            : 0.3,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 1,
                          delay: 0.4,
                        }}
                        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-brand-accent"
                      />

                    </motion.div>
                  );
                }
              )}
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>

        {/* ===================================================
            BOTTOM CTA
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:p-8"
        >

          <div>
            <p className="mb-1 text-para font-custom font-medium">
              got a project you want to get a qoute on?
            </p>

            <p className="text-minor font-body text-brand-white/65">
              Tell us what your vehicle needs and we&apos;ll
              recommend the right package.
            </p>
          </div>

          <motion.a
            href="/contact"
            whileHover={{
              x: 5,
            }}
            className="flex shrink-0 items-center gap-3 text-xl font-custom2 text-brand-background"
          >
            Talk to our surveyor

            <ArrowUpRight size={17} />
          </motion.a>

        </motion.div>

      </div>
    </section>
  );
}