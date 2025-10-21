import BlogCard from './BlogCard';

const sample = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  title: "Lorempsumlorempusm",
  excerpt: "Sed me virtute NeweNewNew See enim Sed me virtute NewNewNew See enim Sed..",
  image: `/images/ourClients/${["client1","clickup","pipedrive"][i % 3]}.svg`,
  tag: "New",
}));

export default function BlogGrid() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="w-2 h-2 rounded-full bg-[#0D6EBD] inline-block" />
        <h3 className="text-sm text-gray-500">Blogs & articles</h3>
      </div>
      <h4 className="text-2xl font-bold mb-6">Most popular articles</h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sample.map((s) => (
          <BlogCard key={s.id} {...s} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <nav className="inline-flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-[#09325E] text-white">1</button>
          <button className="w-8 h-8 rounded-full border">2</button>
          <button className="w-8 h-8 rounded-full border">3</button>
        </nav>
      </div>
    </div>
  );
}
