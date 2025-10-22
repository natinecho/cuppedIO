"use client";

import { useState, useEffect, useRef } from "react";
import TestimonialCard from "./TestimonialCard";
import ButtonCard from "./common/Button";

const items = [
  {
    quote:
      "Their team guided us from design to development with care and precision.",
    author: "Client Name",
    role: "Happy Client",
  },
  {
    quote:
      "Cupped transformed our AI concept into a product that actually works and delivers results.",
    author: "Client Name",
    role: "Happy Client",
  },
  {
    quote:
      "Thanks to Cupped, our app isn't just functional, it's scalable, user friendly, and built on a solid architecture.",
    author: "Client Name",
    role: "Happy Client",
  },
  {
    quote:
      "Cupped's team didn't just implement software, they optimized our workflows and provided a scalable solution.",
    author: "Client Name",
    role: "Happy Client",
  },
  {
    quote:
      "Cupped's team didn't just implement software, they optimized our workflows and provided a scalable solution.",
    author: "Client Name",
    role: "Happy Client",
  },
];

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startTranslate = useRef(0);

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

  useEffect(() => {
    const maxIndex = Math.max(0, items.length - slidesToShow);
    if (currentSlide > maxIndex) setCurrentSlide(maxIndex);
  }, [slidesToShow, currentSlide]);

  const handleDotClick = (index: number) => {
    const maxIndex = Math.max(0, items.length - slidesToShow);
    setCurrentSlide(Math.min(index, maxIndex));
  };

  const getTranslateX = () => {
    const cardWidth = 100 / slidesToShow;
    return -(currentSlide * cardWidth);
  };

  // Pointer drag handlers
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      startX.current = e.clientX;
      // current translate in px
      const transform = window.getComputedStyle(track).transform;
      if (transform && transform !== "none") {
        const match = transform.match(/matrix\((.+)\)/);
        if (match) {
          const values = match[1].split(", ");
          startTranslate.current = parseFloat(values[4]);
        } else startTranslate.current = 0;
      } else {
        startTranslate.current = 0;
      }
      (e.target as Element).setPointerCapture(e.pointerId);
      track.style.transition = "none";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - startX.current;
      const newTranslate = startTranslate.current + dx;
      track.style.transform = `translateX(${newTranslate}px)`;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging.current) return;
      isDragging.current = false;
      const dx = e.clientX - startX.current;
      const newTranslate = startTranslate.current + dx;
      // compute nearest index
      const container = track.parentElement as HTMLElement;
      const slideWidth = container.clientWidth / slidesToShow;
      const rawIndex = Math.round(-newTranslate / slideWidth);
      const maxIndex = Math.max(0, items.length - slidesToShow);
      const nextIndex = Math.min(Math.max(0, rawIndex), maxIndex);
      track.style.transition = "";
      setCurrentSlide(nextIndex);
    };

    track.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [slidesToShow]);

  return (
    <section className="w-full px-6 sm:px-12 mx-auto text-center">
      <div className="mb-6">
        <div className="flex justify-center gap-2 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4 text-amber-400"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z" />
            </svg>
          ))}
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900">
          Our clients say it better than we ever could
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          Stories from people who turned their ideas into successful projects
        </p>
      </div>

      <div className="w-full relative">
        <div className="overflow-hidden px-4 sm:px-12">
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(${
                getTranslateX() *
                (trackRef.current
                  ? trackRef.current.parentElement!.clientWidth / 100
                  : 1)
              }px)`,
            }}
          >
            {items.map((it, i) => (
              <div
                key={i}
                className="shrink-0 px-3 box-border"
                style={{ width: `${100 / slidesToShow}%` }}
              >
                <TestimonialCard
                  quote={it.quote}
                  author={it.author}
                  role={it.role}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-6">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            className={`w-3 h-3 rounded-full ${
              i === currentSlide ? "bg-sky-600" : "bg-slate-200"
            }`}
          ></button>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <ButtonCard content="Book a call" arrow={false} calendar={true} />
      </div>
    </section>
  );
}
