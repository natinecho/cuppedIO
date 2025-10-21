import Image from "next/image";

export default function BlogCard({ id, title, excerpt, image, tag }: { id: number; title: string; excerpt: string; image: string; tag?: string }) {
  return (
    <article className="bg-white rounded-2xl p-4 shadow-md">
      <div className="relative rounded-xl overflow-hidden mb-4">
        <Image src={image} alt={title} width={600} height={360} className="w-full h-40 object-cover" />
        {tag && <span className="absolute top-3 left-3 bg-[#0DA7FF] text-white text-xs px-2 py-1 rounded-full">{tag}</span>}
      </div>

      <h5 className="font-semibold text-lg mb-2">{title}</h5>
      <p className="text-sm text-gray-600 mb-4">{excerpt}</p>
      <button className="text-sm text-blue-600 font-semibold">Read more</button>
    </article>
  );
}
