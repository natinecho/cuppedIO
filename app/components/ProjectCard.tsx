import Image from "next/image";
import ButtonCard from "@/app/components/common/Button";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  subtitle?: string;
  slug:string;
}

export function ProjectCard({
  title,
  description,
  image,
  subtitle,
  slug
}: ProjectCardProps) {
  return (
    <div className="p-2 sm:p-3">
      <div className="bg-white rounded-4xl shadow-xl overflow-hidden min-h-[50px]">
        {/* Image Section */}
        <div className=" flex items-center justify-center rounded-b-3xl  border-b border-gray-100">
          <div className="w-full h-[250px] sm:h-[346px] relative rounded-b-3xl   ">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover w-full h-64 rounded-b-3xl"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="relative p-5 sm:p-6 w-full h-52">
          <h3 className="text-xl sm:text-xl font-bold text-gray-900 mb-2">
            {title}
          </h3>

          <p className="text-sm sm:text-base leading-relaxed mb-5 min-h-[48px]">
            {description}
            <span className="text-[#007EEB] font-bold">{subtitle}</span>
          </p>
          <div className="absolute bottom-3 right-4">
            <ButtonCard content="View More" arrow={false} calendar={false} href={`/projects/${slug}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
