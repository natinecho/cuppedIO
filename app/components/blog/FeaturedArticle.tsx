// import Image from "next/image";
// import TagFilter from "./TagFilter";
// import ButtonCard from "../common/Button";

// const FeaturedArticle = () => {
//   return (
//     <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//       <TagFilter />
//       <div className="bg-white rounded-2xl overflow-hidden mt-6">
//         <div className="grid grid-cols-1 md:grid-cols-2">
//           <div className="relative h-48 md:h-full">
//             <Image
//               src="/images/blog-featured.png"
//               alt="Featured article"
//               layout="fill"
//               objectFit="cover"
//             />
//           </div>
//           <div className="p-8">
//             <span className="inline-block bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
//               Last article
//             </span>
//             <h2 className="mt-4 text-3xl font-bold text-gray-900">
//               Omnem et comitatem et tysq proclivior habet
//             </h2>
//             <p className="mt-4 text-gray-600">
//               Omnem et comitatem et et proclivior habet omnem severitas autem
//               amicitia liberior dulcior omnem autem sermonum ad re esse huc.
//               Omnem et comitatem et et proclivior habet omnem severitas autem
//               amicitia liberior dulcior omnem autem sermonum ad re esse huc.
//             </p>
//             <div className="mt-6 w-36">
//               <ButtonCard content="Read more" arrow={false} calendar={false} href="#" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedArticle;

// components/blog/FeaturedArticle.tsx

import Image from "next/image";
import TagFilter from "./TagFilter";
// Assuming ButtonCard is in a common directory, adjust path as needed
import ButtonCard from "../common/Button";
import Link from "next/link";

// Data for the tags must be passed here
interface FeaturedArticleProps {
  selectedTag: string;
  onTagSelect: (tag: string) => void;
}

export default function FeaturedArticle({
  selectedTag,
  onTagSelect,
}: FeaturedArticleProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* TagFilter is now controlled and added here */}
      <TagFilter selectedTag={selectedTag} onTagSelect={onTagSelect} />

      {/* Main Featured Article Card */}
      <div className="bg-white rounded-3xl overflow-hidden mt-6 shadow-md border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-64 md:h-full">
            <Image
              src="/images/blogs/Blog.svg" // Use PNG as per your data, or update to match your image
              alt="Featured article"
              layout="fill"
              objectFit="cover"
              className="md:rounded-3xl"
            />
          </div>
          <div className="p-8">
            <span className="inline-block bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
              Last article
            </span>
            <h2 className="mt-4 text-base sm:text-3xl font-bold text-gray-900">
              Omnem et comitatem et tysq proclivior habet
            </h2>
            <p className="mt-4 text-xs sm:text-base text-gray-600">
              Omnem et comitatem et et proclivior habet omnem severitas autem
              amicitia liberior dulcior omnem autem sermonum ad re esse huc.
              Omnem et comitatem et et proclivior habet omnem severitas autem
              amicitia liberior dulcior omnem autem sermonum ad re esse huc.
            </p>
            <div className="mt-6 w-32 sm:w-36">
              {/* Note: I removed the unused props (arrow, calendar) from your original component's import */}
              {/* <ButtonCard content="Read more"  arrow={false} calendar={true} href="/blog/featured-article-slug" /> */}
              <Link
                href={"/blog/featured-article-slug"}
                className={
                  "bg-[#09325E] text-white text-center font-bold  flex justify-center items-center gap-2  rounded-full px-2 py-2 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer "
                }
              >
                Read more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// export default FeaturedArticle; // Removed export here to avoid confusion, but keep it in the file structure
