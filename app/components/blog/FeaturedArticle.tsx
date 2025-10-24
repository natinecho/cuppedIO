import Image from "next/image";
import TagFilter from "./TagFilter";
import ButtonCard from "../common/Button";

const FeaturedArticle = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <TagFilter />
      <div className="bg-white rounded-2xl overflow-hidden mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-48 md:h-full">
            <Image
              src="/images/blog-featured.png"
              alt="Featured article"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="p-8">
            <span className="inline-block bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
              Last article
            </span>
            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              Omnem et comitatem et tysq proclivior habet
            </h2>
            <p className="mt-4 text-gray-600">
              Omnem et comitatem et et proclivior habet omnem severitas autem
              amicitia liberior dulcior omnem autem sermonum ad re esse huc.
              Omnem et comitatem et et proclivior habet omnem severitas autem
              amicitia liberior dulcior omnem autem sermonum ad re esse huc.
            </p>
            <div className="mt-6 w-36">
              <ButtonCard content="Read more" arrow={false} calendar={false} href="#" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticle;
