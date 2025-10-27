// "use client";
// import { useState, useEffect, useRef, useCallback } from "react";
// // Assuming ProjectCard is in the same folder
// import { ProjectCard } from "./ProjectCard";
// import { ArrowLeft, ArrowRight } from "lucide-react";
// import Image from "next/image";

// // Import your images (paths are assumed correct)
// import clickup from "@/public/images/projects/clickupProject.svg";
// import limprente from "@/public/images/projects/limprente.svg";
// import twice from "@/public/images/projects/twice.svg";
// import vibemarketing from "@/public/images/projects/VibeMarketing.svg";
// import porteiro from "@/public/images/projects/Porteiro.svg";
// import sirenx from "@/public/images/projects/SirenX.svg";
// import ourworkheader from "@/public/images/ourWorkImage.svg";

// const projects = [
//   {
//     id: 1,
//     title: "ClickUp",
//     slug: "clickup",
//     description: "We built an AI app builder powered by ClickUp AI via the",
//     image: clickup,
//     subtitle: " database.",
//   },
//   {
//     id: 2,
//     title: "Twice",
//     slug: "twice",
//     description: "Twice is an AI social app unifying ",
//     image: twice,
//     subtitle: " networks, calls, messages, NFC and locations.",
//   },
//   {
//     id: 3,
//     title: "VibeMarketing",
//     slug: "vibe-marketing",
//     description:
//       "An interactive AI agent strategist for SaaS, brand campaigns, and ",
//     image: vibemarketing,
//     subtitle: " social media growth.",
//   },
//   {
//     id: 4,
//     title: "Porteiro",
//     slug: "porteiro",
//     description:
//       "Porteiro is an AI-powered platform for effortless service booking.",
//     image: porteiro,
//     subtitle: " effortless service booking.",
//   },
//   {
//     id: 5,
//     title: "Siren X",
//     slug: "siren-x",
//     description: "Siren X is a secure all-in-one ",
//     image: sirenx,
//     subtitle: " CRM platform.",
//   },
//   {
//     id: 6,
//     title: "L'imprimante",
//     slug: "l-imprimante",
//     description:
//       "L'imprimante is a SaaS copy-trading bot fully integrated with",
//     image: limprente,
//     subtitle: " Telegram and MT5.",
//   },
// ];

// // Debounce utility function
// function debounce(func: () => void, wait: number) {
//   let timeout: NodeJS.Timeout | null = null; // Initialize to null for safety

//   // The function returned by debounce is the one that takes time and context
//   return function executedFunction() {
//     const later = () => {
//       if (timeout !== null) {
//         clearTimeout(timeout);
//       }
//       func(); // Call the original function without arguments
//     };

//     if (timeout !== null) {
//       clearTimeout(timeout);
//     }
//     timeout = setTimeout(later, wait);
//   };
// }

// export default function App() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [slidesToShow, setSlidesToShow] = useState(3);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const totalSlides = projects.length;


//   // --- Responsive Slides Logic ---
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 640) setSlidesToShow(1);
//       else if (window.innerWidth < 1024) setSlidesToShow(2);
//       else setSlidesToShow(3);
//     };
//     handleResize();

//     setCurrentSlide (slidesToShow - 1) 

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // --- Helper: Get Card Width and Gap ---
//   // This calculates the total width one slide needs to scroll
//   const getScrollWidth = () => {
//     if (!scrollContainerRef.current) return 0;
//     const card = scrollContainerRef.current.children[0] as HTMLElement;
//     if (!card) return 0;

//     const cardWidth = card.clientWidth;
//     // Get gap from the parent's style (gap-6 = 1.5rem = 24px)
//     const gap =
//       parseFloat(getComputedStyle(scrollContainerRef.current).gap) || 24;
//     return cardWidth + gap;
//   };

//   // --- Helper: Programmatic Scrolling ---
//   const scrollToSlide = (index: number) => {
//     if (!scrollContainerRef.current) return;
//     const scrollWidth = getScrollWidth();
//     scrollContainerRef.current.scrollTo({
//       left: index * scrollWidth,
//       behavior: "smooth",
//     });
//   };

//   // --- Resize Correction ---
//   // If window resizes, correct the slide index and scroll position
//   useEffect(() => {
//     const maxIndex = Math.max(0, totalSlides - slidesToShow);
//     if (currentSlide > maxIndex) {
//       setCurrentSlide(maxIndex);
//       scrollToSlide(maxIndex);
//     }
//   }, [slidesToShow, currentSlide, totalSlides]);

//   // --- Handlers: Buttons and Dots ---
//   const handlePrev = () => {
//     const newIndex = Math.max(0, currentSlide - 1);
//     scrollToSlide(newIndex);
//     // We don't need setCurrentSlide here, onScroll will handle it
//   };

//   const handleNext = () => {
//     const maxIndex = Math.max(0, totalSlides - slidesToShow);
//     const newIndex = Math.min(maxIndex, currentSlide + 1);
//     scrollToSlide(newIndex);
//   };

//   const handleDotClick = (index: number) => {
//     const maxIndex = Math.max(0, totalSlides - slidesToShow);
//     const newIndex = Math.min(index, maxIndex);
//     scrollToSlide(newIndex);
//   };

//   // --- Handler: OnScroll (Source of Truth) ---
//   // This updates the state based on the *actual* scroll position
//   const handleScroll = useCallback(() => {
//     if (!scrollContainerRef.current) return;

//     const scrollWidth = getScrollWidth();
//     if (scrollWidth === 0) return;

//     const scrollLeft = scrollContainerRef.current.scrollLeft;
//     const slide = Math.round(scrollLeft / scrollWidth);

//     // Prevent over-scrolling from setting a bad index
//     const maxIndex = Math.max(0, totalSlides - slidesToShow);
//     const boundedSlide = Math.min(Math.max(0, slide), maxIndex);

//     setCurrentSlide(boundedSlide);
//   }, [slidesToShow, totalSlides]);

//   // Debounce the scroll handler to avoid janky state updates during animation
//   const debouncedHandleScroll = useCallback(debounce(handleScroll, 100), [
//     handleScroll,
//   ]);

//   // --- Button Disabled State ---
//   const isAtStart = currentSlide === 0;
//   const isAtEnd = currentSlide >= totalSlides - slidesToShow;

//   return (
//     <div className="w-[90%] mx-auto scroll-mt-24" id="ourwork">
//       <div className="">
//         {/* Header */}
//         <div className="flex justify-center mb-4">
//           <Image src={ourworkheader} alt="" className="w-16 sm:w-20" />
//         </div>

//         <div className="relative mb-6 px-6 sm:px-0">
//           {/* ... (Your background blur divs) ... */}
//           <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
//             <div className="w-[100px] h-[200px] rounded-full bg-[#57a6de37] blur-3xl " />
//           </div>
//           <div className="absolute left-3/4 top-0 flex pointer-events-none">
//             <div className="w-[100px] h-[200px] rounded-full bg-[#57a6de2a] blur-3xl " />
//           </div>

//           <div className="flex gap-6 items-center justify-center mb-3">
//             <span className="h-0.5 w-10 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
//             <h3 className=" text-lg xs:text-[22px] md:text-3xl lg:text-5xl font-bold text-[#09325E]">
//               Our work
//             </h3>
//             <span className="h-0.5 w-10 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
//           </div>
//           <p className="text-sm sm:text-[#6b7280] text-center">
//             Real projects, real results. See what we&apos;ve built for our
//             partners.
//           </p>
//         </div>

//         {/* Carousel */}
//         <div className="relative select-none ">
//           {/* Navigation Arrows */}
//           <div className="absolute -left-6 top-1/3 -translate-y-1/3 z-10">
//             <div
//               className={`relative hidden sm:flex items-center justify-center transition-transform active:scale-90`} // 🔥 moved active:scale-90 here
//             >
//               {/* Background button (z-0) */}
//               <button
//                 className="absolute inset-0 -translate-x-0.5 translate-y-1 bg-[#2F7CDC] rounded-full shadow-lg z-0"
//                 aria-hidden="true"
//                 tabIndex={-1}
//               ></button>

//               {/* Foreground button (z-10) */}
//               <button
//                 onClick={handlePrev}
//                 disabled={isAtStart}
//                 aria-disabled={isAtStart}
//                 className={`relative z-10 w-10 h-10 text-[#0066ff] bg-white border border-[#d9d9d9] rounded-full shadow-lg items-center justify-center transition-all hidden sm:flex ${
//                   isAtStart
//                     ? "text-[#0066ff3b] cursor-not-allowed"
//                     : "hover:bg-gray-50"
//                 }`}
//                 aria-label="Previous slide"
//               >
//                 <ArrowLeft className="w-6 h-6" />
//               </button>
//             </div>
//           </div>

//           <div className="absolute -right-6 top-1/3 -translate-y-1/3 z-10">
//             <div className="relative hidden sm:flex items-center justify-center transition-transform duration-150 ease-out active:scale-90">
//               {/* Background button (z-0) */}
//               <button
//                 className="absolute inset-0 translate-x-1 translate-y-1 bg-[#2F7CDC] rounded-full shadow-lg z-0"
//                 aria-hidden="true"
//                 tabIndex={-1}
//               ></button>

//               {/* Foreground button (z-10) */}
//               <button
//                 onClick={handleNext}
//                 disabled={isAtEnd}
//                 aria-disabled={isAtEnd}
//                 className={`relative z-10 w-10 h-10 text-[#0066ff] bg-white border border-[#d9d9d9] rounded-full shadow-lg items-center justify-center transition-all hidden sm:flex ${
//                   isAtEnd
//                     ? "text-[#0066ff3b] cursor-not-allowed"
//                     : "hover:bg-gray-50"
//                 }`}
//                 aria-label="Next slide"
//               >
//                 <ArrowRight className="w-6 h-6" />
//               </button>
//             </div>
//           </div>

//           {/* Slider */}
//           <div
//             className="mx-2 sm:mx-8 overflow-x-auto hide-scrollbar scroll-smooth snap-x snap-mandatory flex justify-around  gap-2 sm:gap-3 cursor-grab active:cursor-grabbing touch-pan-x"
//             ref={scrollContainerRef}
//             onScroll={debouncedHandleScroll}
//           >
//             {projects.map((project) => (
//               <div
//                 key={project.id}
//                 className={` shrink-0 py-2 w-[168px] sm:w-[230px] md:w-[320px] ml-1 mt-2 sm:ml-2 ${
//                   project.id === 6 && "mr-4"
//                 }  `}
//               >
//                 <ProjectCard
//                   title={project.title}
//                   description={project.description}
//                   image={project.image}
//                   subtitle={project.subtitle}
//                   slug={project.slug}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Pagination Dots */}
//       <div className="flex justify-center gap-2 mt-6">
//         {/* We only need (totalSlides - slidesToShow + 1) dots */}
//         {Array.from({
//           length: Math.max(0, totalSlides - slidesToShow  + 1),
//         }).map((_, index) => (
//           <button
//             key={index}
//             onClick={() => handleDotClick(index)}
//             className={`transition-all rounded-full ${
//               index === currentSlide
//                 ? "w-8 h-2 bg-[#0066ff]"
//                 : "w-2 h-2 bg-[#cbd5e1] hover:bg-[#94a3b8]"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

import clickup from "@/public/images/projects/clickupProject.svg";
import limprente from "@/public/images/projects/limprente.svg";
import twice from "@/public/images/projects/twice.svg";
import vibemarketing from "@/public/images/projects/VibeMarketing.svg";
import porteiro from "@/public/images/projects/Porteiro.svg";
import sirenx from "@/public/images/projects/SirenX.svg";
import ourworkheader from "@/public/images/ourWorkImage.svg";

const projects = [
  { id: 1, title: "ClickUp", slug: "clickup", description: "We built an AI app builder powered by ClickUp AI via the", image: clickup, subtitle: " database." },
  { id: 2, title: "Twice", slug: "twice", description: "Twice is an AI social app unifying ", image: twice, subtitle: " networks, calls, messages, NFC and locations." },
  { id: 3, title: "VibeMarketing", slug: "vibe-marketing", description: "An interactive AI agent strategist for SaaS, brand campaigns, and ", image: vibemarketing, subtitle: " social media growth." },
  { id: 4, title: "Porteiro", slug: "porteiro", description: "Porteiro is an AI-powered platform for effortless service booking.", image: porteiro, subtitle: " effortless service booking." },
  { id: 5, title: "Siren X", slug: "siren-x", description: "Siren X is a secure all-in-one ", image: sirenx, subtitle: " CRM platform." },
  { id: 6, title: "L'imprimante", slug: "l-imprimante", description: "L'imprimante is a SaaS copy-trading bot fully integrated with", image: limprente, subtitle: " Telegram and MT5." },
];

export default function OurWorkCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const updateState = () => {
      setCurrent(api.selectedScrollSnap());
      setIsAtStart(api.canScrollPrev() === false);
      setIsAtEnd(api.canScrollNext() === false);
    };

    api.on("select", updateState);
    updateState();
  }, [api]);

  const handlePrev = () => api?.scrollPrev();
  const handleNext = () => api?.scrollNext();

  return (
    <div className="w-[90%] mx-auto scroll-mt-24 relative" id="ourwork">
      {/* Header */}
      <div className="flex justify-center mb-4">
        <Image src={ourworkheader} alt="" className="w-16 sm:w-20" />
      </div>

      <div className="flex flex-col items-center mb-6">
        <h3 className="text-lg xs:text-[22px] md:text-3xl lg:text-5xl font-bold text-[#09325E] mb-2">
          Our Work
        </h3>
        <p className="text-sm sm:text-[#6b7280] text-center">
          Real projects, real results. See what we&apos;ve built for our partners.
        </p>
      </div>

      {/* Carousel */}
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          slidesToScroll: 1,
        }}
        className="relative w-full"
      >
        <CarouselContent className="gap-2">
          {projects.map((project) => (
            <CarouselItem
              key={project.id}
              className={`
                shrink-0
                basis-[60%]
                sm:basis-[50%]
                md:basis-[40%]   
                ds:basis-[35%]
                lg:basis-[30%]
                xl:basis-[25%]    
                transition-all
                py-3 ml-1 mt-2 sm:ml-2 ${
             project.id === 6 && "mr-4"}

              `}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                subtitle={project.subtitle}
                slug={project.slug}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom Previous Button */}
        <div className="absolute -left-6 top-1/3 -translate-y-1/3 z-10">
          <div className="relative hidden sm:flex items-center justify-center transition-transform active:scale-90">
            {/* Blue shadow background */}
            <button
              className="absolute inset-0 -translate-x-0.5 translate-y-1 bg-[#2F7CDC] rounded-full shadow-lg z-0"
              aria-hidden="true"
              tabIndex={-1}
            />
            {/* White foreground */}
            <button
              onClick={handlePrev}
              disabled={isAtStart}
              aria-disabled={isAtStart}
              className={`relative z-10 w-10 h-10 flex items-center justify-center text-[#0066ff] bg-white border border-[#d9d9d9] rounded-full shadow-lg transition-all ${
                isAtStart
                  ? "text-[#0066ff3b] cursor-not-allowed"
                  : "hover:bg-gray-50"
              }`}
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Custom Next Button */}
        <div className="absolute -right-6 top-1/3 -translate-y-1/3 z-10">
          <div className="relative hidden sm:flex items-center justify-center transition-transform active:scale-90">
            {/* Blue shadow background */}
            <button
              className="absolute inset-0 translate-x-1 translate-y-1 bg-[#2F7CDC] rounded-full shadow-lg z-0"
              aria-hidden="true"
              tabIndex={-1}
            />
            {/* White foreground */}
            <button
              onClick={handleNext}
              disabled={isAtEnd}
              aria-disabled={isAtEnd}
              className={`relative z-10 w-10 h-10 flex items-center justify-center text-[#0066ff] bg-white border border-[#d9d9d9] rounded-full shadow-lg transition-all ${
                isAtEnd
                  ? "text-[#0066ff3b] cursor-not-allowed"
                  : "hover:bg-gray-50"
              }`}
              aria-label="Next slide"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </Carousel>

      {/* Pagination dots */}
      <div className="text-muted-foreground py-2 text-center text-sm  flex  justify-center items-center gap-2">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`transition-all rounded-full ${
              index === current
                ? "w-8 h-2 bg-[#0066ff]"
                : "w-2 h-2 bg-[#cbd5e1] hover:bg-[#94a3b8]"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}



