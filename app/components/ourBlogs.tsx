// "use client";

// import React, { useState, useRef, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";

// const articles = [
//   {
//     id: 1,
//     title: "Mobile App Development Trends 2025: 5 Keys to a Future-Proof App",
//     description:
//       "In 2025, the mobile app landscape is evolving at breakneck speed. Driven by powerful technological innovations and...",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 2,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 3,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
// ];

// export default function BlogSection() {
//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [currentPage, setCurrentPage] = useState(0);

//   const [visiblePages, setVisiblePages] = useState(1);

//     useEffect(() => {
//       const updateVisiblePages = () => {
//         const container = scrollRef.current;
//         if (!container) return;

//         const card = container.querySelector(
//           "div.w-full, div.sm\\:w-80"
//         ) as HTMLElement;
//         if (card) {
//           const containerWidth = container.offsetWidth;
//           const cardWidth = card.offsetWidth + 24; // account for gap
//           const count = Math.max(1, Math.floor(containerWidth / cardWidth));
//           setVisiblePages(count);
//         }
//       };

//       updateVisiblePages();
//       window.addEventListener("resize", updateVisiblePages);
//       return () => window.removeEventListener("resize", updateVisiblePages);
//     }, []);

//     const totalPages = Math.ceil(articles.length / visiblePages);

//   // 🔹 Update page on scroll
//   useEffect(() => {
//     const container = scrollRef.current;
//     if (!container) return;

//     const handleScroll = () => {
//       const newPage = Math.round(
//         container.scrollLeft / container.offsetWidth
//       );
//       setCurrentPage(newPage);
//     };

//     container.addEventListener("scroll", handleScroll);
//     return () => container.removeEventListener("scroll", handleScroll);
//   }, []);

//   // 🔹 Scroll to a specific card
//   const scrollToPage = (pageIndex: number) => {
//     const container = scrollRef.current;
//     if (!container) return;

//     const scrollAmount = container.offsetWidth * pageIndex;
//     container.scrollTo({
//       left: scrollAmount,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section className="bg-white ">
//       <div className="max-w-6xl mx-auto px-6">
//         {/* Header */}
//         <h2 className="text-4xl sm:text-5xl text-center font-bold text-[#09325E] mb-2">Our Blog</h2>
//         <p className="text-gray-500 mb-10 text-center">
//           Insights, trends, and stories from the world of tech.
//         </p>

//         {/* Blog Cards */}
//         <div
//           ref={scrollRef}
//           className="w-full flex justify-center gap-6 overflow-x-auto pb-4 mb-4 scroll-smooth snap-x snap-mandatory hide-scrollbar"
//         >
//           {articles.map((article) => (
//             <Link
//               key={article.id}
//               href="/blog/mobile-app-development-trends-2025"
//               className="shrink-0 text-start  w-80 bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
//             >
//               <div className="relative">
//                 <Image
//                   src={article.image}
//                   alt={article.title}
//                   width={400}
//                   height={250}
//                   className="rounded-2xl object-cover w-full h-56 group-hover:scale-110 transition-transform duration-500"
//                 />
//                 {article.isNew && (
//                   <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
//                     New
//                   </span>
//                 )}
//               </div>

//               <div className="p-5 rounded-b-2xl">
//                 <h3 className="font-semibold text-lg leading-snug mb-2">
//                   {article.title}
//                 </h3>
//                 <p className="text-sm  line-clamp-2">
//                   {article.description}
//                 </p>
//               </div>
//             </Link>
//           ))}
//         </div>

//         {/* 🔵 Pagination Dots */}
//         <div className="flex justify-center gap-2 mb-4">
//           {[...Array(totalPages)].map((_, index) => (
//             <button
//               key={index}
//               onClick={() => scrollToPage(index)}
//               className={`h-2 rounded-full transition-all duration-300 ${
//                 index === currentPage
//                   ? "w-6 bg-blue-600"
//                   : "w-2 bg-blue-200 hover:bg-blue-300"
//               }`}
//               aria-label={`Go to page ${index + 1}`}
//             />
//           ))}
//         </div>

//         {/* CTA Button */}
//         <div className="mt-12 flex items-center justify-center">
//           <Link
//             href={"/blog"}
//             className="w-44 text-center bg-[#09325E] text-white font-bold rounded-full px-3 py-2 sm:px-6 sm:py-3 hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
//           >
//             See our Blog
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import textureBg from "@/public/images/bgtexture.svg";

const articles = [
  {
    id: 1,
    title: "Mobile App Development Trends 2025: 5 Keys to a Future-Proof App",
    description:
      "In 2025, the mobile app landscape is evolving at breakneck speed. Driven by powerful technological innovations and...",
    image: "/images/blog-featured.PNG",
    isNew: true,
  },
  {
    id: 2,
    title: "Lorempsumlorempsum",
    description:
      "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
    image: "/images/blog-featured.PNG",
    isNew: true,
  },
  {
    id: 3,
    title: "Lorempsumlorempsum",
    description:
      "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
    image: "/images/blog-featured.PNG",
    isNew: true,
  },
];

// Helper function to get the width of a single card including the gap
const getCardScrollWidth = (container: HTMLDivElement | null): number => {
  if (!container) return 0;

  // Try to find the first article card (Link element)
  const card = container.querySelector("a.shrink-0") as HTMLElement;

  if (card) {
    // We get the card's width and add the Tailwind gap-6 (24px)
    return card.offsetWidth + 24;
  }

  // Fallback value (w-80 = 320px + gap-6 = 24px)
  return 344;
};

export default function BlogSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  // visiblePages state is used to determine if we are in single-card view (mobile) or multi-card view (desktop)
  const [visiblePages, setVisiblePages] = useState(1);

  // 🔹 Effect to calculate how many cards are visible
  useEffect(() => {
    const updateVisiblePages = () => {
      const container = scrollRef.current;
      if (!container) return;

      // Find a card element for its width
      const card = container.querySelector("a.shrink-0") as HTMLElement;

      if (card) {
        const containerWidth = container.offsetWidth;
        // The card width is 320px (w-80). We add the gap (24px).
        const cardWidthWithGap = card.offsetWidth + 24;

        // This calculates how many full cards can fit, which is useful for totalPages on larger screens
        const count = Math.max(
          1,
          Math.floor(containerWidth / cardWidthWithGap)
        );
        setVisiblePages(count);
      }
    };

    updateVisiblePages();
    window.addEventListener("resize", updateVisiblePages);
    return () => window.removeEventListener("resize", updateVisiblePages);
  }, []);

  const totalPages = Math.ceil(articles.length / visiblePages);

  // 🔹 Update page on scroll (for user-initiated scroll)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const cardWidth = getCardScrollWidth(container);

      // Determine the current page based on scroll position and card width
      // This is crucial for single-card snapping on mobile
      const newPage = Math.round(
        scrollPosition /
          (visiblePages === 1 ? cardWidth : container.offsetWidth)
      );

      setCurrentPage(newPage);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [visiblePages]);

  // 🔹 Scroll to a specific card - FIX APPLIED HERE
  const scrollToPage = (pageIndex: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const isSingleCardView = visiblePages === 1;
    let scrollAmount = 0;

    if (isSingleCardView) {
      // 🟢 FIX: On mobile, scroll by the width of a single card + gap
      const cardWidth = getCardScrollWidth(container);
      scrollAmount = cardWidth * pageIndex;
    } else {
      // On larger screens, scroll by the full container width
      scrollAmount = container.offsetWidth * pageIndex;
    }

    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });

    // Update currentPage immediately for better UX
    setCurrentPage(pageIndex);
  };

  return (
    <section className="relative">
      <div className="absolute top-1/3  left-0 w-full h-44">
        <Image
          src={textureBg}
          alt="texture"
          fill
          className="object-fit"
          priority
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 z-10">
        {/* Header */}
        <h2 className="text-2xl xs:text-4xl sm:text-5xl text-center font-bold text-[#09325E] mb-2">
          Our Blog
        </h2>
        <p className="text-gray-500 mb-10 text-sm xs:text-base text-center">
          Insights, trends, and stories from the world of tech.
        </p>

        {/* Blog Cards */}
        <div
          ref={scrollRef}
          // Added 'hide-scrollbar' custom CSS to tailwind config or a global CSS file for cleaner look
          className="w-full flex justify-start gap-6 sm:gap-10 md:gap-14 lg:gap-16 overflow-x-auto pb-4 mb-4 scroll-smooth snap-x snap-mandatory hide-scrollbar"
        >
          {articles.map((article) => (
            <Link
              key={article.id}
              href="/blog/mobile-app-development-trends-2025"
              // Added 'shrink-0' class for the helper function to easily target
              className="shrink-0 text-start w-80 bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
            >
              <div className="relative">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={400}
                  height={250}
                  className="rounded-2xl object-cover w-full h-56 group-hover:scale-110 transition-transform duration-500"
                />
                {article.isNew && (
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </div>

              <div className="p-5 rounded-b-2xl">
                <h3 className="font-semibold text-base xs:text-lg leading-snug mb-2">
                  {article.title}
                </h3>
                <p className="text-xs xs:text-sm line-clamp-2">{article.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* 🔵 Pagination Dots */}
        <div className="flex justify-center gap-2 mb-4">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToPage(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentPage
                  ? "w-6 bg-blue-600"
                  : "w-2 bg-blue-200 hover:bg-blue-300"
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 flex items-center justify-center">
          <Link
            href={"/blog"}
            className="w-44 text-center bg-[#09325E] text-white font-bold rounded-full px-3 py-2 sm:px-6 sm:py-3 hover:bg-linear-to-b from-[#09325E] to-[#1268C4]  border-4 border-t-8 border-[#0095FF] cursor-pointer"
          >
            See our Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
