

import Image from "next/image";
import ButtonCard from "@/app/components/Button";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  subtitle?: string;
}

export function ProjectCard({ title, description, image,subtitle }: ProjectCardProps) {
  return (
    <div className="p-2 sm:p-3">
      <div className="bg-white rounded-4xl shadow-xl overflow-hidden transition-transform duration-300 hover:-translate-y-1 min-h-[500px]">
        {/* Image Section */}
        <div className=" flex items-center justify-center rounded-b-3xl  border-b border-gray-100">
          <div className="w-full h-[180px] sm:h-[220px] relative rounded-b-3xl   ">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover w-full h-64 rounded-b-3xl"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="p-5 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
            {title}
          </h3>

          <p className="text-sm sm:text-base leading-relaxed mb-5 min-h-[48px]">
            {description}
            <span className="text-[#007EEB] font-bold">{subtitle}</span>
          </p>
          <div className="flex  justify-end w-full">
            <ButtonCard content="View More" arrow={false} calendar={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
