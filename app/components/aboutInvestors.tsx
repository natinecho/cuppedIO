import Image from "next/image";
import functionalMvp from "@/public/images/functionalMvp.svg"
import startupfunding from "@/public/images/startupfunding.svg"


export default function AboutInvestors() {
  return (
    <section className="relative overflow-hidden py-20 px-4  bg-[#f8fcff]  rounded-2xl py-6 shadow-lg">
      {/* soft radial highlight at top center */}
         <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(255, 255, 255, 0.4) 0%, rgba(99, 179, 237, 0.2) 30%, transparent 70%)',
        }}
      ></div>

      <div className="w-full max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-[2px] w-28 bg-[#dbeffd] rounded" />
            <h2 className="text-3xl md:text-4xl font-medium ">
              We Build{" "}
              <span className="text-[#09325E] font-bold">What Investors Want</span>
            </h2>
            <div className="h-[2px] w-28 bg-[#dbeffd] rounded" />
          </div>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-lg">
            We specialize in building the innovative products that attract capital.Our focus is on creating investor-ready software that drives valuation and secures funding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left card */}
          <article className="relative bg-white rounded-3xl border-2 border-[#C1E6FF] p-10 min-h-[260px]">
            <Image src={functionalMvp} alt="functional mvp"  className="mb-4 w-16 h-16 rotate-3"/>

            <h3 className="text-2xl font-bold mb-4">
              Power of a Functional MVP
            </h3>

            <p className="text-[#222222b6] leading-relaxed mb-8 text-base">
              <span className="text-[#0b63d6] font-semibold">Over 70%</span> of
              startups that{" "}
              <span className="font-semibold text-[#222222]">successfully</span>{" "}
              raise Seed or Series A funding have a functional MVP demonstrating{" "}
              <span className="font-semibold text-[#222222]">
                early traction and product-market fit
              </span>
              .
            </p>

            <div className="absolute left-8 bottom-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#E8F1F7] text-[#0b4e8a] text-sm font-medium">
                Source: CB Insights, Crunchbase analysis
              </span>
            </div>
          </article>

          {/* Right card */}
          <article className="relative bg-white rounded-3xl border-2 border-[#C1E6FF] p-10 min-h-[260px]">
            <Image src={startupfunding} alt="functional mvp"  className="mb-4 w-16 h-16 rotate-3"/>
            <h3 className="text-2xl font-semibold mb-4">
              Proprietary Tech Drives Startup Funding.
            </h3>

            <p className="text-gray-600 leading-relaxed mb-8 text-base">
              Companies with proprietary technology{" "}
              <span className="font-semibold text-black">
                (such as custom-built software platforms, CRMs, apps, or data
                systems)
              </span>{" "}
              sell for up to{" "}
              <span className="text-[#0b63d6] font-semibold">
                2x to 5x higher valuation
              </span>{" "}
              multiples compared to companies without proprietary tech.
            </p>

            <div className="absolute left-8 bottom-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#E8F1F7] text-[#0b4e8a] text-sm font-medium">
                Source: Software Equity
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
