"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";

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

export default function MostPopular() {
  const [search, setSearch] = useState("");

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <p className="text-sm text-gray-400 mb-1">• Blogs & articles</p>
          <h2 className="text-3xl font-semibold text-gray-900">
            Most popular articles
          </h2>
        </div>

        {/* Search Bar */}
        <div className="relative mt-4 md:mt-0 w-full md:w-64">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="search"
            className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.id}
            href="/blog/mobile-app-development-trends-2025"
            className="bg-[#09325E] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 block"
          >
            <div className="relative">
              <Image
                src={article.image}
                alt={article.title}
                width={400}
                height={250}
                className="rounded-2xl object-cover w-full h-56"
              />
              {article.isNew && (
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  New
                </span>
              )}
            </div>

            <div className="bg-[#09325E] text-white p-5 rounded-b-2xl">
              <h3 className="font-semibold text-lg leading-snug mb-2">
                {article.title}
              </h3>
              <p className="text-sm text-blue-100 line-clamp-2">
                {article.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
