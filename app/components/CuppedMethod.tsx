"use client"

import { useState, useRef } from "react"
import { BarChart3, Rocket, Smartphone, Bot } from "lucide-react"

export default function CuppedMethod() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      icon: BarChart3,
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
      icon: Bot,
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
    <section className="w-full py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">The Cupped Method</h2>
          <p className="text-gray-600 text-lg">We co-build your digital products that spark innovation.</p>
        </div>

        {/* CTA Box */}
        <div className="bg-white border-2 border-b-8 border-blue-400 rounded-3xl p-8 md:p-10 mb-12 max-w-2xl mx-auto text-center">
          <p className="text-xl md:text-2xl font-bold text-slate-900 mb-2">Ready to bring your idea to life?</p>
          <p className="text-lg md:text-xl">
            <a href="#" className="text-blue-600 font-bold underline hover:text-blue-700">
              Book a free call
            </a>
            {" & get your project quote"}
          </p>
        </div>

        {/* Tagline */}
        <div className="w-2/5 mx-auto text-center mb-12">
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
                className="shrink-0 w-full md:w-80 bg-white border-2 border-blue-100 rounded-2xl p-6 hover:border-blue-300 transition-colors"
              >
                {/* Icon */}
                <div className="bg-blue-600 mx-auto rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>

                {/* Features */}
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="text-blue-600 font-bold mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Description */}
                <p className="text-sm bg-[#DBF0FF] p-1 rounded-xl text-[#006BAC]">{service.description}</p>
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
