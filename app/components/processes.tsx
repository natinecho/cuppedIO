import { StepCard } from './stepcard';
import seedIcon from '@/public/images/processes/discover.svg';
import bulbIcon from '@/public/images/processes/craft.svg';
import rocketIcon from '@/public/images/processes/shape.svg';
import growthIcon from '@/public/images/processes/launch.svg';
import ButtonCard from './Button';

export default function Processes() {
  const steps = [
    {
      stepNumber: 1,
      title: 'Discovery Conversation',
      description:
        'We begin by listening carefully to your vision, goals, and audience. Together, we explore how AI, Web3, and custom software can bring your ideas to life in ways that truly resonate. This is where your unique path starts.',
      timeInvestment: 'About 60 minutes',
      icon: seedIcon,
    },
    {
      stepNumber: 2,
      title: 'Crafting Your Identity',
      description:
        "We build a creative guide that captures your brand's soul, your voice, style, and values. This guide keeps every design and decision aligned with what makes you unique and memorable.",
      timeInvestment: 'About 20 minutes',
      icon: bulbIcon,
    },
    {
      stepNumber: 3,
      title: 'Shaping The Experience',
      description:
        "We bring your story to life through thoughtful copy and striking design, using psychology and creativity to engage your audience and inspire action.",
      timeInvestment: 'About 20 minutes',
      icon: rocketIcon,
    },
    {
      stepNumber: 4,
      title: 'Build Launch and Grow',
      description:
        'We craft your digital product with precision and artistry, delivering a seamless experience. After launch, we stay close to optimize and help your project evolve with your vision.',
      timeInvestment: 'About 20 minutes',
      icon: growthIcon,
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mb-3">The Process Simplified</h2>
        <p className="text-gray-500">Consider the journey like making a perfect cup of coffee : we guide you from the first idea to a fully brewed, scalable project.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
        <ButtonCard content="Book a call" arrow={false} calendar={true} />
      </div>
    </section>
  );
}