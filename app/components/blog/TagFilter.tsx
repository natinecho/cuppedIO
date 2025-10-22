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
