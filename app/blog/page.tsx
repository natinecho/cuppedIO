import BlogHero from "../components/blog/BlogHero";
// import BlogGrid from "../components/BlogGrid";
import FeaturedArticle from "../components/blog/FeaturedArticle";
import MostPopular from "../components/blog/MostPopular";
import LatestInsights from "../components/blog/LatestInsights";
export default function BlogPage() {
  return (
    <main className="mt-20">
      <BlogHero />
      <FeaturedArticle />
      <MostPopular />
      <LatestInsights title="Latest insights and trends" />
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <BlogGrid />
      </section> */}
    </main>
  );
}
