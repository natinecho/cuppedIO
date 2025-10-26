// "use client";

// import { Star } from "lucide-react";
// import { TiStarFullOutline } from "react-icons/ti";

// import { useState, useRef, useEffect } from "react";
// import { testimonials } from "@/public/files/testimonial";
// import Image from "next/image";

// export default function Testimonials() {
//   const [currentPage, setCurrentPage] = useState(0);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const [visiblePages, setVisiblePages] = useState(1);

//   useEffect(() => {
//     const updateVisiblePages = () => {
//       const container = scrollContainerRef.current;
//       if (!container) return;

//       const card = container.querySelector(
//         "div.w-full, div.sm\\:w-80"
//       ) as HTMLElement;
//       if (card) {
//         const containerWidth = container.offsetWidth;
//         const cardWidth = card.offsetWidth + 24; // account for gap
//         const count = Math.max(1, Math.floor(containerWidth / cardWidth));
//         setVisiblePages(count);
//       }
//     };

//     updateVisiblePages();
//     window.addEventListener("resize", updateVisiblePages);
//     return () => window.removeEventListener("resize", updateVisiblePages);
//   }, []);

//   const totalPages = Math.floor(testimonials.length / visiblePages);
//   // ✅ Scroll to page when dot is clicked
//   const scrollToPage = (pageIndex: number) => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     const containerWidth = container.offsetWidth;
//     container.scrollTo({
//       left: pageIndex * containerWidth,
//       behavior: "smooth",
//     });

//     setCurrentPage(pageIndex);
//   };

//   // ✅ Update dot state when scrolling manually
//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     const handleScroll = () => {
//       const containerWidth = container.offsetWidth;
//       const scrollLeft = container.scrollLeft;
//       const newPage = Math.round(scrollLeft / containerWidth);
//       if (newPage !== currentPage) {
//         setCurrentPage(newPage);
//       }
//     };

//     container.addEventListener("scroll", handleScroll);
//     return () => container.removeEventListener("scroll", handleScroll);
//   }, [currentPage]);

//   return (
//     <section className="relative py-16 bg-white scroll-mt-24" id="testimonial">
//       <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
//         <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de37] blur-3xl " />
//       </div>
//       <div className="absolute left-3/4 top-0  flex pointer-events-none">
//         <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de2a] blur-3xl " />
//       </div>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="flex justify-center gap-1 mb-4">
//             {[...Array(5)].map((_, i) => (
//               <TiStarFullOutline
//                 key={i}
//                 className="w-6 h-6 fill-orange-500 text-orange-500"
//               />
//             ))}
//           </div>
//           <div className="flex gap-3 items-center justify-center">
//             <span className="h-0.5 w-12 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />

//             <h2 className="text-[#09325E] text-lg xs:text-2xl sm:text-4xl font-bold mb-3">
//               Our clients say it better than we ever could
//             </h2>
//             <span className="h-0.5 w-12 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
//           </div>

//           <p className="text-gray-500">
//             Stories from people who turned their ideas into successful projects
//           </p>
//         </div>

//         {/* Testimonials */}
//         <div className="overflow-hidden">
//           <div
//             ref={scrollContainerRef}
//             className="flex gap-6 overflow-x-auto pb-4 mb-8 scroll-smooth snap-x snap-mandatory hide-scrollbar"
//           >
//             {testimonials.map((t, index) => (
//               <div
//                 key={index}
//                 className="shrink-0 w-full sm:w-80 snap-start bg-linear-to-b from-blue-50 to-transparent rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 flex flex-col"
//               >
//                 <p className="text-gray-600 text-sm mb-6 grow">{t.text}</p>

//                 <div className="mt-auto">
//                   <div className="rounded-xl p-4 -mx-2 -mb-2">
//                     <div className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-gray-200">
//                         <Image
//                           src={t.image}
//                           alt={t.name}
//                           width={40}
//                           height={40}
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                       <div>
//                         <div className="flex gap-1 mb-1">
//                           {[...Array(5)].map((_, i) => (
//                             <Star
//                               key={i}
//                               className="w-4 h-4 fill-orange-500 text-orange-500"
//                             />
//                           ))}
//                         </div>
//                         <div className="text-gray-900 text-sm">{t.name}</div>
//                         <div className="text-gray-500 text-xs">{t.title}</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Dots */}
//         <div className="flex justify-center gap-2">
//           {[...Array(totalPages)].map((_, i) => (
//             <button
//               key={i}
//               onClick={() => scrollToPage(i)}
//               className={`h-2 rounded-full transition-all duration-300 ${
//                 currentPage === i
//                   ? "w-8 bg-blue-600"
//                   : "w-2 bg-blue-200 hover:bg-blue-300"
//               }`}
//               aria-label={`Go to testimonial ${i + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { Star } from "lucide-react";
import { TiStarFullOutline } from "react-icons/ti";
import Image from "next/image";

import { testimonials } from "@/public/files/testimonial";

export default function TestimonialsSwiperEqualSlides() {
  return (
    <section className="relative py-16 bg-white scroll-mt-24" id="testimonial">
      {/* ... (Decorative backgrounds and Header remain the same) ... */}
      <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
        <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de37] blur-3xl " />
      </div>
      <div className="absolute left-3/4 top-0 flex pointer-events-none">
        <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de2a] blur-3xl " />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header content... (omitted for brevity) */}
        <div className="text-center mb-12">
          {/* ... */}
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <TiStarFullOutline
                key={i}
                className="w-6 h-6 fill-orange-500 text-orange-500"
              />
            ))}
          </div>
          <div className="flex gap-3 items-center justify-center">
            <span className="h-0.5 w-12 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
            <h2 className="text-[#09325E] text-lg xs:text-2xl sm:text-4xl font-bold mb-3">
              Our clients say it better than we ever could
            </h2>
            <span className="h-0.5 w-12 sm:w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          </div>
          <p className="text-gray-500">
            Stories from people who turned their ideas into successful projects
          </p>
        </div>

        {/* Testimonials - Swiper with Equal Slides */}
        <div className="overflow-hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={24}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{
              clickable: true,
              el: ".swiper-pagination-custom",
            }}
            className="pb-12 flex! items-stretch"
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index} className="h-auto! flex">
                <div className="bg-linear-to-b from-blue-50 to-transparent rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between w-full h-full">
                  <p className="text-gray-600 text-sm mb-6 grow">{t.text}</p>

                  <div className="mt-auto">
                    <div className="rounded-xl p-4 -mx-2 -mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-gray-200">
                          <Image
                            src={t.image}
                            alt={t.name}
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex gap-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-orange-500 text-orange-500"
                              />
                            ))}
                          </div>
                          <div className="text-gray-900 text-sm">{t.name}</div>
                          <div className="text-gray-500 text-xs">{t.title}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Custom Pagination Container */}
        <div className="swiper-pagination-custom flex justify-center gap-2 mt-4" />
      </div>
    </section>
  );
}
