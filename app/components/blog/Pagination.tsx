// // components/Pagination.tsx

// interface PaginationProps {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }

// export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
//   const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

//   if (totalPages <= 1) return null;

//   return (
//     <div className="flex justify-center items-center space-x-2 mt-12">
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="px-3 py-1 rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Previous
//       </button>

//       {pages.map((page) => (
//         <button
//           key={page}
//           onClick={() => onPageChange(page)}
//           className={`w-10 h-10 rounded-full font-semibold transition-colors duration-200 
//             ${page === currentPage 
//               ? 'bg-[#0D6EBD] text-white shadow-md' 
//               : 'text-gray-700 hover:bg-gray-100'
//             }`}
//         >
//           {page}
//         </button>
//       ))}

//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="px-3 py-1 rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Next
//       </button>
//     </div>
//   );
// }