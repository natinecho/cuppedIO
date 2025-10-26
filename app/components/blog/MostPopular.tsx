// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";
// import { Search } from "lucide-react";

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

// export default function MostPopular() {
//   const [search, setSearch] = useState("");

//   const filtered = articles.filter((a) =>
//     a.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-12">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
//         <div>
//           <p className="text-sm text-gray-400 mb-1">• Blogs & articles</p>
//           <h2 className="text-3xl font-semibold text-gray-900">
//             Most popular articles
//           </h2>
//         </div>

//         {/* Search Bar */}
//         <div className="relative mt-4 md:mt-0 w-full md:w-64">
//           <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
//           <input
//             type="text"
//             placeholder="search"
//             className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Articles Grid */}
//       <div className="overflow-x-auto pb-4 scrollbar-hide">
//         <div className="flex gap-6 snap-x snap-mandatory w-max">
//           {filtered.map((article) => (
//             <Link
//               key={article.id}
//               href="/blog/mobile-app-development-trends-2025"
//               className="w-90 shrink-0 text-start bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start cursor-pointer"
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
//                   <span className="absolute top-3 left-3 text-white bg-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full">
//                     New
//                   </span>
//                 )}
//               </div>

//               <div className="p-5 rounded-b-2xl">
//                 <h3 className="font-semibold text-lg leading-snug mb-2">
//                   {article.title}
//                 </h3>
//                 <p className="text-sm line-clamp-2">{article.description}</p>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
// components/blog/MostPopular.tsx

// components/blog/MostPopular.tsx
"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

import textureBg from "@/public/images/bgtexture.svg";
import notfoundIcon from "@/public/images/Empty-bro.svg";

interface Article {
  id: number;
  title: string;
  description: string;
  image: string;
  isNew: boolean;
  popular?: boolean;
  tag?: string;
}

interface MostPopularProps {
  articles: Article[];
  search: string;
  setSearch: (s: string) => void;
}

const getCardScrollWidth = (container: HTMLDivElement | null): number => {
  if (!container) return 0;
  const card = container.querySelector("a.shrink-0") as HTMLElement;
  return card ? card.offsetWidth + 24 : 324;
};

export default function MostPopular({
  articles,
  search,
  setSearch,
}: MostPopularProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [visiblePages, setVisiblePages] = useState(1);

  useEffect(() => {
    const updateVisiblePages = () => {
      const container = scrollRef.current;
      if (!container) return;
      const card = container.querySelector("a.shrink-0") as HTMLElement;
      if (card) {
        const containerWidth = container.offsetWidth;
        const cardWidthWithGap = card.offsetWidth + 24;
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

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const cardWidth = getCardScrollWidth(container);
      const newPage = Math.round(
        scrollPosition /
          (visiblePages === 1 ? cardWidth : container.offsetWidth)
      );
      setCurrentPage(newPage);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [visiblePages]);

  const scrollToPage = (pageIndex: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const isSingleCardView = visiblePages === 1;
    const scrollAmount = isSingleCardView
      ? getCardScrollWidth(container) * pageIndex
      : container.offsetWidth * pageIndex;

    container.scrollTo({ left: scrollAmount, behavior: "smooth" });
    setCurrentPage(pageIndex);
  };

  return (
    <div className="relative px-4 py-6 sm:py-12">
      {/* Header */}
          {/* Decorative background */}
          {articles.length > 0 && (
            <div className="absolute inset-x-0 top-1/3 h-44 ">
              <Image
                src={textureBg}
                alt="texture"
                fill
                className="object-fit"
                priority
              />
            </div>
          )}
      <div className="max-w-7xl mx-auto z-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <p className="text-xs text:text-sm text-gray-400 mb-1">• Blogs & articles</p>
            <h2 className="text-lg sm:text-3xl font-semibold text-gray-900">
              Most popular articles
            </h2>
          </div>

          <div className="relative mt-4 md:mt-0 w-full md:w-64">
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>


        {/* Articles Section */}
        <div
          ref={scrollRef}
          className="w-full overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory hide-scrollbar"
        >
          {articles.length > 0 ? (
            <div className="flex gap-6 w-max">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.id}`}
                  className="w-72 sm:w-90 shrink-0 text-start bg-[#d9d9d97e] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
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
                      <span className="absolute top-3 left-3 text-white bg-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </div>

                  <div className="p-5 rounded-b-2xl">
                    <h3 className="font-semibold text-lg mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Image
                src={notfoundIcon}
                alt="404 not found"
                className="w-60 sm:w-80 h-auto"
              />
              <div className="text-3xl font-bold"> No blog gound</div>
            </div>
          )}
        </div>
      </div>

      {/* Pagination Dots */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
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
      )}
    </div>
  );
}
