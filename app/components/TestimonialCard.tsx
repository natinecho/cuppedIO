import Image, { StaticImageData } from "next/image";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  avatar?: StaticImageData | string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  avatar,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-linear-to-b from-[#FFFFFF] to-[#EDF7FF] rounded-3xl border border-[#C2E6FF] p-6 shadow-[0_10px_30px_rgba(2,6,23,0.04)] min-h-[220px] flex flex-col justify-between overflow-hidden">
      <div className="text-sm text-slate-700">{quote}</div>

      <div className="flex items-center gap-3 mt-4">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
          {avatar ? (
            <Image
              src={avatar}
              alt={author}
              width={36}
              height={36}
              className="rounded-full"
            />
          ) : (
            <div className="w-8 h-8 bg-slate-200 rounded-full" />
          )}
        </div>
        <div className="flex flex-col items-start">
          <div className="flex justify-center gap-2 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className="w-4 h-4 text-amber-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z" />
              </svg>
            ))}
          </div>
          <div className="text-sm font-semibold text-slate-900">{author}</div>
          <div className="text-xs text-slate-500">{role}</div>
        </div>
      </div>
        <div className="bg-[#DDE9F6] rounded-xl absolute -bottom-5 -left-6 z-1 h-8 w-1/3"></div>
    </div>
  );
}
