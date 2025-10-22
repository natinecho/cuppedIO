
import Link from "next/link";
import casesData from "@/public/files/cases";
import { ArrowLeft } from "lucide-react";
import Button from "@/app/components/Button";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return casesData.map((b) => ({ slug: b.slug }));
}

export default async function CasePage({ params }: Props) {
    const { slug } = await params;
    const caseItem = casesData.find((b) => b.slug === slug);
  
    if (!caseItem) {
      return <div className="max-w-4xl mx-auto p-8">Case Study not found</div>;
    }

  return (
    <div className="min-h-screen bg-white py-12 px-4 mt-28">
      <div className="max-w-4xl mx-auto">
        {/* Back link */}

        {/* Arrow container (separate) */}
        <div className="absolute left-28 top-28">
          <Link
            href="/"
            className="relative flex items-center justify-center gap-2 "
            aria-label="Back to blog list"
          >
            {/* inline svg matching provided design: white circle, blue crescent, blue ring, and left arrow */}
            <ArrowLeft className="text-[#09325E] cursor-pointer w-8 h-8 rounded-full bg-white shadow-md" />
            Home
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-[#09325E] mb-6">
          {caseItem.title}
        </h1>

        {/* Big white rounded content card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-12 border border-[#e6eef8]">
          <div className="prose max-w-none text-gray-800">
            {caseItem.description ? (
              caseItem.description
                .split("\n\n")
                .map((para: string, i: number) => (
                  <p key={i} className="mb-4">
                    {para}
                  </p>
                ))
            ) : (
              <p className="text-gray-700">No description available.</p>
            )}
          </div>
        </div>

        {/* CTA centered like the screenshot */}
        <div className="flex flex-col gap-2 items-center mb-20">
          <div className="text-3xl font-bold text-[#19487B]">
            Ready to Build Your Product ?
          </div>
          <Button content="Book a call" arrow={false} calendar={true} />
        </div>
      </div>
    </div>
  );
}
