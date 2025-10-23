// const skills = [
//   { name: "React", color: "#61DAFB" },
//   { name: "Python", color: "#3776AB" },
//   { name: "Figma", color: "#F24E1E" },
//   { name: "Swift", color: "#FA7343" },
//   { name: "Flutter", color: "#02569B" },
//   { name: "Firebase", color: "#FFCA28" },
//   { name: "Kotlin", color: "#7F52FF" },
//   { name: "SVG", color: "#FFB13B" },
//   { name: "Supabase", color: "#3ECF8E" },
//   { name: "Vue", color: "#42B883" },
//   { name: "Node.js", color: "#68A063" },
//   { name: "Cypress", color: "#17202C" },
//   { name: "TypeScript", color: "#3178C6" },
//   { name: "JavaScript", color: "#F7DF1E" },
//   { name: "TailwindCSS", color: "#06B6D4" },
// ];
"use client";

import { skills } from "@/public/files/skillsdata";
import topIcon from "@/public/images/TopIcon.svg";
import Image from "next/image";

const Skills = () => {
  return (
    <>
      <div className="relative w-full mx-auto">
        {/* Decorative dots - left (Preserved) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-24 block">
          <div className="grid grid-cols-16 gap-2 opacity-30">
            {Array.from({ length: 128 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor:
                    i % 3 === 0
                      ? "#0066FF"
                      : i % 3 === 1
                      ? "#00CCFF"
                      : "#0099FF",
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Decorative dots - right (Preserved) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2  block ">
          <div className="grid grid-cols-16 gap-2 opacity-30">
            {Array.from({ length: 128 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full z-0"
                style={{
                  backgroundColor:
                    i % 3 === 0
                      ? "#0066FF"
                      : i % 3 === 1
                      ? "#00CCFF"
                      : "#0099FF",
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Main Frame */}
        <div className="relative w-[90%] mx-auto rounded-3xl pt-3 border border-gray-100/80 z-1 bg-white sm:bg-linear-to-r from-white via-[#2f78a818] to-[#ffffff] ">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="">
              {/* Header */}
              <div className="text-center mb-12 p-2">
                <div className="  flex items-center justify-center text-[#09325E] font-bold text-lg  sm:text-xl gap-2">
                  <Image
                    src={topIcon}
                    alt="trophy"
                    width={14}
                    height={14}
                    className="-rotate-12"
                  />
                  We have recognized expertise in these tools
                  <Image
                    src={topIcon}
                    alt="trophy"
                    width={14}
                    height={14}
                    className="scale-x-[-1]"
                  />
                </div>
                <p className="text-gray-500 max-w-3xl mx-auto">
                  Our team is made up of highly skilled engineers, AI
                  specialists, and product builders
                  <br />
                  who master the latest technologies to deliver scalable and
                  reliable solutions
                </p>
              </div>

              <div className="mb-12 relative">
                {/* Fade overlays */}
                <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 sm:bg-linear-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36  bg-linear-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

                {/* Scrolling container */}
                <div className="overflow-hidden group">
                  <div className="flex gap-4 animate-scroll py-3 group-hover:[animation-play-state:paused]">
                    {/* First set of skills */}
                    {skills.map((skill, index) => (
                      <div
                        key={`skill-1-${index}`}
                        className="shrink-0 px-6 py-3 rounded-xl border-2 border-[#87CEFF] transition-all duration-300 hover:scale-110 shadow-md shadow-[#87CEFF]"
                      >
                        <Image
                          src={skill.image}
                          alt={skill.name}
                          className="object-contain w-12 h-12"
                        />
                      </div>
                    ))}

                    {/* Duplicate set for seamless loop */}
                    {skills.map((skill, index) => (
                      <div
                        key={`skill-2-${index}`}
                        className="shrink-0 px-6 py-3 rounded-xl border-2 border-[#87CEFF] transition-all duration-300 hover:scale-110 shadow-md shadow-[#87CEFF]"
                      >
                        <Image
                          src={skill.image}
                          alt={skill.name}
                          className="object-contain w-12 h-12"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-5 -right-6 z-1 h-8 w-1/3"></div>
            <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-5 -left-6 z-1 h-8 w-1/3"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Skills;
