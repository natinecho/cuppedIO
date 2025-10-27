// import Image from "next/image";
// import girlOnComputer from "@/public/images/girloncomputer.svg";
// import ButtonCard from "./common/Button";

// export default function VisionPanel() {
//   return (
//     <div className=" flex items-center justify-center ">
//       <div className="max-w-5xl w-11/12">
//         {/* Main Card */}
//         <div className="bg-white rounded-3xl shadow-lg overflow-hidden relative">
//           {/* Decorative Dots - Top Left */}
//           <div className="absolute left-0 top-12 w-20 h-20">
//             <svg viewBox="0 0 80 80" className="w-full h-full opacity-40">
//               <defs>
//                 <pattern
//                   id="dots-top"
//                   x="0"
//                   y="0"
//                   width="16"
//                   height="16"
//                   patternUnits="userSpaceOnUse"
//                 >
//                   <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
//                 </pattern>
//               </defs>
//               <rect width="80" height="80" fill="url(#dots-top)" />
//             </svg>
//           </div>

//           {/* Decorative Dots - Top Right */}
//           <div className="absolute right-12 top-0 w-32 h-20">
//             <svg viewBox="0 0 128 80" className="w-full h-full opacity-40">
//               <defs>
//                 <pattern
//                   id="dots-top-right"
//                   x="0"
//                   y="0"
//                   width="16"
//                   height="16"
//                   patternUnits="userSpaceOnUse"
//                 >
//                   <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
//                 </pattern>
//               </defs>
//               <rect width="128" height="80" fill="url(#dots-top-right)" />
//             </svg>
//           </div>

//           {/* Decorative Dots - Bottom Right */}
//           <div className="absolute right-12 bottom-0 w-20 h-20">
//             <svg viewBox="0 0 80 80" className="w-full h-full opacity-40">
//               <defs>
//                 <pattern
//                   id="dots-bottom"
//                   x="0"
//                   y="0"
//                   width="16"
//                   height="16"
//                   patternUnits="userSpaceOnUse"
//                 >
//                   <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
//                 </pattern>
//               </defs>
//               <rect width="80" height="80" fill="url(#dots-bottom)" />
//             </svg>
//           </div>

//           <div className="flex flex-col-reverse sm:flex-row gap-8 p-8 md:p-12 relative">
//             {/* Left Content */}
//             <div className="flex flex-col justify-center space-y-6">
//               <div className="space-y-4">
//                 <h1 className="text-[#09325E] text-2xl sm:text-4xl font-bold">Your vision matters</h1>
//                 <p className="text-[#64748b]">
//                   Let&apos;s shape it together, from your concept to a project
//                   that reflects your vision.
//                 </p>
//               </div>

//               <div className="w-44">
//                 <ButtonCard
//                   content="Book a call"
//                   arrow={false}
//                   calendar={true}
//                   href="#"
//                 />
//               </div>
//             </div>

//             {/* Right Image */}
//             <div className="flex items-center justify-center">
//               <div className="rounded-2xl overflow-hidden w-full h-full max-w-md">
//                 <Image
//                   src={girlOnComputer}
//                   alt="Person working on laptop"
//                   className="w-full h-full object-cover aspect-4/3"
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-7 -left-6 z-1 h-10 w-1/2"></div>
//         </div>
//       </div>
//     </div>
//   );
// }

import Image from "next/image";
import girlOnComputer from "@/public/images/girloncomputer.svg";
import texture from "@/public/images/bgtexture.svg";
import ButtonCard from "./common/Button";
import Link from "next/link";
import { Calendar } from "lucide-react";

export default function VisionPanel() {
  const youtubeEmbedUrl = "https://www.youtube.com/embed/HFvZtnd0MmI";

  return (
    <div className=" pt-6 flex items-center justify-center ">
      <div className="max-w-5xl w-11/12">
        {/* Main Card */}
        <div className="bg-white border border-[#C2E7FF] rounded-3xl shadow-lg overflow-hidden relative">
          {/* Decorative Dots - Top Left */}
          <div className="absolute left-1/2 top-3 w-35 h-10 ">
            <Image
              src={texture}
              alt=""
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="absolute left-1/3 bottom-3 w-64 md:w-80 h-10 ">
            <Image
              src={texture}
              alt=""
              className="w-full h-full object-cover"
              priority
            />
          </div>

          {/* Decorative Dots - Top Right */}
          {/* <div className="absolute right-12 top-0 w-32 h-20">
            <svg viewBox="0 0 128 80" className="w-full h-full opacity-40">
              <defs>
                <pattern
                  id="dots-top-right"
                  x="0"
                  y="0"
                  width="32"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  >
                  <circle cx="2" cy="2" r="1.5" fill="#0066ff" />
                </pattern>
              </defs>
              <rect width="128" height="80" fill="url(#dots-top-right)" />
            </svg>
          </div> */}

          {/* Decorative Dots - Bottom Right */}
          {/* <div className="absolute right-12 bottom-0 w-20 h-20">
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
          </div> */}

          {/* Main Content: Set to flex (row) on all screens */}
          {/* Removed flex-col-reverse and sm:flex-row. Used 'flex' for a constant row layout. */}
          <div className="flex flex-col-reverse sm:flex-row relative h-full items-stretch">
            {/* Left Text Content - Added 'self-stretch' for full height, and fixed p-8 padding issue */}
            <div className="flex flex-col w-full justify-center sm:justify-start space-y-2 sm:space-y-4 sm:w-3/5 p-8 self-stretch">
              <div className="space-y-2 sm:space-y-4">
                {/* Reduced font size slightly for better fit on small screens */}
                <h1 className="text-[#09325E] text-2xl md:text-4xl font-bold text-center sm:text-start ">
                  Your vision matters
                </h1>
                {/* Reduced text size for better fit on small screens */}
                <p className="text-[#64748b] text-xs md:text-base text-center sm:text-start  w-4/5 sm:px-4">
                  Let&apos;s shape it together, from your concept to a project
                  that reflects your vision.
                </p>
              </div>

              {/* Reduced button container width for mobile */}
              <div className="flex justify-center sm:justify-start text-center">
                <Link
                  href={"https://cal.com/briceroman/welcome-cupped"}
                  target="_blank"
                  className={
                    "bg-[#09325E] text-white w-40 sm:w-44 md:w-60 font-bold flex items-center justify-center gap-2 rounded-full px-4 py-1.5 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
                  }
                >
                  <Calendar className="w-4 h-4" />
                  Book a Call
                </Link>
              </div>
            </div>

            {/* Right Image Container - Now stretches with 'h-full' */}
            <div className="relative flex items-start justify-end h-72 sm:w-2/5 shrink-0 sm:h-full">
              {/* The Image itself takes full height of its stretched container */}
              <iframe
                src={youtubeEmbedUrl}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-64 object-cover rounded-2xl"
              ></iframe>
            </div>
          </div>
          {/* Adjusted the bottom decorative element's position */}
          <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-7 -left-6 z-10 h-10 w-1/3"></div>
        </div>
      </div>
    </div>
  );
}
