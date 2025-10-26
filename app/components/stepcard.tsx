// import Image, { StaticImageData } from "next/image";

// interface StepCardProps {
//   stepNumber: number;
//   title: string;
//   description: string;
//   timeInvestment: string;
//   iconSrc: StaticImageData | string; // allow imported images or URLs
// }

// export function StepCard({
//   stepNumber,
//   title,
//   description,
//   timeInvestment,
//   iconSrc,
// }: StepCardProps) {
//   return (
//     <div className="relative bg-linear-to-br from-blue-50 to-white rounded-3xl p-6 sm:p-8 shadow-[0_10px_30px_rgba(2,6,23,0.06)] border border-gray-100 min-h-[260px] flex flex-col justify-between overflow-hidden">
//       {/* Icon in top-left */}
//       <div className="mb-4">
//         {/* <div className="w-12 h-12 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg shadow-sm"> */}
//           <Image
//             src={iconSrc}
//             alt={`Step ${stepNumber} icon`}
//             width={44}
//             height={44}
//           />
//         {/* </div> */}
//       </div>

//       {/* Main Content */}
//       <div>
//         <div className="flex items-baseline gap-3 mb-3">
//           <span className="text-sm text-gray-500">Step {stepNumber}</span>
//           <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
//             {title}
//           </h3>
//         </div>

//         <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
//           {description}
//         </p>

//         <div className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
//           Your time investment: {timeInvestment}
//         </div>
//       </div>

//       {/* Large decorative number */}
//       <div
//         className="absolute bottom-3 right-3 text-[140px] sm:text-[180px] font-extrabold text-blue-50 opacity-80 pointer-events-none translate-x-1/4 translate-y-1/4 select-none"
//         style={{ lineHeight: 0.8 }}
//         aria-hidden="true"
//       >
//         {stepNumber}
//       </div>
//     </div>
//   );
// }

import Image, { StaticImageData } from "next/image";

// Define the component's props interface
interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  timeInvestment: string;
  // Use StaticImageData for imported images or string for paths/URLs
  iconSrc: StaticImageData | string;
}

/**
 * A card component to display a single step in a process.
 */
export function StepCard({
  stepNumber,
  title,
  description,
  timeInvestment,
  iconSrc,
}: StepCardProps) {
  return (
    <div className="relative bg-[#0082d20a] border-[#D0DFF0]  border-2 rounded-xl p-4 sm:p-6 shadow-[0_10px_30px_rgba(2,6,23,0.06)] min-h-[260px] flex flex-col justify-between overflow-hidden">
      
      {/* Icon in top-left */}
      <div className="h-16">
        <Image
          src={iconSrc}
          alt={`Step ${stepNumber} icon`}
          className="w-16 h-16"
        />
      </div>

      {/* Main Content */}
      <div className="h-full">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="text-[9px] xs:text-sm text-gray-500">Step {stepNumber}</span>
          <h3 className="text-[9px] xs:text-sm sm:text-2xl font-semibold text-gray-800">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
          {description}
        </p>

        {/* Time Investment Tag */}
        <div className="inline-block bg-[#E8F1F7] text-[#006BAC] text-[8px]  sm:text-sm font-medium px-3 py-1 rounded-full">
          Your time investment: {timeInvestment}
        </div>
      </div>

      {/* Large decorative number in the corner */}
      <div
        className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 text-[80px] xs:text-[100px] ds:text-[120px] lg:text-[140px] font-extrabold opacity-40 sm:opacity-60 bg-linear-to-b from-[#266ACA] to-[#F5FAFD] bg-clip-text text-transparent translate-x-1/5 translate-y-1/5 select-none"
        style={{ lineHeight: 0.8 }} // Ensures the number fits vertically
        aria-hidden="true"
      >
        {stepNumber}
      </div>

      <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-5 -left-6 z-1 h-8 w-1/2"></div>
    </div>
  );
}