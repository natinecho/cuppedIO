import { blogs } from "@/public/files/blogs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import user1 from "@/public/images/user1.svg";
import React from "react";
import type { ContentBlock } from "@/public/files/blogs";

import RelatedBlogs from "@/app/components/blog/RelatedBlogs";
import notfoundIcon from "@/public/images/404_Error_Page.svg";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Image src={notfoundIcon} alt="404 not found" className="w-90" />;
      </div>
    );
  }

  return (
    <div>
      <article className=" w-11/12 sm:max-w-7xl  mx-auto">
        <div className="relative mb-10">
          <div className="absolute left-2 -top-16 lg:left-24 transition-transform active:scale-90">
            {/* Background button (z-0) */}
            <button
              className="absolute inset-0 -translate-x-0.5 translate-y-1 bg-[#2F7CDC] rounded-full shadow-lg z-0"
              aria-hidden="true"
              tabIndex={-1}
            ></button>

            {/* Foreground button (z-10) */}
            <Link
              href="/blog"
              className="relative flex items-center justify-center w-12 h-12 rounded-full bg-white  shadow-lg transition-all active:scale-90 shadow-[#007EEB] "
              aria-label="Back to blog list"
            >
              {/* inline svg matching provided design: white circle, blue crescent, blue ring, and left arrow */}
              <ArrowLeft size={24} className="text-[#09325E] cursor-pointer" />
            </Link>
          </div>
        </div>
        <div className="mt-50 mb-10">
          {/* Title + tags container (separate) */}
          <div className="text-center pt-6">
            <h1 className="text-2xl sm:text-[36px] md:text-[40px] font-bold text-[#19487B] leading-tight max-w-5xl mx-auto">
              {blog.title}
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              {blog.tags.map((t) => (
                <span
                  key={t}
                  className="px-10 font-semibold border border-gray-200 text-xs sm:text-sm text-[#09325E] bg-white shadow-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Single Hero Image */}
        <div className="w-full flex justify-center mb-10">
          <div className="max-w-6xl w-full h-[200px]  sm:h-[400px] md:h-[600px] rounded-2xl overflow-hidden">
            <Image
              src={blog.heroImage}
              alt={blog.title}
              
              className="w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Body with left contributor panel and right article */}
        <div className="w-full flex flex-col md:flex-row gap-8">
          {/* Left contributor column (fixed width) */}
          <aside className="md:w-52 shrink-0">
            <div className="text-[#0D4E7A] text-lg sm:text-xl font-medium mb-4">
              Contributor
            </div>
            <div className="flex items-start gap-3 mb-4">
              <Image
                src={user1}
                alt={blog.author}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div className="max-w-40">
                <div className="text-base sm:text-xl mt-2">{blog.author}</div>
                <div className="text-sm sm:text-md text-gray-500">
                  2 hours ago
                </div>
              </div>
            </div>
            <div className="w-[130px] h-px bg-gray-400 my-2 ml-16" />

            <div className="text-sm sm:text-md text-gray-500 mb-1 ml-15">
              Reading Time
            </div>
            <div className="flex gap-2 ml-15">
              <Clock />
              <div className="text-sm:text-md">{blog.readTime}</div>
            </div>
          </aside>

          {/* Right article column (main content) */}
          <section className="prose prose-lg max-w-none text-[#6b6b6b] mt-8">
            {(() => {
              const isParagraph = (
                b: ContentBlock
              ): b is { type: "paragraph"; text: string } =>
                b.type === "paragraph";
              const isImage = (
                b: ContentBlock
              ): b is { type: "image"; src: string; alt?: string } =>
                b.type === "image";

              const firstParagraphIndex = blog.content.findIndex(isParagraph);
              const firstParagraph =
                firstParagraphIndex >= 0
                  ? (blog.content[firstParagraphIndex] as {
                      type: "paragraph";
                      text: string;
                    })
                  : null;
              return (
                <>
                  {firstParagraph ? (
                    <>
                      <p className="mt-4 leading-7 text-base sm:text-xl">
                        {firstParagraph.text}
                      </p>
                      <hr className="border-t border-gray-500 my-8" />
                    </>
                  ) : null}

                  {blog.content.map((block: ContentBlock, idx: number) => {
                    // skip the paragraph we already rendered
                    if (idx === firstParagraphIndex) return null;

                    // skip image blocks that reference the hero image path
                    if (isImage(block)) {
                      const src = block.src || "";
                      if (
                        src.includes("/images/blogs/") &&
                        src.includes("Blog")
                      ) {
                        return null;
                      }
                    }

                    if (block.type === "heading") {
                      return (
                        <h3
                          key={idx}
                          className="text-base sm:text-2xl font-bold text-[#09325E] mt-6"
                        >
                          {block.text}
                        </h3>
                      );
                    }

                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={idx}
                          className="text-md sm:text-xl mt-4 leading-7 text-[#09325E]"
                        >
                          {block.text}
                        </p>
                      );
                    }

                    if (block.type === "list") {
                      return (
                        <ul
                          key={idx}
                          className="text-md sm:text-xl list-disc ml-6 mt-4 text-[#09325E]"
                        >
                          {block.items.map((it, i) => (
                            <li key={i}>{it}</li>
                          ))}
                        </ul>
                      );
                    }

                    if (isImage(block)) {
                      return (
                        <div
                          key={idx}
                          className="my-6 rounded-lg overflow-hidden border-2 border-blue-200"
                        >
                          <Image
                            src={block.src}
                            alt={block.alt || "blog image"}
                            width={1200}
                            height={600}
                            className="w-full h-auto"
                          />
                        </div>
                      );
                    }

                    return null;
                  })}

                  {/* Bottom divider and Return button */}
                  <hr className="border-t border-gray-300 my-10" />
                  <div className="not-prose">
                    <Link
                      href="/blog"
                      className={
                        "bg-[#09325E] text-white font-bold inline-flex w-fit  justify-center items-center gap-2 rounded-full px-4 sm:px-6 py-1 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
                      }
                    >
                      <ArrowLeft size={16} />
                      <span>Return to the blog</span>
                    </Link>
                  </div>
                </>
              );
            })()}
          </section>
        </div>
      </article>
      <div>
        <RelatedBlogs title={"Similar Items"} />
      </div>
    </div>
  );
}
