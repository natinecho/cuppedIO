

export default function BlogHero() {
  return (
    <section className="bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered title with subtle side lines */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-6">
            <span className="h-0.5 w-12 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
            <h2 className="text-xl sm:text-3xl md:text-6xl font-extrabold text-[#09325E] leading-none">Our Blog</h2>
            <span className="h-0.5 w-12 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          </div>
          <p className="text-gray-500 mt-4 text-base md:text-lg">Insights, trends, and stories from the world of tech.</p>
        </div>
      </div>
    </section>
  );
}