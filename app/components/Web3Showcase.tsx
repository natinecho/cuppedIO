"use client";

import ButtonCard from "./Button";

export default function Web3Showcase() {
  const bubbles = [
    { label: "Deposit", size: 48 },
    { label: "Wallet", size: 36 },
    { label: "Stablecoins", size: 40 },
    { label: "Swap", size: 34 },
    { label: "Private key", size: 42 },
    { label: "dApp", size: 38 },
    { label: "DOGE", size: 36 },
    { label: "SHIB", size: 44 },
  ];

  return (
    <section className="py-12 px-6 sm:px-12 max-w-6xl mx-auto text-center">
      <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
        Web3 projects ? we build those too
      </h3>
      <p className="text-sm text-slate-500 mb-8">
        Beyond AI, SaaS, and Mobile solutions, we partner with ambitious teams
        to build and launch crypto & tokenization projects that push the
        boundaries of innovation.
      </p>

      <div className="relative h-[360px] sm:h-[420px] mb-8">
        {/* soft gradient background */}
        <div className="absolute inset-0 bg-linear-to-br from-sky-50 to-violet-50 rounded-xl" />

        <div className="relative w-full h-full">
          {bubbles.map((b, i) => {
            const left = 8 + ((i * 13) % 80); // basic distribution
            const top = 10 + ((i * 17) % 70);
            const delay = (i % 5) * 0.3;
            return (
              <div
                key={i}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 animate-float`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow flex items-center justify-center">
                    <div className="w-6 h-6 bg-blue-400 rounded-full" />
                  </div>

                  <div className="hidden sm:block bg-white px-3 py-1 rounded-full text-xs shadow text-slate-600">
                    {b.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <ButtonCard content="Book a call" arrow={false} calendar={true} />
      </div>

      <style jsx>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-10px) translateX(4px);
          }
          100% {
            transform: translateY(0) translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
