import Image from "next/image";
import functionalMvp from "@/public/images/functionalMvp.svg";
import startupfunding from "@/public/images/startupfunding.svg";

export default function AboutInvestors() {
  return (
    <section className="relative overflow-hidden px-4 bg-[#f8fcff] rounded-2xl py-10 shadow-sm">
      {/* soft radial highlight at top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(255, 255, 255, 0.4) 0%, rgba(99, 179, 237, 0.2) 30%, transparent 70%)",
        }}
      ></div>

      <div className="w-full max-w-6xl mx-auto px-2 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 mb-6">
            <span className="h-[2px] w-2 sm:w-16 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />

            <h2 className="text-xl sm:text-4xl font-medium leading-snug text-center">
              We Build{" "}
              <span className="text-[#09325E] font-bold">
                What Investors Want
              </span>
            </h2>
            <span className="h-[2px] w-2 sm:w-16 bg-linear-to-r from-transparent via-[#bfe1ff] to-transparent rounded-full" />
          </div>

          <p className="text-gray-600 mx-auto leading-relaxed text-sm sm:text-lg max-w-2xl">
            We specialize in building the innovative products that attract
            capital. Our focus is on creating investor-ready software that
            drives valuation and secures funding.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left card */}
          <article className="relative flex flex-col sm:flex-row md:flex-col bg-white rounded-3xl border-2 border-[#C1E6FF] p-2 sm:p-4 md:p-6 min-h-[200px] sm:min-h-[400px]">
            <div className="flex sm:flex-col items-start gap-4 sm:gap-6">
              <Image
                src={functionalMvp}
                alt="functional mvp"
                className="w-14 h-14 sm:w-16 sm:h-16 rotate-3 shrink-0"
              />
              <div className="text-start">
                <h3 className="text-base sm:text-2xl font-bold mb-3">
                  Power of a Functional MVP
                </h3>
                <p className="text-[#222222b6] leading-relaxed text-xs sm:text-base">
                  <span className="text-[#0b63d6] font-semibold">Over 70%</span>{" "}
                  of startups that{" "}
                  <span className="font-semibold text-[#222222]">
                    successfully
                  </span>{" "}
                  raise Seed or Series A funding have a functional MVP
                  demonstrating{" "}
                  <span className="font-semibold text-[#222222]">
                    early traction and product-market fit
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="absolute left-8 bottom-2 sm:bottom-6 ">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#E8F1F7] text-[#0b4e8a] text-xs sm:text-sm font-medium">
                Source: CB Insights, Crunchbase analysis
              </span>
            </div>
          </article>

          {/* Right card */}
          <article className="relative h-64 sm:h-auto bg-white rounded-3xl border-2 border-[#C1E6FF] p-2 sm:p-4 md:p-6  min-h-[200px] sm:min-h-[400px] ">
            <div className="flex sm:flex-col items-start gap-4 sm:gap-6">
              <Image
                src={startupfunding}
                alt="startup funding"
                className="w-14 h-14 sm:w-16 sm:h-16 rotate-3 shrink-0"
              />
              <div className="text-start">
                <h3 className="text-base sm:text-2xl font-bold mb-3">
                  Proprietary Tech Drives Startup Funding
                </h3>
                <p className="text-gray-600 leading-relaxed text-xs sm:text-base">
                  Companies with proprietary technology{" "}
                  <span className="font-semibold text-black">
                    (such as custom-built software platforms, CRMs, apps, or
                    data systems)
                  </span>{" "}
                  sell for up to{" "}
                  <span className="text-[#0b63d6] font-semibold">
                    2x to 5x higher valuation
                  </span>{" "}
                  multiples compared to companies without proprietary tech.
                </p>
              </div>
            </div>

            <div className="absolute left-8 bottom-2 sm:bottom-6 ">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#E8F1F7] text-[#0b4e8a] text-xs sm:text-sm font-medium">
                Source: Software Equity
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
