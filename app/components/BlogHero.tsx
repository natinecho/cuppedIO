import Image from "next/image";
import heroImg from "@/public/images/ourClients/walk-up.svg";

export default function BlogHero() {
  return (
    <section className="bg-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered title with subtle side lines */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-6">
            <span className="h-[2px] w-24 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
            <h2 className="text-[44px] md:text-6xl font-extrabold text-[#09325E] leading-none">Our Blog</h2>
            <span className="h-[2px] w-24 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          </div>
          <p className="text-gray-500 mt-4 text-base md:text-lg">Insights, trends, and stories from the world of tech.</p>
        </div>
      </div>
    </section>
  );
}
