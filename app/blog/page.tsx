import BlogHero from "../components/BlogHero";
import BlogGrid from "../components/BlogGrid";

export default function BlogPage() {
  return (
    <main className="mt-20">
      <BlogHero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <BlogGrid />
      </section>
    </main>
  );
}
