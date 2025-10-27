// "use client";

// import { useState, useRef } from "react";
// import { Rocket, Smartphone } from "lucide-react";
// import { PiChartLineUpBold } from "react-icons/pi";
// import { MdSupportAgent } from "react-icons/md";

// import Link from "next/link";

// export default function CuppedMethod() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   const services = [
//     {
//       icon: PiChartLineUpBold,
//       title: "Custom Software Solutions That Scale",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "Custom Frontend and Backend Development",
//         "API integrations, dashboards, and tools",
//         "AI Long-term maintenance & feature updates",
//       ],
//     },
//     {
//       icon: Rocket,
//       title: "Build Fast, Brew Smart. Your MVP, Served Hot",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "MVP design & Development (iOS, Android, Web)",
//         "Scalable codebase built for future iterations",
//         "AI features Integration where they make sense",
//       ],
//     },
//     {
//       icon: Smartphone,
//       title: "Mobile app",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "MVP design & Development (iOS, Android, Web)",
//         "Scalable codebase built for future iterations",
//         "AI features Integration where they make sense",
//       ],
//     },
//     {
//       icon: MdSupportAgent,
//       title: "AI Agents",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "MVP design & Development (iOS, Android, Web)",
//         "Scalable codebase built for future iterations",
//         "AI features Integration where they make sense",
//       ],
//     },
//   ];

//   const handleScroll = () => {
//     if (!scrollContainerRef.current) return;
//     const scrollLeft = scrollContainerRef.current.scrollLeft;
//     const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0;
//     const gap = 24; // gap-6 = 24px
//     const totalWidth = cardWidth + gap;
//     const slide = Math.round(scrollLeft / totalWidth);
//     setCurrentSlide(Math.min(slide, services.length - 1));
//   };

//   const handleDotClick = (index: number) => {
//     if (!scrollContainerRef.current) return;
//     const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0;
//     const gap = 24;
//     const totalWidth = cardWidth + gap;
//     scrollContainerRef.current.scrollTo({
//       left: index * totalWidth,
//       behavior: "smooth",
//     });
//     setCurrentSlide(index);
//   };

//   return (
//     <section className="w-full px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-2xl md:text-5xl font-bold text-[#09325E] font-manrope mb-3">
//             The Cupped Method
//           </h2>
//           <p className="text-gray-600 text-xs sm:text-lg ">
//             We co-build your digital products that spark innovation.
//           </p>
//         </div>

//         {/* CTA Box */}
//         <div className="flex items-center justify-center pb-2 relative mb-4">
//           {/* lower card */}
//           <div className="absolute inset-0 flex justify-center pointer-events-none z-0">
//             {/* visible peeking card behind the main card */}
//             <div className="bg-[#2F7CDC] rounded-2xl w-full max-w-2xl h-full translate-y-0.5" />
//           </div>

//           {/* Main component card */}
          // <div className="relative w-full max-w-2xl px-3 py-2 text-center bg-white  hover:bg-[#004475] rounded-2xl border-[3px] border-[#0066ff] shadow-xl shadow-[#007EEB]/40 z-10 group">
          //   {/* First line of text */}
          //   <h3 className="text-base sm:text-xl md:text-3xl font-extrabold mb-3 group-hover:text-white">
          //     Ready to bring your idea to life?
          //   </h3>

          //   {/* Second line of text */}
          //   <p className="text-base sm:text-xl md:text-3xl font-extrabold group-hover:text-white">
          //     {/* "Book a free call" with its gradient underline */}
          //     <span className="relative inline-block">
          //       <span className="text-[#0066ff] group-hover:text-white">
          //         Book a free call
          //       </span>

          //       {/* The gradient underline element */}
          //       <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-linear-to-r from-[#bfe1ff] to-[#0066ff] rounded-full" />
          //     </span>

          //     {/* "& get your project quote" */}
          //     <span> & get your project quote</span>
          //   </p>
          // </div>
//         </div>

//         {/* Tagline */}
//         <div className="mx-auto text-center mb-12">
//           <p className="inline-block bg-[#DBF0FF] px-3 py-1 rounded-[10px] text-[#006BAC] text-[10px] sm:text-lg">
//             Built for those who don&apos;t settle for average
//           </p>
//         </div>

//         <div
//           ref={scrollContainerRef}
//           onScroll={handleScroll}
//           className="flex gap-2 sm:gap-6 overflow-x-auto pb-4 mb-4 scroll-smooth hide-scrollbar"
//           style={{ scrollBehavior: "smooth" }}
//         >
//           {services.map((service, index) => {
//             const Icon = service.icon;
//             return (
//               <div
//                 key={index}
//                 className="shrink-0 relative w-[168px] sm:w-80 bg-white border-2 border-blue-100 rounded-2xl p-2 sm:p-6 hover:border-blue-300 transition-colors sm:shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)] shadow-[0_0_3px_2px_rgba(0,149,255,0.1),0_0_3px_2px_rgba(0,149,255,0.1)] flex flex-col"
//               >
//                 {/* Icon */}
//                 <div className="bg-[#2A6CCB] border-2 border-[#DAF0FF] mx-auto rounded-2xl w-12 h-12 flex items-center justify-center mb-4">
//                   <Icon className="w-6 h-6 text-white" />
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-[10px] sm:text-lg text-center font-bold text-slate-900 mb-3">
//                   {service.title}
//                 </h3>

//                 {/* Features */}
//                 <ul className="space-y-2 sm:space-y-6 mb-4 flex-1">
//                   {service.features.map((feature, idx) => (
//                     <li
//                       key={idx}
//                       className="flex items-start gap-2 font-semibold text-[9px] sm:text-sm text-[#3F3F3F]"
//                     >
//                       <span className="font-bold mt-0.5">✓</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* Description */}
//                 <p className="mt-auto w-11/12 mx-auto text-[9px] sm:text-sm bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC]">
//                   {service.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center gap-2">
//           {services.map((_, dot) => (
//             <button
//               key={dot}
//               onClick={() => handleDotClick(dot)}
//               className={`h-2 rounded-full transition-all ${
//                 dot === currentSlide ? "bg-blue-500 w-8" : "bg-blue-300 w-2"
//               }`}
//               aria-label={`Go to slide ${dot + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client"

// import React, { useState, useRef, useEffect, useCallback } from "react";
// import { Rocket, Smartphone, TrendingUp, Bot } from "lucide-react";
// import Link from 'next/link'

// // Note: Replaced PiChartLineUpBold and MdSupportAgent with Lucide equivalents (TrendingUp and Bot)
// // for compatibility in this single-file environment.



// // Main Application Component
// const CuppedMethod = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [maxVisibleCards, setMaxVisibleCards] = useState(1);
//   const [dotCount, setDotCount] = useState(0);
//   // FIX: Explicitly typing the ref as HTMLDivElement resolves the 'children' type issue
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   const services = [
//     {
//       icon: TrendingUp,
//       title: "Custom Software Solutions That Scale",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "Custom Frontend and Backend Development",
//         "API integrations, dashboards, and tools",
//         "AI Long-term maintenance & feature updates",
//       ],
//     },
//     {
//       icon: Rocket,
//       title: "Build Fast, Brew Smart. Your MVP, Served Hot",
//       description:
//         "We turn your concept into a real, working app, ready to test, scale, and improve.",
//       features: [
//         "MVP design & Development (iOS, Android, Web)",
//         "Scalable codebase built for future iterations",
//         "AI features Integration where they make sense",
//       ],
//     },
//     {
//       icon: Smartphone,
//       title: "Mobile App Development",
//       description:
//         "We craft seamless native and cross-platform mobile experiences for iOS and Android.",
//       features: [
//         "Native (Swift/Kotlin) or Cross-Platform (React Native)",
//         "Deep platform integration (notifications, camera, GPS)",
//         "App Store/Play Store submission support",
//       ],
//     },
//     {
//       icon: Bot,
//       title: "AI Agents & Automation",
//       description:
//         "Implement intelligent automation tools and custom AI agents to streamline your business workflows.",
//       features: [
//         "Custom LLM and GenAI application development",
//         "Workflow and process automation",
//         "Integration of third-party AI APIs (Gemini, OpenAI, etc.)",
//       ],
//     },
//   ];

//   // Helper function to calculate the necessary metrics
//   const calculateMetrics = useCallback(() => {
//     const container = scrollContainerRef.current;
//     if (!container || services.length === 0) return;

//     // Use querySelector to safely get the first child element
//     const firstChild = container.children[0] as HTMLElement;
//     if (!firstChild) return;

//     const containerWidth = container.clientWidth;
//     // Card width (including padding/border, but excluding gap/margin)
//     const cardRect = firstChild.getBoundingClientRect();
//     const cardWidth = cardRect.width;
//     const gap = 24; // gap-6 = 24px in Tailwind

//     // Total space a single card takes including the gap on its right
//     const totalCardUnit = cardWidth + gap;

//     // How many complete card units fit in the container
//     // We add back the gap at the end since the last card doesn't have a gap
//     const visibleCards = Math.max(1, Math.floor((containerWidth + gap) / totalCardUnit));

//     // Total number of pages/dots required for scrolling
//     const requiredDotCount = Math.ceil(services.length / visibleCards);

//     setMaxVisibleCards(visibleCards);
//     setDotCount(requiredDotCount);

//     // Ensure the current slide index is valid after resize
//     setCurrentSlide(c => Math.min(c, requiredDotCount - 1));
//   }, [services.length]);

//   // Hook for initial load and resize events
//   useEffect(() => {
//     calculateMetrics();
//     window.addEventListener('resize', calculateMetrics);
    
//     // Cleanup the event listener on component unmount
//     return () => {
//       window.removeEventListener('resize', calculateMetrics);
//     };
//   }, [calculateMetrics]);

//   const handleScroll = () => {
//     const container = scrollContainerRef.current;
//     if (!container || services.length === 0 || maxVisibleCards === 0) return;

//     // Use type assertion for children access
//     const firstChild = container.children[0] as HTMLElement;
//     if (!firstChild) return;

//     const cardWidth = firstChild.clientWidth;
//     const gap = 24; // gap-6
//     const totalCardUnit = cardWidth + gap;
    
//     // Calculate the total scroll distance for one "page" (one set of visible cards)
//     const scrollPageSize = totalCardUnit * maxVisibleCards;
    
//     // Calculate the current page index
//     const currentPageIndex = Math.round(container.scrollLeft / scrollPageSize);
    
//     // Prevent setting the slide beyond the maximum dot count
//     setCurrentSlide(Math.min(currentPageIndex, dotCount - 1));
//   };

//   const handleDotClick = (index: number) => { // Added index type for clarity
//     const container = scrollContainerRef.current;
//     if (!container || services.length === 0 || maxVisibleCards === 0) return;

//     // Use type assertion for children access
//     const firstChild = container.children[0] as HTMLElement;
//     if (!firstChild) return;

//     const cardWidth = firstChild.clientWidth;
//     const gap = 24; // gap-6
//     const totalCardUnit = cardWidth + gap;
    
//     // Calculate the scroll position for the start of the target page
//     const scrollPosition = index * totalCardUnit * maxVisibleCards;

//     container.scrollTo({
//       left: scrollPosition,
//       behavior: "smooth",
//     });
//     setCurrentSlide(index);
//   };

//   // If all cards fit, don't show dots (or only show 1)
//   const shouldShowDots = dotCount > 1;

//   return (
//     <section className="w-full px-4 font-inter py-12 md:py-20 rounded-xl" id="oursolution">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-5xl font-extrabold text-[#09325E] font-manrope mb-3">
//             The Cupped Method
//           </h2>
//           <p className="text-gray-600 text-sm sm:text-lg max-w-2xl mx-auto">
//             We co-build your digital products that spark innovation and deliver real business value.
//           </p>
//         </div>

//         {/* CTA Box */}
//         <Link href={"https://cal.com/briceroman/welcome-cupped"}className="flex items-center justify-center pb-2 relative mb-12 active:scale-99">
//           {/* lower card (visual peek effect) */}
//           <div className="absolute inset-0 flex justify-center pointer-events-none z-0">
//             {/* The translate-y-0.5 is subtle but effective */}
//             <div className="bg-[#2F7CDC] rounded-2xl w-full max-w-2xl h-full translate-y-0.5" />
//           </div>

//           {/* Main component card */}
//           <div className="relative w-full max-w-2xl px-4 py-3 sm:px-6 sm:py-4 text-center bg-white hover:bg-[#004475]  group rounded-2xl border-[3px] border-[#0066ff] shadow-xl shadow-[#007EEB]/40 z-10 transition-all duration-300 ease-out hover:scale-[1.01] hover:shadow-[0_0_20px_10px_rgba(0,102,255,0.3)]">
//             {/* First line of text */}
//             <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1.5 text-slate-900 group-hover:text-white">
//               Ready to bring your idea to life?
//             </h3>

//             {/* Second line of text */}
//             <p className="text-xl sm:text-2xl md:text-4xl font-extrabold text-slate-700 group-hover:text-white">
//               {/* "Book a free call" with its gradient underline */}
//               <span className="relative inline-block transition-all duration-300">
//                 <span className="text-[#0066ff] group-hover:text-white transition-colors duration-300">
//                   Book a free call
//                 </span>

//                 {/* The gradient underline element. Using bg-gradient-to-r for Tailwind compatibility */}
//                 <span className="absolute -bottom-1.5 left-0 w-full h-1 bg-linear-to-r from-[#bfe1ff] to-[#0066ff] rounded-full group-hover/cta:from-[#0066ff] group-hover/cta:to-[#2F7CDC] transition-all duration-300" />
//               </span>

//               {/* "& get your project quote" */}
//               <span className="ml-2"> & get your project quote</span>
//             </p>
//           </div>
//         </Link>

//         {/* Tagline */}
//         <div className="mx-auto text-center mb-12">
//           <p className="inline-block bg-[#DBF0FF] px-4 py-2 rounded-full text-[#006BAC] text-sm sm:text-lg font-semibold shadow-inner shadow-blue-100">
//             Built for those who don&apos;t settle for average
//           </p>
//         </div>

//         {/* Services Carousel */}
//         <div
//           ref={scrollContainerRef}
//           onScroll={handleScroll}
//           // The `snap-x` utility ensures that when scrolling manually, it lands exactly on a "page"
//           className="flex gap-6 overflow-x-scroll pb-6 mb-6 scroll-smooth snap-x snap-mandatory hide-scrollbar"
//         >
//           {services.map((service, index) => {
//             const Icon = service.icon;
//             return (

//              <div
//                 key={index}
//                 className="shrink-0 relative w-[168px] sm:w-80 bg-white border-2 border-blue-100 rounded-2xl p-2 sm:p-6 hover:border-blue-300 transition-colors sm:shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)] shadow-[0_0_3px_2px_rgba(0,149,255,0.1),0_0_3px_2px_rgba(0,149,255,0.1)] flex flex-col"
//               >
//                 {/* Icon */}
//                 <div className="bg-[#2A6CCB] border-2 border-[#DAF0FF] mx-auto rounded-2xl w-12 h-12 flex items-center justify-center mb-4">
//                   <Icon className="w-6 h-6 text-white" />
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-[10px] sm:text-lg text-center font-bold text-slate-900 mb-3">
//                   {service.title}
//                 </h3>

//                 {/* Features */}
//                 <ul className="space-y-2 sm:space-y-6 mb-4 flex-1">
//                   {service.features.map((feature, idx) => (
//                     <li
//                       key={idx}
//                       className="flex items-start gap-2 font-semibold text-[9px] sm:text-sm text-[#3F3F3F]"
//                     >
//                       <span className="font-bold mt-0.5">✓</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* Description */}
//                 <p className="mt-auto w-11/12 mx-auto text-[9px] sm:text-sm bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC]">
//                   {service.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
        
//         {/* Pagination Dots (Rendered only if content is scrollable) */}
//         {shouldShowDots && (
//           <div className="flex justify-center gap-3">
//             {[...Array(dotCount)].map((_, dot) => (
//               <button
//                 key={dot}
//                 onClick={() => handleDotClick(dot)}
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   dot === currentSlide ? "bg-blue-600 w-8 shadow-md" : "bg-blue-300 w-2"
//                 }`}
//                 aria-label={`Go to slide ${dot + 1}`}
//               />
//             ))}
//           </div>
//         )}
        
    
        

//       </div>
//     </section>
//   );
// };

// export default CuppedMethod;


"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Rocket, Smartphone, TrendingUp, Bot, ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

export default function CuppedMethod() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const services = [
    {
      icon: TrendingUp,
      title: "Custom Software Solutions That Scale",
      description:
        "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "Custom Frontend and Backend Development",
        "API integrations, dashboards, and tools",
        "AI Long-term maintenance & feature updates",
      ],
    },
    {
      icon: Rocket,
      title: "Build Fast, Brew Smart. Your MVP, Served Hot",
      description:
        "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "MVP design & Development (iOS, Android, Web)",
        "Scalable codebase built for future iterations",
        "AI features Integration where they make sense",
      ],
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "We craft seamless native and cross-platform mobile experiences for iOS and Android.",
      features: [
        "Native (Swift/Kotlin) or Cross-Platform (React Native)",
        "Deep platform integration (notifications, camera, GPS)",
        "App Store/Play Store submission support",
      ],
    },
    {
      icon: Bot,
      title: "AI Agents & Automation",
      description:
        "Implement intelligent automation tools and custom AI agents to streamline your business workflows.",
      features: [
        "Custom LLM and GenAI application development",
        "Workflow and process automation",
        "Integration of third-party AI APIs (Gemini, OpenAI, etc.)",
      ],
    },
  ];

  // Handle carousel state
  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    setIsAtStart(!api.canScrollPrev());
    setIsAtEnd(!api.canScrollNext());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
      setIsAtStart(!api.canScrollPrev());
      setIsAtEnd(!api.canScrollNext());
    });
  }, [api]);

  return (
    <section
      className="w-full px-4 font-inter py-12 md:py-20 rounded-xl"
      id="oursolution"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#09325E] font-manrope mb-3">
            The Cupped Method
          </h2>
          <p className="text-gray-600 text-sm sm:text-lg max-w-2xl mx-auto">
            We co-build your digital products that spark innovation and deliver
            real business value.
          </p>
        </div>

        {/* CTA */}
        <Link
          href="https://cal.com/briceroman/welcome-cupped"
          className="flex items-center justify-center pb-2 relative mb-12 active:scale-99"
        >
          <div className="absolute inset-0 flex justify-center pointer-events-none z-0">
            <div className="bg-[#2F7CDC] rounded-2xl w-full max-w-2xl h-full translate-y-0.5" />
          </div>
          <div className="relative w-full max-w-2xl px-4 py-3 sm:px-6 sm:py-4 text-center bg-white hover:bg-[#004475] group rounded-2xl border-[3px] border-[#0066ff] shadow-xl shadow-[#007EEB]/40 z-10 transition-all duration-300 ease-out hover:scale-[1.01] hover:shadow-[0_0_20px_10px_rgba(0,102,255,0.3)]">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1.5 text-slate-900 group-hover:text-white">
              Ready to bring your idea to life?
            </h3>
            <p className="text-xl sm:text-2xl md:text-4xl font-extrabold text-slate-700 group-hover:text-white">
              <span className="relative inline-block transition-all duration-300">
                <span className="text-[#0066ff] group-hover:text-white transition-colors duration-300">
                  Book a free call
                </span>
                <span className="absolute -bottom-1.5 left-0 w-full h-1 bg-linear-to-r from-[#bfe1ff] to-[#0066ff] rounded-full transition-all duration-300" />
              </span>
              <span className="ml-2"> & get your project quote</span>
            </p>
          </div>
        </Link>

        {/* Tagline */}
        <div className="mx-auto text-center mb-12">
          <p className="inline-block bg-[#DBF0FF] px-4 py-2 rounded-full text-[#006BAC] text-sm sm:text-lg font-semibold shadow-inner shadow-blue-100">
            Built for those who don&apos;t settle for average
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              slidesToScroll: 1,
            }}
          >
            <CarouselContent className="gap-3 items-stretch">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <CarouselItem
                    key={index}
                    className="
                      basis-[85%] 
                      xs:basis-[49%] 
                      md:basis-[33%] 
                      ds:basis-[38%] 
                      lg:basis-[25%] 
                      py-3
                      flex
                    "
                  >
                    <div className="relative w-full bg-white border-2 border-blue-100 rounded-2xl p-2 sm:p-4 hover:border-blue-300 transition-colors sm:shadow-[0_0_10px_5px_rgba(0,149,255,0.1)] flex flex-col">
                      {/* Icon */}
                      <div className="bg-[#2A6CCB] border-2 border-[#DAF0FF] mx-auto rounded-2xl w-12 h-12 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="text-[10px] sm:text-lg text-center font-bold text-slate-900 mb-3">
                        {service.title}
                      </h3>

                      {/* Features */}
                      <ul className="space-y-2 sm:space-y-6 mb-4 flex-1">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 font-semibold text-[9px] sm:text-sm text-[#3F3F3F]"
                          >
                            <span className="font-bold mt-0.5">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Description */}
                      <p className="mt-auto w-11/12 mx-auto text-[9px] sm:text-sm bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC]">
                        {service.description}
                      </p>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

          </Carousel>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-6">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current
                    ? "bg-blue-600 w-8 shadow-md"
                    : "bg-blue-300 w-2"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

