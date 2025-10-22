"use client";

import { useState, useEffect } from "react";
import { ProjectCard } from "./ProjectCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import clickup from "@/public/images/projects/clickupProject.svg";
import limprente from "@/public/images/projects/limprente.svg";
import twice from "@/public/images/projects/twice.svg";
import vibemarketing from "@/public/images/projects/VibeMarketing.svg";
import porteiro from "@/public/images/projects/Porteiro.svg";
import sirenx from "@/public/images/projects/SirenX.svg";

import ourworkheader from "@/public/images/ourWorkImage.svg";

const projects = [
  {
    id: 1,
    title: "ClickUp",
    description: "We built an AI app builder powered by ClickUp AI via the",
    image: clickup,
    subtitle: "database",
  },
  {
    id: 2,
    title: "Twice",
    description: "Twice is an AI social app unifying ",
    image: twice,
    subtitle: "networks, calls, messages, NFC and locations.",
  },
  {
    id: 3,
    title: "VibeMarketing",
    description:
      "An interactive AI agent strategist for SaaS, brand campaigns, and ",
    image: vibemarketing,
    subtitle: "social media growth.",
  },
  {
    id: 4,
    title: "Porteiro",
    description:
      "Porteiro is an AI-powered platform for effortless service booking.",
    image: porteiro,
    subtitle: "effortless service booking",
  },
  {
    id: 5,
    title: "Siren X",
    description: "Siren X is a secure all-in-one ",
    image: sirenx,
    subtitle: "CRM platform.",
  },
  {
    id: 6,
    title: "L'imprimante",
    description:
      "L'imprimante is a SaaS copy-trading bot fully integrated with",
    image: limprente,
    subtitle: " Telegram and MT5",
  },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Ensure currentSlide is within bounds when slidesToShow changes
  useEffect(() => {
    const maxIndex = Math.max(0, projects.length - slidesToShow);
    if (currentSlide > maxIndex) setCurrentSlide(maxIndex);
  }, [slidesToShow, currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const handleNext = () => {
    const maxIndex = Math.max(0, projects.length - slidesToShow);
    setCurrentSlide((prev) => (prev >= maxIndex ? maxIndex : prev + 1));
  };

  const handleDotClick = (index: number) => {
    const maxIndex = Math.max(0, projects.length - slidesToShow);
    setCurrentSlide(Math.min(index, maxIndex));
  };

  const getTranslateX = () => {
    const cardWidth = 100 / slidesToShow;
    // Left-align slides so the first slide starts at the left edge.
    return -(currentSlide * cardWidth);
  };

  return (
    <div className=" px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        <div className="flex justify-center mb-4">
          <Image src={ourworkheader} alt="" className="w-14" />
        </div>
        <div className="relative mb-6">
          <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
            <div className="w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de37] blur-3xl " />
          </div>
          <div className="absolute left-3/4 top-0  flex pointer-events-none">
            <div className="w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de2a] blur-3xl " />
          </div>
          
          <div className="flex  gap-6 items-center justify-center mb-3">
            <span className="h-[2px] w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
            <h3 className="text-3xl sm:text-5xl font-bold text-[#09325E]">
              Our work
            </h3>
            <span className="h-[2px] w-16 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          </div>
          <p className="text-[#6b7280] text-center">
            Real projects, real results. See what we&apos;ve built for our
            partners.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            aria-disabled={currentSlide === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center transition-colors ${
              currentSlide === 0
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-50"
            }`}
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-6 h-6 text-[#0066ff]" />
          </button>

          <button
            onClick={handleNext}
            disabled={
              currentSlide >= Math.max(0, projects.length - slidesToShow)
            }
            aria-disabled={
              currentSlide >= Math.max(0, projects.length - slidesToShow)
            }
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center transition-colors ${
              currentSlide >= Math.max(0, projects.length - slidesToShow)
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-50"
            }`}
            aria-label="Next slide"
          >
            <ArrowRight className="w-6 h-6 text-[#0066ff]" />
          </button>

          {/* Slider */}
          <div className="mx-12 overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(${getTranslateX()}%)`,
              }}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="shrink-0"
                  style={{ width: `${100 / slidesToShow}%` }}
                >
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    subtitle={project.subtitle}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-2">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all rounded-full ${
                index === currentSlide
                  ? "w-8 h-2 bg-[#0066ff]"
                  : "w-2 h-2 bg-[#cbd5e1] hover:bg-[#94a3b8]"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
