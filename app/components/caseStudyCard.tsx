import Link from "next/link";
import React from "react";

type CaseStudyCardProps = {
  icon: React.ReactNode;
  category: string;
  title: string;
  footerText: string;
  caseLink: string;
  children: React.ReactNode;
};

const CaseStudyCard = ({
  icon,
  category,
  title,
  footerText,
  caseLink,
  children,
}: CaseStudyCardProps) => {
  return (
    // Card wrapper: bg-white is crucial to hide the dashed line
    <div className="mx-auto bg-white w-[98%] sm:w-96 p-4 sm:p-6 rounded-2xl border text-center border-gray-200  flex flex-col h-full relative z-10 shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)]">
      {/* Card Header */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="shrink-0">{icon}</div>
        <span className="text-3xl font-bold uppercase tracking-wider text-black">
          {category}
        </span>
      </div>

      {/* Card Title */}
      <h3 className="flex text-xl  font-bold text-[#266ACA] mb-4  justify-center items-center">
        <p className="w-3/4">{title}</p>
      </h3>

      {/* Card Body (Custom Content) */}
      <div className="grow my-2">{children}</div>

      {/* Card Footer (pushed to bottom) */}
      <div className="mt-5 border-gray-200">
        <p className="text-[#000000] font-bold mb-4 min-h-14 text-lg md:text-base">
          {footerText}
        </p>
        <Link
          href={caseLink}
          className="inline-block w-32 sm:w-1/3 text-center bg-[#266ACA] text-white font-semibold py-3 px-4 rounded-2xl hover:bg-blue-700 transition-colors"
        >
          view case
        </Link>
      </div>
    </div>
  );
};

export default CaseStudyCard;
