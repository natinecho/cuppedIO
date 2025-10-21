import AboutInvestors from "./aboutInvestors";
import Image from "next/image";
import dev from "@/public/images/dev.svg";
import medium from "@/public/images/medium.svg";
import substack from "@/public/images/substack.svg";

export default function TheyTalkAboutUs() {
  return (
    <section className="py-12 px-4">
      <div className="w-full max-w-5xl mx-auto text-center mb-28">
        <div className="flex  gap-6 items-center justify-center mb-3">
          <div className="h-[2px] w-28 bg-[#dbeffd] rounded" />
          <h3 className="text-4xl font-bold text-[#09325E]">
            They Talk About Us
          </h3>
          <div className="h-[2px] w-28 bg-[#dbeffd] rounded" />
        </div>

        {/* logos row (simple placeholders) */}
        <div className="flex items-center justify-center gap-6 pb-16 ">
          <Image src={dev} alt="Dev" className="h-6 w-auto" />
          <Image src={substack} alt="Substack" className="h-6 w-auto" />
          <Image src={medium} alt="Medium" className="h-6 w-auto" />
        </div>

        <AboutInvestors />
      </div>
    </section>
  );
}
