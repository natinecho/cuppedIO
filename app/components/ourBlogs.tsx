"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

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

export default function BlogSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const [visiblePages, setVisiblePages] = useState(1);
  
    useEffect(() => {
      const updateVisiblePages = () => {
        const container = scrollRef.current;
        if (!container) return;
  
        const card = container.querySelector(
          "div.w-full, div.sm\\:w-80"
        ) as HTMLElement;
        if (card) {
          const containerWidth = container.offsetWidth;
          const cardWidth = card.offsetWidth + 24; // account for gap
          const count = Math.max(1, Math.floor(containerWidth / cardWidth));
          setVisiblePages(count);
        }
      };
  
      updateVisiblePages();
      window.addEventListener("resize", updateVisiblePages);
      return () => window.removeEventListener("resize", updateVisiblePages);
    }, []);
  
    const totalPages = Math.ceil(articles.length / visiblePages);

  // 🔹 Update page on scroll
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const newPage = Math.round(
        container.scrollLeft / container.offsetWidth
      );
      setCurrentPage(newPage);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔹 Scroll to a specific card
  const scrollToPage = (pageIndex: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = container.offsetWidth * pageIndex;
    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white ">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-4xl sm:text-5xl text-center font-bold text-[#09325E] mb-2">Our Blog</h2>
        <p className="text-gray-500 mb-10 text-center">
          Insights, trends, and stories from the world of tech.
        </p>

        {/* Blog Cards */}
        <div
          ref={scrollRef}
          className="w-full flex justify-center gap-6 overflow-x-auto pb-4 mb-4 scroll-smooth snap-x snap-mandatory hide-scrollbar"
        >
          {articles.map((article) => (
            <Link
              key={article.id}
              href="/blog/mobile-app-development-trends-2025"
              className="shrink-0 text-start  w-80 bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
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
                <h3 className="font-semibold text-lg leading-snug mb-2">
                  {article.title}
                </h3>
                <p className="text-sm  line-clamp-2">
                  {article.description}
                </p>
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
            className="w-44 text-center bg-[#09325E] text-white font-bold rounded-full px-3 py-2 sm:px-6 sm:py-3 hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
          >
            See our Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
