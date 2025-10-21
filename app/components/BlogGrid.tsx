import BlogCard from "./BlogCard";

const images = ["client1", "clickup", "pipedrive"] as const;

const popular = images.map((name, i) => ({
  id: i + 1,
  title: i === 0
    ? "Mobile App Development Trends 2025: 5 Keys to a Future-Proof App"
    : "Lorempsumlorempusm",
  excerpt:
    "Sed me virtute NewNewNew Se enim Sed me virtute NewNewNew Se enim Sed virtute.",
  image: `/images/ourClients/${name}.svg`,
  tag: "New",
}));

const insights = images.map((name, i) => ({
  id: i + 10,
  title: "Lorempsumlorempusm",
  excerpt:
    "Sed me virtute NewNewNew Se enim Sed me virtute NewNewNew Se enim Sed virtute.",
  image: `/images/ourClients/${name}.svg`,
  tag: "New",
}));

export default function BlogGrid() {
  return (
    <div className="space-y-14">
      {/* Most popular */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#0D6EBD] inline-block" />
            <h3 className="text-sm text-gray-500">Blogs & articles</h3>
          </div>
          <div className="hidden md:block">
            <input placeholder="search" className="border rounded-full px-3 py-2 text-sm w-56" />
          </div>
        </div>
        <h4 className="text-2xl font-bold mb-6">Most popular articles</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((s) => (
            <BlogCard key={s.id} variant="popular" {...s} />
          ))}
        </div>
      </section>

      {/* Latest insights and trends */}
      <section>
        <div className="flex items-center gap-3 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#0D6EBD] inline-block" />
          <h3 className="text-sm text-gray-500">Blogs & articles</h3>
        </div>
        <h4 className="text-2xl font-bold mb-6">Latest insights and trends</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((s) => (
            <BlogCard key={s.id} variant="insight" {...s} />
          ))}
        </div>
      </section>

      {/* Simple pagination to mimic dots at the bottom of screenshot could go here later */}
    </div>
  );
}
