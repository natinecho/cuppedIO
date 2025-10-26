// import BlogHero from "../components/blog/BlogHero";
// // import BlogGrid from "../components/BlogGrid";
// import FeaturedArticle from "../components/blog/FeaturedArticle";
// import MostPopular from "../components/blog/MostPopular";
// import LatestInsights from "../components/blog/LatestInsights";
// export default function BlogPage() {
//   return (
//     <main className="mt-20">
//       <BlogHero />
//       <FeaturedArticle />
//       <MostPopular />
//       <LatestInsights title="Latest insights and trends" />
//       {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         <BlogGrid />
//       </section> */}
//     </main>
//   );
// }

// app/blog/page.tsx or app/page.tsx

"use client";

import { useState, useMemo } from "react";
import BlogHero from "../components/blog/BlogHero";
// import BlogGrid from "../components/BlogGrid";
import FeaturedArticle from "../components/blog/FeaturedArticle";
import MostPopular from "../components/blog/MostPopular";
import LatestInsights from "../components/blog/LatestInsights";
// Re-defining the data with new fields for filtering

import { ALL_ARTICLES } from "@/public/files/blogs";


export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  // Filter the articles based on search and tag selection
  const filteredArticles = useMemo(() => {
    return ALL_ARTICLES.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(search.toLowerCase());
      const matchesTag = selectedTag === "All" || article.tag === selectedTag;
      return matchesSearch && matchesTag;
    });
  }, [search, selectedTag]);

  // Separate articles for the two main sections
  const mostPopularArticles = useMemo(() => {
    return filteredArticles.filter(a => a.popular);
  }, [filteredArticles]);

  const latestInsightsArticles = useMemo(() => {
    return filteredArticles.filter(a => !a.popular);
  }, [filteredArticles]);
  
  const handleTagSelect = (tag: string) => {
      setSelectedTag(tag);
      setSearch(""); // Reset search when a new tag is selected for clarity
  }
  
  return (
    <div className="bg-white mt-20">
      {/* Blog Page Header */}
     <BlogHero />
      {/* Featured Article & Tag Filter */}
      {/* The featured article content is static in the component, but it now contains the TagFilter */}
      <FeaturedArticle 
          selectedTag={selectedTag} 
          onTagSelect={handleTagSelect} 
      />

      {/* Most Popular Articles (Horizontal Scroll) */}
      <MostPopular 
          articles={mostPopularArticles} 
          search={search} 
          setSearch={setSearch} 
      />

      {/* Latest Insights and Trends (Grid with Pagination) */}
      <LatestInsights 
          title="Latest insights and trends" 
          articles={latestInsightsArticles} 
      />
      
      {/* Placeholder for Footer component (as seen in the screenshot) */}
      <footer className="h-40 bg-gray-50 border-t border-gray-100 flex items-center justify-center">
        <p className="text-gray-500">Footer Component Placeholder</p>
      </footer>
    </div>
  );
}