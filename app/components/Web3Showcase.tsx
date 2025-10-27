"use client";

// import ButtonCard from "./common/Button";
import Image from "next/image";
import allinone from "@/public/images/icons/allinoneIcon.svg";
import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Web3Showcase() {
  return (
    <section className=" px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8 mb-6">
        <div className="w-full flex flex-col items-center justify-center">
          <div className="inline-flex items-center justify-center mb-3 bg-white py-2 px-2 md:py-3 relative mx-auto border-2 border-dashed border-blue-300 rounded-sm">
            {/* Dashed border frame */}
            {/* <div className="absolute top-4 left-4 sm:left-7 right-4 sm:right-7 bottom-4 border-2 border-dashed border-blue-300 rounded-sm pointer-events-none"></div> */}

            {/* Corner circles */}
            <div className="absolute top-0 left-0 w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-0 right-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 translate-y-1/2"></div>

            {/* Main text */}
            <h1 className="text-[22px] sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#09325E] text-center gap-8 font-manrope">
              Web3 projects? <br /> We build those too
            </h1>
          </div>

          <p className="text-sm text-[#22222297] mb-8 w-[90%] sm:w-1/2 text-center font-normal mx-auto">
            Beyond AI, SaaS, and Mobile solutions, we partner with ambitious
            teams to build and launch crypto & tokenization projects that push
            the boundaries of innovation.
          </p>
        </div>

        <div className="w-full max-h-[400px] flex justify-center">
          <Image src={allinone} alt="" className="w-full" priority />
        </div>
      </div>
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
    </section>
  );
}
