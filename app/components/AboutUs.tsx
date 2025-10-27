"use client";

import Link from "next/link";
import ButtonCard from "./common/Button"; // Ensure ButtonCard is imported
import { Calendar } from "lucide-react";

export default function AboutUs() {
  return (
    <section
      className="w-full px-6 sm:px-12 max-w-5xl mx-auto scroll-mt-24"
      id="aboutus"
    >
      <div className="bg-linear-to-br from-white to-sky-50 rounded-2xl p-10 border border-sky-100 shadow-[0_10px_30px_rgba(2,6,23,0.04)]">
        <div className="text-center mb-6 gap-3 flex items-center justify-center ">
          <span className="h-0.5 w-10 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          <h2 className="text-[20px] xs:text-2xl sm:text-5xl font-extrabold text-[#09325E]">
            About Us
          </h2>
          <span className="h-0.5 w-10 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
        </div>

        <div className="text-[10px] xs:text-sm text-slate-700 space-y-4 leading-relaxed">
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
            <span className="text-sky-600 font-semibold">
              Software, AI Agents, Trading Bots, Mobile Apps, and more
            </span>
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
            <span className="text-sky-600 font-semibold">
              YC-backed startups, top tech companies, and innovation-driven
              ventures
            </span>
            .
          </p>

          <p>
            We&apos;ve proudly worked with major American corporations, leading
            French companies, and top businesses across the UAE, bringing global
            expertise and real execution power to every project.
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <div className="flex justify-center mt-10">
            {/* <ButtonCard content="Book a call" arrow={false} calendar={true} href="#" /> */}
            <Link
              href={"https://cal.com/briceroman/welcome-cupped"}
              target="_blank"
              className={
                "bg-[#09325E] text-white w-40 sm:w-60 font-bold flex items-center justify-center gap-2 rounded-full px-4 py-2 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
              }
            >
              <Calendar className="w-4 h-4" />
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
