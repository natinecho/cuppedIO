"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import ButtonCard from "@/app/components/common/Button";
import { ArrowLeft, Calendar } from "lucide-react";

import notfoundIcon from "@/public/images/404_Error_Page.svg";

import { projects } from "@/public/files/projects";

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

const VibeMarketingDetail: React.FC<Props> = ({ params }) => {
  const { slug } = React.use(params); //
  const project = projects.find((b) => b.slug === slug);

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Image src={notfoundIcon} alt="404 not found" className="w-90" />;
      </div>
    );
  }

  return (
    <div className="w-11/12 mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
      {/* Back Navigation */}
      {/* 
      <Link
        href={"/"}
        aria-label="Previous page"
        className="flex gap-2 text-xl font-bold items-center my-8"
      >
        <h1 className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90 shadow-[#007EEB] ">
          <ArrowLeft className="w-6 h-6 text-[#0066ff]" />
        </h1>
        Home
      </Link> */}

      <Link
        href="/"
        aria-label="Go back home"
        className="group flex items-center gap-3 text-xl font-semibold text-[#09325E] my-20 transition-transform "
      >
        {/* Wrapper for both layers */}
        <div className="relative w-12 h-12 active:scale-95">
          {/* Blue under-button (bottom layer) */}
          <div className="absolute inset-0 translate-x-0.5 translate-y-[3px] bg-[#2F7CDC] rounded-full shadow-md transition-all duration-300  " />

          {/* White main button (top layer) */}
          <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg transition-transform duration-300 group-hover:shadow-[0_0_15px_rgba(0,126,235,0.5)]">
            <ArrowLeft className="w-6 h-6 text-[#09325E] transition-transform duration-300 " />
          </div>
        </div>

        {/* Label */}
        <span className="transition-colors duration-300 group-hover:text-[#007EEB]">
          Home
        </span>
      </Link>

      {/* Title */}
      <h1 className="text-xl sm:text-4xl font-extrabold text-[#004475] mb-10">
        {project.title}
      </h1>

      <section className="relative bg-linear-to-b from-[#FDFEFF] to-[#F0F8FF] p-6 sm:p-10 rounded-2xl shadow-sm">
        <section className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16 mb-20">
          <div className="flex-1">
            <h2 className="text-2xl font-bold uppercase tracking-wider text-[#222222] mb-4">
              About Project
            </h2>
            <div className="text-gray-700 text-sm sm:text-lg">
              <RenderParagraphs text={project.aboutProject} />
            </div>

            <Link
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-60 bg-[#09325E] text-center text-white font-bold flex group items-center gap-2 rounded-full px-6 py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
            >
              View Project Live
              <MdArrowOutward className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="lg:w-1/5 shrink-0 flex ">
            <Image
              src={project.logoUrl}
              alt={`${project.title} Logo`}
              className={`object-contain ${project.logoUrl <= 2 && "w-36"}   ${
                project.logoUrl <= 4 && "w-44"
              }    ${
                project.logoUrl <= 3 && "w-60"
              }`}
            />
          </div>
        </section>

        {/* Screenshots */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Screenshots</h2>
          <div className="w-full relative p-4 md:p-8 bg-indigo-50 rounded-3xl h-[800px] sm:h-[700px] shadow-xl overflow-hidden">
            <div className="grid sm:grid-cols-2 sm:grid-rows-2 h-full gap-4 snap-mandatory">
              <div className="row-span-1 col-span-1 flex gap-4 items-stretch">
                <Image
                  src={project.screenshots.topL}
                  alt="Top left screenshot 1"
                  className="flex-1 w-1/2 object-cover rounded-xl shadow-xs transition-transform duration-300 hover:scale-[1.02]"
                />
                <Image
                  src={project.screenshots.topR}
                  alt="Top right screenshot 2"
                  className="flex-1 w-1/2 object-cover rounded-xl shadow-xs transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="row-span-2 col-span-1">
                <Image
                  src={project.screenshots.main}
                  alt="Main project screenshot"
                  className="w-full h-full object-cover rounded-xl shadow-xs transition-transform duration-300 hover:scale-[1.01]"
                />
              </div>

              <div className="row-span-1 col-span-1">
                <Image
                  src={project.screenshots.bottomR}
                  alt="Bottom left screenshot"
                  className="w-full h-full object-cover rounded-xl shadow-xs transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center text-center py-8 bg-white">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] mb-4">
          Ready to Build <span className="text-[#19487B]">Your Product</span>?
        </h2>
      </section>
      <div className="flex items-center justify-center">
        <Link
          className={
            "bg-[#09325E] text-center justify-center text-white font-bold w-40 sm:w-44 flex  items-center gap-2  rounded-full px-6 py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer"
          }
          href={"https://cal.com/briceroman/welcome-cupped"}
        >
          <Calendar className="w-4 h-4" />
          Book a call
        </Link>
      </div>
    </div>
  );
};

export default VibeMarketingDetail;
