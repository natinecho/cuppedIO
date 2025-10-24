export default function TagFilter() {
  const tags = ["All", "Tech trends", "Mobile Apps", "Artificial intelligence", "Social medias"];

  return (
    <div className="flex flex-wrap gap-3">
      {tags.map((t) => (
        <button key={t} className={`px-3 py-1 rounded-full text-sm ${t === 'All' ? 'bg-[#0D6EBD] text-white' : 'bg-gray-100 text-gray-700'}`}>
          {t}
        </button>
      ))}
    </div>
  );
}


// interface TagFilterProps {
//   selectedTag: string;
//   onTagChange: (tag: string) => void;
// }

// export default function TagFilter({ selectedTag, onTagChange }: TagFilterProps) {
//   const TAGS = ["All", "Tech trends", "Mobile Apps", "Artificial intelligence", "Social medias"];
//   return (
//     <div className="flex flex-wrap gap-3">
//       {TAGS.map((tag) => (
//         <button
//           key={tag}
//           onClick={() => onTagChange(tag)}
//           className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 
//             ${tag === selectedTag 
//               ? 'bg-[#0D6EBD] text-white shadow-md' 
//               : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//             }`}
//         >
//           {tag}
//         </button>
//       ))}
//     </div>
//   );
// }
