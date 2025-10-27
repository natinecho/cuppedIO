import AboutInvestors from "./aboutInvestors";
import Image from "next/image";
import dev from "@/public/images/dev.svg";
import medium from "@/public/images/medium.svg";
import substack from "@/public/images/substack.svg";
import Link from "next/link";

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

        <div className="flex  gap-6 items-center justify-center mb-5 sm:mb-10">
          <span className="h-0.5 w-8 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          <h3 className="text-[18px] xs:text-[22px] md:text-3xl lg:text-5xl font-bold text-[#09325E]">
            They Talk About Us
          </h3>
          <span className="h-0.5 w-8 md:w-32 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
        </div>

        {/* logos row (simple placeholders) */}
        <div className="flex items-center  justify-center gap-6 sm:gap-8 mb-10 xs:mb-12 sm:mb-16 md:mb-20 ">
          <Link href={"https://dev.to/johanes1977/cupped-co-building-digital-products-with-startups-that-dare-to-grow-1ah2"}>
          
          <Image src={dev} alt="Dev" className="w-8 sm:w-12 md:w-16" />
          </Link> 
          <Link href={"https://leaclemenceau.substack.com/p/why-startups-choose-cupped-agency?r=6fifwn&utm_campaign=post&utm_medium=web&triedRedirect=true"}>
          <Image src={substack} alt="Substack" className="w-20 sm:w-36" />
          </Link> 
          <Link href={"https://medium.com/@Claratechblogs/cupped-co-building-scaling-and-optimizing-startups-like-a-true-cto-f5b293c7dfd0"}>
          <Image src={medium} alt="Medium" className="w-20 sm:w-36" />
          </Link> 
        </div>

        <AboutInvestors />
      </div>
    </section>
  );
}
