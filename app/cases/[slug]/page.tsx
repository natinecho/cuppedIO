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
    <div className="w-11/12  mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
      {/* Back Navigation */}
      <Link
        href = {"/"}
        aria-label="Previous page"
        className="flex gap-2 text-xl font-bold items-center my-8 cursor-pointer"
      >
        
        <h1
          className={` w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90  shadow-[#007EEB] cursor-pointer`}
        >
          <ArrowLeft className="w-6 h-6 text-[#0066ff] cursor-pointer" />
        </h1>{" "}
        Home
      </Link>

      {/* Title */}

      <section className="bg-linear-to-b from-[#FDFEFF] to-[#F0F8FF] p-6 sm:p-10 rounded-2xl shadow-sm">
        <h1 className="text-4xl font-extrabold text-[#004475] mb-10">
          {caseItem.title}
        </h1>
        <section className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16 mb-20">
          <div className="flex-1">
            <div className="text-gray-700 text-lg">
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
