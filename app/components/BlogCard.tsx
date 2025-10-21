import Image from "next/image";

type Variant = "popular" | "insight";

export default function BlogCard({
  id,
  title,
  excerpt,
  image,
  tag,
  variant = "popular",
}: {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  tag?: string;
  variant?: Variant;
}) {
  if (variant === "popular") {
    // Image with blue overlay footer
    return (
      <article className="rounded-3xl overflow-hidden">
        <div className="relative rounded-3xl overflow-hidden">
          <Image src={image} alt={title} width={720} height={420} className="w-full h-56 object-cover" />
          {tag && (
            <span className="absolute top-3 left-3 bg-[#0DA7FF] text-white text-xs px-2 py-1 rounded-full">{tag}</span>
          )}

          {/* bottom overlay */}
          <div className="absolute left-0 right-0 bottom-0 bg-[#0B4C8E] text-white p-4 rounded-tl-[24px]">
            <h5 className="font-semibold text-base leading-snug mb-2">{title}</h5>
            <p className="text-xs opacity-90 leading-relaxed line-clamp-2">{excerpt}</p>
          </div>
        </div>
      </article>
    );
  }

  // insight variant: white card footer
  return (
    <article className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
      <div className="relative">
        <Image src={image} alt={title} width={720} height={420} className="w-full h-56 object-cover" />
        {tag && (
          <span className="absolute top-3 left-3 bg-[#0DA7FF] text-white text-xs px-2 py-1 rounded-full">{tag}</span>
        )}
      </div>
      <div className="px-5 py-4">
        <h5 className="font-semibold text-base mb-2 text-[#0B2340]">{title}</h5>
        <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">{excerpt}</p>
      </div>
    </article>
  );
}
