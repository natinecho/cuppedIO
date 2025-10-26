"use client";

import Image from "next/image";
import React from "react";
import ButtonCard from "@/app/components/common/Button";
import { ArrowLeft } from "lucide-react";

import notfoundIcon from "@/public/images/404_Error_Page.svg";

import casesData from "@/public/files/cases";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

const RenderParagraphs: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text
      .trim()
      .split("\n\n")
      .map((paragraph, index) => (
        <p key={index} className="mb-4 leading-relaxed">
          {paragraph.trim()}
        </p>
      ))}
  </>
);

const CasePageDetail: React.FC<Props> = ({ params }) => {
  const { slug } = React.use(params); //
  const caseItem = casesData.find((b) => b.slug === slug);

  if (!caseItem) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Image src={notfoundIcon} alt="404 not found" className="w-90" />;
      </div>
    );
  }

  return (
    <div className="w-11/12  mx-auto mt-20 px-4 sm:px-6 lg:px-8 pt-10 pb-20">
      {/* Back Navigation */}

      <Link
        href="/"
        aria-label="Go back home"
        className="group flex items-center gap-3 text-xl font-semibold text-[#09325E] my-8 transition-transform active:scale-95"
      >
        {/* Wrapper for both layers */}
        <div className="relative w-12 h-12">
          {/* Blue under-button (bottom layer) */}
          <div className="absolute inset-0 translate-x-0.5 translate-y-[3px] bg-[#2F7CDC] rounded-full shadow-md transition-all duration-300 group-hover:translate-x-[3px] group-hover:translate-y-1" />

          {/* White main button (top layer) */}
          <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg transition-transform duration-300 group-hover:shadow-[0_0_15px_rgba(0,126,235,0.5)] group-hover:-translate-x-1 group-hover:-translate-y-px">
            <ArrowLeft className="w-6 h-6 text-[#09325E] transition-transform duration-300 group-hover:-translate-x-1" />
          </div>
        </div>

        {/* Label */}
        <span className="transition-colors duration-300 group-hover:text-[#007EEB]">
          Home
        </span>
      </Link>

      {/* Title */}

      <section className="bg-linear-to-b from-[#FDFEFF] to-[#F0F8FF] p-6 sm:p-10 rounded-2xl shadow-sm">
        <h1 className="text-xl sm:text-4xl font-extrabold text-[#004475] mb-10">
          {caseItem.title}
        </h1>
        <section className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16 mb-20">
          <div className="flex-1">
            <div className="text-gray-700 text-sm sm:text-lg">
              <RenderParagraphs text={caseItem.description ?? ""} />
            </div>
          </div>
        </section>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center text-center py-16 bg-white">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] mb-8">
          Ready to Build <span className="text-[#19487B]">Your Product</span>?
        </h2>
        <ButtonCard
          content="Book a Call"
          arrow={true}
          calendar={true}
          href="#"
        />
      </section>
    </div>
  );
};

export default CasePageDetail;
