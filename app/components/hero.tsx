// import ButtonCard from "./common/Button";
import Image from "next/image";
import tropy from "@/public/images/trophy.svg";
import topIcon from "@/public/images/TopIcon.svg";
// import { RiRobot2Fill } from "react-icons/ri";
// import { IoCloudy } from "react-icons/io5";
import users from "@/public/images/users.svg";
import user1 from "@/public/images/user1.svg";
import user2 from "@/public/images/user2.svg";
import user3 from "@/public/images/user3.svg";
import robot from "@/public/images/robot.svg";
import cloud from "@/public/images/cloud.svg";

import texture from "@/public/images/bgtexture.svg"

import { Calendar } from "lucide-react";
import Link from "next/link";
import RatingStars from "./common/RattingStar";

export default function CuppedHero() {
  const youtubeEmbedUrl = "https://www.youtube.com/embed/HFvZtnd0MmI";

  return (
    <section className="relative w-full pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto ">
        {/* Top Badge */}
        <div className="text-center mb-4">
          <div className="flex flex-col items-center justify-center gap-2 px-2 sm:px-4 py-2 rounded-full  font-medium">
            <div className="inline-flex items-center text-[#09325E] font-bold    text-[14px]   md:text-[18px] gap-1 sm:gap-2">
              <Image
                src={topIcon}
                alt="trophy"
                width={14}
                height={14}
                className="-rotate-12 w-4 "
                priority
              />
              Coding the Perfect Cup, From Bean to Brew ☕
              <Image
                src={topIcon}
                alt="trophy"
                width={14}
                height={14}
                className="scale-x-[-1] w-4"
                priority
              />
            </div>

            <div className="inline-flex items-center text-gray-600 font-manrope gap-1 sm:gap-2">
              <Image
                src={tropy}
                alt="trophy"
                className="-rotate-10 w-4 h-4 sm:w-6 sm:h-6"
              />

              <p className="inline-flex flex-wrap  sm:justify-center items-center  text-[10px]   md:text-[14px] gap-x-1">
                <span className="text-[#005FC5]   whitespace-nowrap">
                  Nominated
                </span>
                <span className="whitespace-normal text-center">
                  among the leading emerging agencies in
                </span>
                <span className="text-[#005FC5] whitespace-nowrap">
                  US & France
                </span>
              </p>

              <Image
                src={tropy}
                alt="trophy"
                className="rotate-10 w-4 h-4 sm:w-6 sm:h-6"
              />
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-8">
          <h1 className=" text-[28px] sm:text-[40px] md:text-[54px]  tracking-tight leading-snug">
            <span className="">Your Full Dev Team </span>
            <Image
              src={users}
              alt="users"
              className="-rotate-12 inline-block mx-0.5 w-8 h-8 sm:w-16 sm:h-16"
              priority
            />
            <span className="font-extrabold">in One Partner</span>
          </h1>

          <div className=" w-[80%] sm:w-auto inline-flex px-1  items-center justify-center py-2 relative mx-auto border-2 border-dashed border-blue-300 rounded-sm leading-[28px] sm:leading-[50px] lg:leading-[64px]">
            {/* Corner circles */}
            <div className="absolute top-0 left-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-0 right-0   w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 translate-y-1/2"></div>

            {/* Main text */}
            <h1 className="text-[22px] sm:text-[36px] md:text-[40px] lg:text-[54px] font-bold text-[#0066CC] text-center relative border-dashed">
              Strategy, Design, Development, Scale
            </h1>
          </div>
        </div>

        {/* Description with Icons */}
        <div className="text-center text-[14px] sm:text-lg mb-8 max-w-3xl mx-auto flex flex-col gap-2">
          <div className=" text-[#454545] inline-flex font-medium  flex-wrap items-center justify-center gap-1 sm:gap-2">
            <Image
              src={robot}
              alt="trophy"
              className="w-3 h-3 sm:w-6 sm:h-6 "
              priority
            />
            {/* <RiRobot2Fill className="text-[#2F88FF] stroke-2 stroke-[#000000f1] text-xl sm:text-3xl" /> */}
            <p className="inline-flex flex-wrap font-medium  justify-center items-center text-[9px] xs:text-[10px] sm:text-lg gap-x-1">
              Turning <span className="font-bold "> ideas </span>
              into
              <span className="font-bold">
                AI Agents, Mobile Apps, SaaS, & CRMs
              </span>
            </p>

            <Image src={cloud} alt="cloud" className="w-3 h-3 sm:w-6 sm:h-6 " priority />
            {/* <IoCloudy className="text-[#2F88FF] stroke-2 stroke-[#000000f1] text-xl sm:text-3xl" /> */}
          </div>
          <p className=" text-gray-700 text-[9px] xs:text-[10px] sm:text-lg">
            <span className="text-[#005FC5] font-medium">
              that deliver tangible outcomes.
            </span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col  sm:flex-row gap-4 justify-center items-center  mb-10">
          {/* ButtonCard will use the gradient hover from previous steps */}
          <Link
            href={"https://cal.com/briceroman/welcome-cupped"}
            target="_blank"
            className={
              "bg-[#09325E] text-white w-64 sm:w-56 font-bold flex justify-center items-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
            }
          >
            <Calendar className="w-4 h-4" />
            Schedule Your Call
          </Link>

          <button className="rounded-full w-64 sm:w-44 border py-2 sm:py-3 px-8 border-gray-300 text-gray-700 font-semibold hover:bg-[#b8bdc063] transition">
            Learn More
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="mb-16">
          <div className="flex  items-center justify-center gap-3 text-sm text-gray-600">
            {/* Avatars */}
            <div className="flex items-center -space-x-4 sm:-space-x-2">
              <Image
                src={user1}
                alt="user1"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <Image
                src={user2}
                alt="user2"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <Image
                src={user3}
                alt="user3"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            </div>

            <div className="flex text-[10px] xs:text-xs sm:text-sm flex-col sm:flex-row gap-1">
              {/* Text that wraps naturally */}
              <p className="text-gray-700 leading-snug">
                Trusted by{" "}
                <strong>
                  50+ Ambitious Teams & Founders
                </strong>
              </p>

              {/* Divider */}
              <span className="hidden sm:inline text-gray-300">|</span>

              {/* Rating */}
              <div className="flex items-center gap-1">
                <RatingStars rating={4.8}/>
                <span className="text-black font-semibold">Rated 4.9/5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Showcase Image Container */}
        <div className="relative  flex items-center justify-center  sm:px-4 md:px-6 lg:px-10 z-10 ">
          {/* Decorative dots - left (Preserved) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-24  -z-1">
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
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-24  -z-1">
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
          <div className="relative w-[97%] p-2 rounded-3xl  bg-white border border-gray-100/80 z-10 shadow-[0_0_20px_5px_rgba(0,149,255,0.1),0_0_5px_2px_rgba(0,149,255,0.1)] sm:shadow-[0_0_40px_10px_rgba(0,149,255,0.2),0_0_10px_2px_rgba(0,149,255,0.2)]">
              
              <div className="absolute -left-2 top-0 z-10">
                   <Image
                src={topIcon}
                alt="trophy"
                width={14}
                height={14}
                className="-rotate-12 w-7 md:w-10"
                priority
              />
              </div>
              
              <div className="absolute -right-2 top-0 z-10">
                   <Image
                src={topIcon}
                alt="trophy"
                width={14}
                height={14}
                className="scale-x-[-1] w-7 md:w-10"
                priority
              />
              </div>
            <div className="relative rounded-3xl overflow-hidden bg-gray-900 ">
              <div className="aspect-video w-full h-64 sm:h-auto">
                <iframe
                  src={youtubeEmbedUrl}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>

              {/* Bottom Badge Overlay */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2">
                <div className="px-2 sm:px-6 py-1 sm:py-3 bg-gray-800/80 backdrop-blur-sm rounded-full border border-gray-700/50 shadow-lg">
                  <span className="text-white text-sm font-medium">
                    better than all these
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
