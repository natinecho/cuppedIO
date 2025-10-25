import AboutInvestors from "./aboutInvestors";
import Image from "next/image";
import dev from "@/public/images/dev.svg";
import medium from "@/public/images/medium.svg";
import substack from "@/public/images/substack.svg";

export default function TheyTalkAboutUs() {
  return (
    <section className="w-full relative py-12 px-4">
      <div className="w-full max-w-5xl mx-auto text-center">
        <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
          <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de28] blur-3xl " />
        </div>
        <div className="absolute left-3/4 top-0  flex pointer-events-none">
          <div className="w-[50px] sm:w-[100px]  h-[200px] rounded-full bg-radial-glow bg-[#57a6de2e] blur-3xl " />
        </div>

        <div className="flex  gap-6 items-center justify-center mb-3 sm:mb-4">
          <span className="h-0.5 w-10 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          <h3 className="text-[20px] xs:text-[22px] sm:text-4xl font-bold text-[#09325E]">
            They Talk About Us
          </h3>
          <span className="h-0.5 w-10 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
        </div>

        {/* logos row (simple placeholders) */}
        <div className="flex items-center justify-center gap-6 pb-16 ">
          <Image src={dev} alt="Dev" className="h-6 w-16 sm:w-auto" />
          <Image src={substack} alt="Substack" className="h-6 w-16 sm:w-auto" />
          <Image src={medium} alt="Medium" className="h-6 w-16 sm:w-auto" />
        </div>

        <AboutInvestors />
      </div>
    </section>
  );
}
