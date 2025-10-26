import Image from "next/image";
// import ButtonCard from "@/app/components/common/Button";
import Link from "next/link";
import { Calendar } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  subtitle?: string;
  slug: string;
}

export function ProjectCard({
  title,
  description,
  image,
  subtitle,
  slug,
}: ProjectCardProps) {
  return (
    <div className=" rounded-4xl overflow-hidden min-h-[50px] transition-all duration-300  hover:scale-[1.01] border border-gray-100  sm:shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)] shadow-[0_0_3px_2px_rgba(0,149,255,0.1),0_0_3px_2px_rgba(0,149,255,0.1)]">
      {/* Image Section - Replaced Next/Image with standard img */}
      <div className="flex items-center justify-center border-b border-gray-100">
        <div className="w-full h-[148px] sm:h-[168px] md:h-[260px] relative">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover w-full h-full rounded-b-3xl"
            loading="lazy"
          />
        </div>
      </div>

      {/* Text Section */}
      <div className="relative p-2 sm:p-6 w-full h-32 sm:h-52 flex flex-col">
        <h3 className="text-xs sm:text-xl font-bold text-gray-900 mb-2">
          {title}
        </h3>

        <p className="text-[10px] sm:text-sm md:text-base leading-relaxed mb-5 min-h-12 grow">
          {description}
          <span className="text-[#007EEB] font-bold">{subtitle}</span>
        </p>

        {/* Link Button */}
        <div className="mt-auto  absolute bottom-2 right-2">
          <Link
            href={`/projects/${slug}`}
            className={
              "bg-[#09325E] text-white sm:font-bold flex items-center gap-2 rounded-full px-1 py-1 sm:px-4 sm:py-2  transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border border-t-2 sm:border-[3px] sm:border-t-[6px] border-[#0095FF] cursor-pointer shadow-lg hover:shadow-xl"
            }
          >
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-[10px] sm:text-sm">

            View More
            </span>
          </Link>
        </div>
        {/* 
                     <Link
            href={"https://cal.com/briceroman/welcome-cupped"}
            target="_blank"
            className={
              "bg-[#09325E] text-white w-64 sm:w-52 font-bold flex items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ease-in-out hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
            }
          >
            <Calendar className="w-4 h-4" />
            Book a call
          </Link> */}
      </div>
    </div>
    // </div>
  );
}
