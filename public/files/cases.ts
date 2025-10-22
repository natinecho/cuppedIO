import dashboardImage from "@/public/images/casestudyDashboard.svg";
import phone from "@/public/images/casestudyphone.svg";

export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  description?: string;
  stats?: { value?: string; label: string }[];
  features?: { icon: string; label: string }[];
  quote?: string;
  image?: string | null;
};

export const cases: CaseStudy[] = [
  {
    slug: "ai-agent",
    category: "AI AGENT",
    title: "Reducing repetitive tickets for a SaaS startup",
    description: `A small SaaS company was getting buried in support tickets, the majority of which were the same few questions over and over: password resets, onboarding steps, and pricing clarifications. They had two support agents and were preparing to hire a third just to keep up.

We implemented an AI agent trained on their product documentation and support history. It could answer common questions instantly, help users reset their accounts securely, and pass complex issues to a human agent with all the context already attached. We also gave the founders a simple dashboard showing what the agent handled and where customers still needed help.

In the first three months, the AI agent handled more than 60% of incoming tickets. Response time for common issues went from an average of 8 hours to less than 2 minutes. They no longer needed to hire a third agent, saving around $18,000 annually. More importantly, their existing support team had time to focus on real customer problems instead of copy-pasting the same answers.

The founder said, “We didn't expect results this fast. The AI agent gave us breathing room without adding headcount.”`,
    stats: [
      { value: "60 %", label: "Tickets handled" },
      { value: "< 2 min", label: "Response" },
      { value: "$18k", label: "Saved" },
    ],
    quote: "We didn't expect results this fast.",
    image: dashboardImage,
  },
  {
    slug: "software",
    category: "Software",
    title: "A unified platform for an accounting firm",
    description: `An accounting firm with about 40 employees was juggling four different tools for onboarding, file sharing, time tracking, and client invoicing. Everything worked... but nothing worked well together. Information got lost between platforms, employees had to repeat the same tasks twice, and end‐of‐month reporting was a headache.

We created a single, cloud‐based platform that brought all of these workflows together. One login. One interface. One place to manage everything. We also added smart notifications and simple reports to help the partners understand their team’s workload at a glance.

Within six months, the firm reduced administrative time by nearly 65%. What used to take their team around 25 hours a week now takes less than 9. They didn’t need to hire an additional administrative assistant, saving roughly $30,000 annually. One of the partners told us, “This has completely changed the way we work. Everything is smoother, faster, and way less stressful.”`,
    
    features: [
      { icon: "📋", label: "Onboarding" },
      { icon: "📁", label: "Files" },
      { icon: "📄", label: "Invoices" },
    ],
    stats: [
      { value: "60 %", label: "Efficiency" },
      { value: "👥", label: "Users" },
      { value: "30 %", label: "Costs" },
    ],
    quote: "Everything is smoother, faster, & less stressful.",
    image: null,
  },
  {
    slug: "mobile-app",
    category: "Mobile App",
    title: "Making Operations Easier for a Small Delivery Company",
    description: `A small last‐mile delivery company came to us because their dispatch process was slowing everything down. Their drivers used paper manifests, routes were planned manually every morning, and it took hours just to get the day started. As they began growing, these delays made them lose deliveries and potential clients.

We built a simple mobile application for their drivers with route optimization, live updates, and proof‐of‐delivery photos. At the same time, we designed a clean operations dashboard for the dispatch team so they could track everything in real time, from delays to delivery confirmations.

Within three months of launch, their dispatch time went from two and a half hours to just twenty minutes. They avoided hiring an extra dispatcher, saving around $22,000 per year, and increased on‐time delivery from 82% to 94%.

Their operations manager told us, “We didn’t need something complicated, we needed something that works. Now we have full control of every delivery, every day.”`,
    stats: [
      { value: "2.5h", label: "→ 20min" },
      { value: "Dispatch time", label: "label" },
      { value: "$22k/yr saved", label: "No extra admin" },
    ],
    quote: "Full control of every delivery, every day.",
    image: phone,
  },
];

export default cases;
