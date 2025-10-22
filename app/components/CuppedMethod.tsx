"use client"

import { useState, useRef } from "react"
import { Rocket, Smartphone } from "lucide-react"
import { PiChartLineUpBold } from "react-icons/pi";
import { MdSupportAgent } from "react-icons/md";

import Link from "next/link"

export default function CuppedMethod() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      icon: PiChartLineUpBold,
      title: "Custom Software Solutions That Scale",
      description: "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "Custom Frontend and Backend Development",
        "API integrations, dashboards, and tools",
        "AI Long-term maintenance & feature updates",
      ],
    },
    {
      icon: Rocket,
      title: "Build Fast, Brew Smart. Your MVP, Served Hot",
      description: "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "MVP design & Development (iOS, Android, Web)",
        "Scalable codebase built for future iterations",
        "AI features Integration where they make sense",
      ],
    },
    {
      icon: Smartphone,
      title: "Mobile app",
      description: "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "MVP design & Development (iOS, Android, Web)",
        "Scalable codebase built for future iterations",
        "AI features Integration where they make sense",
      ],
    },
    {
      icon: MdSupportAgent,
      title: "AI Agents",
      description: "We turn your concept into a real, working app, ready to test, scale, and improve.",
      features: [
        "MVP design & Development (iOS, Android, Web)",
        "Scalable codebase built for future iterations",
        "AI features Integration where they make sense",
      ],
    },
  ]

  const handleScroll = () => {
    if (!scrollContainerRef.current) return
    const scrollLeft = scrollContainerRef.current.scrollLeft
    const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0
    const gap = 24 // gap-6 = 24px
    const totalWidth = cardWidth + gap
    const slide = Math.round(scrollLeft / totalWidth)
    setCurrentSlide(Math.min(slide, services.length - 1))
  }

  const handleDotClick = (index: number) => {
    if (!scrollContainerRef.current) return
    const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0
    const gap = 24
    const totalWidth = cardWidth + gap
    scrollContainerRef.current.scrollTo({
      left: index * totalWidth,
      behavior: "smooth",
    })
    setCurrentSlide(index)
  }

  return (
    <section className="w-full px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#09325E] font-manrope mb-3">The Cupped Method</h2>
          <p className="text-gray-600 text-lg">We co-build your digital products that spark innovation.</p>
        </div>

        {/* CTA Box */}
        <div className="relative max-w-2xl mx-auto mb-12">
          {/* Lower card (peeking) */}
          <div className="absolute left-0 right-0 top-8 z-0 flex justify-center pointer-events-none h-[150px]  sm:h-[120px] w-full">
            {/* visible peeking card behind the main card */}
            <div className="bg-[#2F7CDC] rounded-3xl w-full h-full border-2 border-blue-100 shadow-md translate-y-6" />
          </div>

          {/* Upper card (full) */}
          <div className="relative z-10 ">
            <div
              className="bg-white rounded-3xl hover:bg-[#004475] hover:text-white p-8 md:p-10 mx-auto text-center shadow-[0_0_20px_10px_rgba(0,149,255,0.1),0_0_10px_8px_rgba(0,149,255,0.1)]"
              style={{ border: "4px solid #2F7CDC" }}
            >
              <p className="text-xl md:text-3xl font-bold mb-2">Ready to bring your idea to life?</p>
              <p className="text-lg md:text-3xl">
                <Link href="#" className="text-blue-600 font-bold underline hover:text-blue-700">
                  Book a free call
                </Link>
                {" & get your project quote"}
              </p>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="w-4/5 sm:w-[30%] mx-auto text-center mb-12">
          <p className="bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC] text-lg">Built for those who don&apos;t settle for average</p>
        </div>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-4 mb-8 scroll-smooth hide-scrollbar"
          style={{ scrollBehavior: "smooth" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="shrink-0 relative w-full md:w-80 bg-white border-2 border-blue-100 rounded-2xl p-6 hover:border-blue-300 transition-colors shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)]"
              >
                {/* Icon */}
                <div className="bg-[#2A6CCB] border-2 border-[#DAF0FF] mx-auto rounded-2xl w-12 h-12 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg text-center font-bold text-slate-900 mb-3">{service.title}</h3>

                {/* Features */}
                <ul className="space-y-6 mb-10">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 font-semibold text-sm text-[#3F3F3F]">
                      <span className=" font-bold mt-0.5">✓</span>
                      <span className="">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Description */}
                <p className="absolute bottom-2 left-1/2 -translate-x-1/2 w-11/12 text-sm bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC]">{service.description}</p>
              </div>
            )
          })}
        </div>

        <div className="flex justify-center gap-2">
          {services.map((_, dot) => (
            <button
              key={dot}
              onClick={() => handleDotClick(dot)}
              className={`h-2 rounded-full transition-all ${
                dot === currentSlide ? "bg-blue-500 w-8" : "bg-blue-300 w-2"
              }`}
              aria-label={`Go to slide ${dot + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
