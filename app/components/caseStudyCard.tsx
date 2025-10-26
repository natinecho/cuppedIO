// import Link from "next/link";
// import React from "react";

// type CaseStudyCardProps = {
//   icon: React.ReactNode;
//   category: string;
//   title: string;
//   footerText: string;
//   caseLink: string;
//   children: React.ReactNode;
// };

// const CaseStudyCard = ({
//   icon,
//   category,
//   title,
//   footerText,
//   caseLink,
//   children,
// }: CaseStudyCardProps) => {
//   return (
//     // Card wrapper: bg-white is crucial to hide the dashed line
//     <div className="mx-auto w-[300px] sm:w-[300px] md:w-[320px] bg-white p-4 sm:p-6 rounded-2xl border text-center border-gray-200  flex flex-col h-full relative z-10 shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)]">
//       {/* Card Header */}
//       <div className="flex items-center justify-center gap-1 mb-2 md:mb-4">
//         <div className="shrink-0">{icon}</div>
//         <span className="text-base sm:text-xl md:text-3xl font-bold uppercase tracking-wider text-black">
//           {category}
//         </span>
//       </div>

//       {/* Card Title */}
//       <h3 className="flex text-base sm:text-sm md:text-xl  font-bold text-[#266ACA] mb-4  justify-center items-center">
//         <p className="w-3/4 sm:w-full md:w-full">{title}</p>
//       </h3>

//       {/* Card Body (Custom Content) */}
//       <div className="grow my-2">{children}</div>

//       {/* Card Footer (pushed to bottom) */}
//       <div className="mt-5 border-gray-200">
//         <p className="text-[#000000] font-bold mb-1 sm:mb-4 min-h-6 sm:min-h-14 text-sm md:text-base">
//           {footerText}
//         </p>
//         <Link
//           href={caseLink}
//           className="inline-block md:w-44 text-center bg-[#266ACA] text-white font-semibold py-2 px-3 md:py-3 md:px-4 rounded-2xl hover:bg-blue-700 transition-colors"
//         >
//           view case
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CaseStudyCard;

// import Link from "next/link";
// import React from "react";

// type CaseStudyCardProps = {
//   icon: React.ReactNode;
//   category: string;
//   title: string;
//   footerText: string;
//   caseLink: string;
//   children: React.ReactNode;
// };

// const CaseStudyCard = ({
//   icon,
//   category,
//   title,
//   footerText,
//   caseLink,
//   children,
// }: CaseStudyCardProps) => {
//   return (
//     // Card wrapper: Use max-w-sm for small screens, and increase to max-w-md on larger screens for better appearance in the grid.
//     <div className="mx-auto w-full max-w-[480px] bg-white p-4 sm:p-6 rounded-2xl border text-center border-gray-200 flex flex-col h-full relative z-10 shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)]">
//       {/* Card Header */}
//       <div className="flex items-center justify-center gap-2 mb-2 md:mb-4">
//         <div className="shrink-0">{icon}</div>
//         <span className="text-xl md:text-2xl font-bold uppercase tracking-wider text-black">
//           {category}
//         </span>
//       </div>

//       {/* Card Title */}
//       <h3 className="flex text-lg sm:text-xl font-bold text-[#266ACA] mb-4 justify-center items-center h-14">
//         {/* Use the full width on smaller screens, slightly constrain on larger for multi-line titles */}
//         <p className="w-11/12">{title}</p> 
//       </h3>

//       {/* Card Body (Custom Content) - use flex-1 to push the footer to the bottom */}
//       <div className="flex-1 my-2 flex flex-col justify-center">
//         {children}
//       </div>

//       {/* Card Footer (pushed to bottom) */}
//       <div className="mt-5 border-t border-gray-100 pt-4">
//         <p className="text-[#000000] font-bold mb-4 min-h-12 text-base">
//           {footerText}
//         </p>
//         <Link
//           href={caseLink}
//           className="inline-block w-full md:w-44 text-center bg-[#266ACA] text-white font-semibold py-3 px-4 rounded-2xl hover:bg-blue-700 transition-colors"
//         >
//           view case
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CaseStudyCard;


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
    // Card wrapper: w-full ensures it fills its grid column. 
    // max-w-sm constrains it on single-column mobile view.
    // sm:max-w-none removes the constraint on larger screens to let the grid manage sizing.
    <div className="mx-auto w-full max-w-sm sm:max-w-none bg-white p-4 sm:p-6 rounded-2xl border text-center border-gray-200 flex flex-col h-full relative z-10 shadow-[0_0_10px_5px_rgba(0,149,255,0.1),0_0_5px_4px_rgba(0,149,255,0.1)]">
      {/* Card Header */}
      <div className="flex items-center justify-center gap-2  mb-2 md:mb-6">
        <div className="shrink-0">{icon}</div>
        <span className=" text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-wider text-black">
          {category}
        </span>
      </div>

      {/* Card Title */}
      <h3 className="flex text-[14px] xs:text-lg sm:text-xl font-bold text-[#266ACA] mb-4 justify-center items-center">
        <p className="w-11/12">{title}</p>
      </h3>

      {/* Card Body (Custom Content) - use flex-1 to push the footer to the bottom */}
      <div className="flex-1 my-1 sm:my-2 flex flex-col justify-center">
        {children}
      </div>

      {/* Card Footer (pushed to bottom) */}
      <div className="mt-2 border-t border-gray-100">
        <p className="text-[#000000] font-bold mb-4 min-h-12 text-[12px] sm:text-base">
          {footerText}
        </p>
        <Link
          href={caseLink}
          className="inline-block text-center bg-[#266ACA] text-white font-semibold py-2 px-2 sm:py-3 sm:px-4 rounded-2xl hover:bg-blue-700 transition-colors"
        >
          view case
        </Link>
      </div>
    </div>
  );
};

export default CaseStudyCard;