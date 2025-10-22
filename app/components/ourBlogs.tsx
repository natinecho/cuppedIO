import React from "react";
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
  return (
    <section className="py-16 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-4xl font-bold text-blue-900 mb-2">Our Blog</h2>
        <p className="text-gray-500 mb-10">
          Insights, trends, and stories from the world of tech.
        </p>

        {/* Blog Cards */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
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
        {/* CTA Button */}
        <div className="mt-12 flex items-center justify-center ">
          <Link href={'/blog'}  className={"w-1/5 text-center bg-[#09325E] text-white font-bold  rounded-full px-6 py-3  hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer "}>
            See our Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
