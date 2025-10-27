import { StepCard } from "./stepcard";
import seedIcon from "@/public/images/processes/discover.svg";
import bulbIcon from "@/public/images/processes/craft.svg";
import rocketIcon from "@/public/images/processes/shape.svg";
import growthIcon from "@/public/images/processes/launch.svg";
// import ButtonCard from "./common/Button";
import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Processes() {
  const steps = [
    {
      stepNumber: 1,
      title: "Discovery Conversation",
      description:
        "We begin by listening carefully to your vision, goals, and audience. Together, we explore how AI, Web3, and custom software can bring your ideas to life in ways that truly resonate. This is where your unique path starts.",
      timeInvestment: "About 60 minutes",
      icon: seedIcon,
    },
    {
      stepNumber: 2,
      title: "Crafting Your Identity",
      description:
        "We build a creative guide that captures your brand's soul, your voice, style, and values. This guide keeps every design and decision aligned with what makes you unique and memorable.",
      timeInvestment: "About 20 minutes",
      icon: bulbIcon,
    },
    {
      stepNumber: 3,
      title: "Shaping The Experience",
      description:
        "We bring your story to life through thoughtful copy and striking design, using psychology and creativity to engage your audience and inspire action.",
      timeInvestment: "About 20 minutes",
      icon: rocketIcon,
    },
    {
      stepNumber: 4,
      title: "Build Launch and Grow",
      description:
        "We craft your digital product with precision and artistry, delivering a seamless experience. After launch, we stay close to optimize and help your project evolve with your vision.",
      timeInvestment: "About 20 minutes",
      icon: growthIcon,
    },
  ];

  return (
    <section className="relative py-12 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
        <div className="w-[50px] sm:w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de3b] blur-3xl " />
      </div>
      <div className="absolute left-3/4 top-0  flex pointer-events-none">
        <div className="w-[50px] sm:w-[100px]  h-[200px] rounded-full bg-radial-glow bg-[#57a6de3b] blur-3xl " />
      </div>
      <div className="text-center mb-10 mx-auto">
        <div className="inline-flex items-center justify-center bg-white py-2 px-2 relative mx-auto border-2 border-dashed border-blue-300 rounded-sm mb-2 ">
          {/* Dashed border frame */}
          {/* <div className="absolute top-4 left-2 sm:left-7 right-2 sm:right-7 bottom-4 border-2 border-dashed border-blue-300 rounded-sm pointer-events-none"></div> */}

          {/* Corner circles */}
          <div className="absolute top-0 left-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-0 right-0  w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 rounded-full border-2 border-blue-300 bg-white -translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-blue-300 bg-white translate-x-1/2 translate-y-1/2"></div>

          {/* Main text */}
          <h1 className="text-lg xs:text-[22px] sm:text-2xl md:text-3xl ds:text-5xl font-bold text-[#09325E] text-center">
            The Process Simplified
          </h1>
        </div>

        <p className="text-[10px] sm:text-sm md:text-base text-gray-500 w-11/12 sm:w-1/2 mx-auto">
          Consider the journey like making a perfect cup of coffee : we guide
          you from the first idea to a fully brewed, scalable project.
        </p>
      </div>

      <div className="w-[90%] mx-auto sm:w-full grid sm:grid-cols-2 gap-6">
        {steps.map((s) => (
          <StepCard
            key={s.stepNumber}
            stepNumber={s.stepNumber}
            title={s.title}
            description={s.description}
            timeInvestment={s.timeInvestment}
            iconSrc={s.icon}
          />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        {/* <ButtonCard content="Book a call" arrow={false} calendar={true} href="#" /> */}
        <Link
          href={"https://cal.com/briceroman/welcome-cupped"}
          target="_blank"
          className={
            "bg-[#09325E] text-white w-40 sm:w-60 font-bold flex items-center justify-center gap-2 rounded-full px-4 py-2 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
          }
        >
          <Calendar className="w-4 h-4" />
          Book a Call
        </Link>
      </div>
    </section>
  );
}
