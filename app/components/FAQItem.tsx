// "use client";

// import React from "react";

// interface FAQItemProps {
//   id: number;
//   question: string;
//   answer: string;
//   isOpen: boolean;
//   onToggle: (id: number) => void;
// }

// export default function FAQItem({
//   id,
//   question,
//   answer,
//   isOpen,
//   onToggle,
// }: FAQItemProps) {
//   return (
//     <div className="flex items-start gap-4">
//       {/* Left content box */}
//       <div
//         className={`flex-1 bg-blue-50 border border-blue-100 rounded-2xl p-5 transition-shadow ${
//           isOpen ? "shadow-md" : ""
//         }`}
//       >
//         <div className="font-semibold text-slate-900 mb-2">{question}</div>
//         <div
//           className="text-sm text-slate-600 overflow-hidden transition-all"
//           style={{ maxHeight: isOpen ? 200 : 0 }}
//           aria-hidden={!isOpen}
//         >
//           <div className="pb-2">{answer}</div>
//         </div>
//       </div>

//       {/* Right chevron pill */}
//       <div>
//         <button
//           aria-expanded={isOpen}
//           onClick={() => onToggle(id)}
//           className={`w-12 h-full rounded-xl border border-blue-100 bg-white flex items-center justify-center transition-transform ${
//             isOpen ? "rotate-180" : ""
//           }`}
//           aria-controls={`faq-panel-${id}`}
//         >
//           <svg
//             className="w-5 h-5 text-slate-700"
//             viewBox="0 0 24 24"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             aria-hidden
//           >
//             <path
//               d="M6 9l6 6 6-6"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useRef } from "react"; // 1. Import useRef

interface FAQItemProps {
  id: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: (id: number) => void;
}

export default function FAQItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: FAQItemProps) {
  // 2. Create a ref to measure the content's height
  const contentRef = useRef<HTMLDivElement>(null);

  // 3. Calculate the dynamic maxHeight
  const maxHeight =
    isOpen && contentRef.current
      ? `${contentRef.current.scrollHeight}px`
      : "0px";

  return (
    <div className="flex items-start gap-4">
      {/* Left content box */}
      <div
        className={`flex-1 bg-blue-50 border border-blue-100 rounded-2xl p-5 transition-shadow cursor-pointer ${
          isOpen ? "shadow-md" : ""
        }`}
        onClick={() => onToggle(id)}
        // Bonus: Make the clickable div accessible
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle(id)}
      >
        <div className="font-semibold text-xs sm:text-base text-slate-900 mb-2">
          {question}
        </div>
        <div
          className="text-[10px] sm:text-sm text-slate-600 overflow-hidden transition-all duration-500 ease-in-out"
          // 4. Apply the dynamic maxHeight
          style={{ maxHeight: maxHeight }}
          aria-hidden={!isOpen}
          // Bonus: Connect panel to the button's aria-controls
          id={`faq-panel-${id}`}
        >
          {/* 5. Attach the ref to the inner div that has the padding */}
          <div className="pb-2" ref={contentRef}>
            {answer}
          </div>
        </div>
      </div>

      {/* Right chevron pill */}
      <div className="flex self-stretch">
        <button
          aria-expanded={isOpen}
          onClick={() => onToggle(id)}
          className={`min-w-12 self-stretch rounded-2xl flex items-center justify-center bg-blue-50 border border-blue-100`}
          aria-controls={`faq-panel-${id}`}
        >
          {/* Using transition-transform is more specific and performant */}
          <div
            className={`transition-transform duration-300 ease-in-out ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <svg
              className="w-5 h-5 text-slate-700"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}