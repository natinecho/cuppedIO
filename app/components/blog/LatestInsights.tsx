// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState, useEffect } from "react";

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
//   {
//     id: 4,
//     title: "Mobile App Development Trends 2025: 5 Keys to a Future-Proof App",
//     description:
//       "In 2025, the mobile app landscape is evolving at breakneck speed. Driven by powerful technological innovations and...",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 5,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 6,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 7,
//     title: "Mobile App Development Trends 2025: 5 Keys to a Future-Proof App",
//     description:
//       "In 2025, the mobile app landscape is evolving at breakneck speed. Driven by powerful technological innovations and...",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 8,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
//   {
//     id: 9,
//     title: "Lorempsumlorempsum",
//     description:
//       "Sed me virtute.NewNewNew Se enim Sed me virtute.NewNewNew Se enim Sedvirtute.NewNe",
//     image: "/images/blog-featured.PNG",
//     isNew: true,
//   },
// ];

// export default function LatestInsights({ title }: { title: string }) {
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search]);

//   const filtered = articles.filter((a) =>
//     a.title.toLowerCase().includes(search.toLowerCase())
//   );

//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filtered.length / itemsPerPage);

//   const handlePageChange = (pageNumber: number) => {
//     setCurrentPage(pageNumber);
//   };

//   const renderPageNumbers = () => {
//     const pageNumbers = [];
//     for (let i = 1; i <= totalPages; i++) {
//       pageNumbers.push(
//         <button
//           key={i}
//           onClick={() => handlePageChange(i)}
//           className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200
//             ${
//               currentPage === i
//                 ? "bg-blue-600 text-white"
//                 : "border border-gray-200 text-gray-700 hover:bg-gray-300"
//             }`}
//         >
//           {i}
//         </button>
//       );
//     }
//     return pageNumbers;
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-12">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
//         <div>
//           <p className="text-sm text-gray-400 mb-1">• Blogs & articles</p>
//           <h2 className="text-3xl font-semibold text-gray-900">
//             {title ? title : ""}
//           </h2>
//         </div>
//       </div>

//       {/* Articles Grid */}
//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 min-h-[500px]">
//         {currentItems.map((article) => (
//           <Link
//             key={article.id}
//             href="/blog/mobile-app-development-trends-2025"
//             className="shrink-0 text-start bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
//           >
//             <div className="relative">
//               <Image
//                 src={article.image}
//                 alt={article.title}
//                 width={400}
//                 height={250}
//                 className="rounded-2xl object-cover w-full h-56 group-hover:scale-110 transition-transform duration-500"
//               />
//               {article.isNew && (
//                 <span className="absolute top-3 left-3   text-white bg-blue-600   text-xs font-semibold px-2 py-0.5 rounded-full">
//                   New
//                 </span>
//               )}
//             </div>

//             <div className=" p-5 rounded-b-2xl">
//               <h3 className="font-semibold text-lg leading-snug  mb-2">
//                 {article.title}
//               </h3>
//               <p className="text-sm line-clamp-2">{article.description}</p>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* --- Pagination Controls (Updated) --- */}
//       {filtered.length > itemsPerPage && ( // Only show pagination if there are more items than can fit on one page
//         <div className="flex justify-center items-center gap-2 mt-12">

//           <div className="flex gap-2">
//             {renderPageNumbers()}
//           </div>
//         </div>
//       )}
//       {/* --- End Pagination Controls --- */}
//     </div>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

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

interface LatestInsightsProps {
    title: string;
    articles: Article[]; // Filtered articles are passed here
}

export default function LatestInsights({ title, articles }: LatestInsightsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Reset page when the articles prop changes (i.e., when search/tag filters change)
  useEffect(() => {
    setCurrentPage(1);
  }, [articles]);

  const filtered = articles; // Articles are already filtered by the parent
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Smooth scroll to the top of the section when page changes
    const sectionTop = document.getElementById('latest-insights-section')?.offsetTop || 0;
    window.scrollTo({ top: sectionTop - 100, behavior: 'smooth' });
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200
            ${
              currentPage === i
                ? "bg-blue-600 text-white"
                : "border border-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          {i}
        </button>
      );
    }
    return pageNumbers;
  };

  return (
    <div id="latest-insights-section" className="max-w-7xl mx-auto px-4 py-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <p className="text-xs text:text-sm text-gray-400 mb-1">• Blogs & articles</p>
          <h2 className="text-lg sm:text-3xl font-semibold text-gray-900">
            {title}
          </h2>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
        {currentItems.length > 0 ? (
          currentItems.map((article) => (
          <Link
            key={article.id}
            href="/blog/mobile-app-development-trends-2025"
            className="shrink-0 text-start bg-[#d9d9d958] hover:bg-[#09325E] hover:text-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 block snap-start"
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
                <span className="absolute top-3 left-3   text-white bg-blue-600   text-xs font-semibold px-2 py-0.5 rounded-full">
                  New
                </span>
              )}
            </div>

            <div className=" p-5 rounded-b-2xl">
              <h3 className="font-semibold text-lg leading-snug  mb-2">
                {article.title}
              </h3>
              <p className="text-sm line-clamp-2">{article.description}</p>
            </div>
          </Link>
          ))
        ) : (
            <div className="w-full flex flex-col items-center justify-center py-12">
              <Image src={notfoundIcon} alt="404 not found" className="w-60 sm:w-80 h-auto" />
               <div className="text-3xl font-bold"> No blog gound</div>
            </div>
        )}
      </div>

      {/* Number-based Pagination Controls */}
      {filtered.length > itemsPerPage && (
        <div className="flex justify-center items-center gap-2 mt-12">
          <div className="flex gap-2">
            {renderPageNumbers()}
          </div>
        </div>
      )}
    </div>
  );
}