import Image from "next/image";
import heroImg from "@/public/images/ourClients/walk-up.svg";

export default function BlogHero() {
  const tags = ["All", "Tech trends", "Mobile Apps", "Artificial intelligence", "Social medias"];

  return (
    <section className="bg-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-5xl font-extrabold text-[#09325E]">Our Blog</h2>
          <p className="text-gray-500 mt-2">Insights, trends, and stories from the world of tech.</p>
        </div>

        {/* Tags row */}
        <div className="flex items-center justify-between mb-6 gap-3">
          <div className="flex items-center gap-3">
            {tags.map((t) => (
              <button key={t} className={`px-3 py-1 rounded-full text-sm ${t === 'All' ? 'bg-[#0D6EBD] text-white' : 'bg-gray-100 text-gray-700'}`}>
                {t}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <input placeholder="search" className="border rounded-full px-3 py-2 text-sm w-56" />
          </div>
        </div>

        {/* Top two-column area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* left: large image */}
          <div className="rounded-3xl overflow-hidden bg-gray-50 p-4">
            <div className="rounded-2xl overflow-hidden">
              <Image src={heroImg} alt="featured" className="w-full h-80 object-cover" width={800} height={520} />
            </div>
          </div>

          {/* right: featured article */}
          <div className="flex flex-col justify-center">
            <span className="inline-block bg-[#1DA1F2] text-white text-xs px-3 py-1 rounded-full mb-4">Last article</span>

            <h3 className="text-2xl lg:text-3xl font-bold text-[#0b2340] mb-4">Omnem et comitatem et tysq proclivior habet</h3>

            <p className="text-gray-600 mb-6">Omnem et comitatem et et proclivior habet omnem severitas autem amicitia liberior dulcor omnem autem sermonium ad re esse huc.Omnem et comitatem et et proclivior habet omnem severitas autem amicitia liberior dulcor omnem autem sermonium ad re esse huc.</p>

            <div className="flex items-center gap-4">
              <button className="rounded-full bg-white border-2 border-[#0D6EBD] text-[#0D6EBD] px-4 py-2 text-sm">Read more</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
