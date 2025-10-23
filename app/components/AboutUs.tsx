"use client";

import ButtonCard from "./common/Button"; // Ensure ButtonCard is imported

export default function AboutUs() {
  return (
    <section className="py-12 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="bg-linear-to-br from-white to-sky-50 rounded-2xl p-10 border border-sky-100 shadow-[0_10px_30px_rgba(2,6,23,0.04)]">
        <div className="text-center mb-6 gap-3 flex items-center justify-center ">
          <span className="h-[2px] w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#09325E]">
            About Us
          </h2>
          <span className="h-[2px] w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
        </div>

        <div className="text-sm text-slate-700 space-y-4 leading-relaxed">
          <p>
            At <strong>Cupped</strong>, our leadership team is a{" "}
            <strong>powerful fusion</strong> of strategic thinkers, meticulous
            designers, and expert developers. We don&apos;t just build software,
            we engineer <strong>innovative solutions</strong> designed to meet
            the rigorous demands of the market and the{" "}
            <strong>high expectations</strong> of investors.
          </p>

          <p>
            We build your{" "}
            <a className="text-sky-600 font-semibold underline" href="#">
              Software, AI Agents, Trading Bots, Mobile Apps, and more
            </a>
            , all designed to be fast, scalable, and impactful. Each product is
            crafted with precision to help businesses grow, attract users, and
            thrive in competitive markets.
          </p>

          <p>
            The name Cupped comes from the world of coffee — just like
            transforming raw beans into a perfect cup, our process takes your
            raw idea, refines it with expertise, and delivers a polished product
            ready to serve its market. Our team is composed of highly skilled
            professionals with backgrounds in{" "}
            <a className="text-sky-600 font-semibold underline" href="#">
              YC-backed startups, top tech companies, and innovation-driven
              ventures
            </a>
            .
          </p>

          <p>
            We&apos;ve proudly worked with major American corporations, leading
            French companies, and top businesses across the UAE, bringing global
            expertise and real execution power to every project.
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <ButtonCard content="Book a call" arrow={false} calendar={true} />
        </div>
      </div>
    </section>
  );
}
