import Image from "next/image";
import girlOnComputer from "@/public/images/girloncomputer.svg";
import ButtonCard from "./common/Button";

export default function VisionPanel() {
  return (
    <div className=" flex items-center justify-center ">
      <div className="max-w-5xl w-11/12">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden relative">
          {/* Decorative Dots - Top Left */}
          <div className="absolute left-0 top-12 w-20 h-20">
            <svg viewBox="0 0 80 80" className="w-full h-full opacity-40">
              <defs>
                <pattern
                  id="dots-top"
                  x="0"
                  y="0"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
                </pattern>
              </defs>
              <rect width="80" height="80" fill="url(#dots-top)" />
            </svg>
          </div>

          {/* Decorative Dots - Top Right */}
          <div className="absolute right-12 top-0 w-32 h-20">
            <svg viewBox="0 0 128 80" className="w-full h-full opacity-40">
              <defs>
                <pattern
                  id="dots-top-right"
                  x="0"
                  y="0"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
                </pattern>
              </defs>
              <rect width="128" height="80" fill="url(#dots-top-right)" />
            </svg>
          </div>

          {/* Decorative Dots - Bottom Right */}
          <div className="absolute right-12 bottom-0 w-20 h-20">
            <svg viewBox="0 0 80 80" className="w-full h-full opacity-40">
              <defs>
                <pattern
                  id="dots-bottom"
                  x="0"
                  y="0"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
                </pattern>
              </defs>
              <rect width="80" height="80" fill="url(#dots-bottom)" />
            </svg>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-8 p-8 md:p-12 relative">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="text-[#09325E] text-2xl sm:text-4xl font-bold">Your vision matters</h1>
                <p className="text-[#64748b]">
                  Let&apos;s shape it together, from your concept to a project
                  that reflects your vision.
                </p>
              </div>

              <div className="w-44">
                <ButtonCard
                  content="Book a call"
                  arrow={false}
                  calendar={true}
                  href="#"
                />
              </div>
            </div>

            {/* Right Image */}
            <div className="flex items-center justify-center">
              <div className="rounded-2xl overflow-hidden w-full h-full max-w-md">
                <Image
                  src={girlOnComputer}
                  alt="Person working on laptop"
                  className="w-full h-full object-cover aspect-4/3"
                />
              </div>
            </div>
          </div>
          <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-7 -left-6 z-1 h-10 w-1/2"></div>
        </div>
      </div>
    </div>
  );
}
