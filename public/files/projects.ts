import vibemarketing1 from "@/public/images/projects/vibemarketing/vibemarketing_1.svg";
import vibemarketing2 from "@/public/images/projects/vibemarketing/vibemarketing_2.svg";
import vibemarketing3 from "@/public/images/projects/vibemarketing/vibemarketing_3.svg";
import vibemarketing4 from "@/public/images/projects/vibemarketing/vibemarketing_4.svg";


import vibemarketing_logo from "@/public/images/projects/vibemarketing/vibemarketing_logo.svg";
import clickup_logo from "@/public/images/projects/clickup_logo.svg.svg";
import twice_logo from "@/public/images/projects/twicelogo.svg";
import porteirologo from "@/public/images/projects/portierologo.svg";
import sirenlogo from "@/public/images/projects/sirenxlogo.svg";
import imprimante from "@/public/images/projects/limparate.svg";

// import clickup_logo from "@/public/images/projects/clickupProject.svg";


export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  aboutProject: string;
  logoUrl: any;
  liveLink: string;
  screenshots: {
    main: any;
    topL: any;
    topR: any;
    bottomR: any;
  };
}

export const projects: ProjectData[] = [
  {
    id: "vibe-marketing",
    slug: "vibe-marketing",
    title: "VibeMarketing",
    aboutProject: `
    VibeMarketing is not just another AI tool, it’s a full-stack marketing system built
    for founders who need to move fast without compromising their brand.

    By staying integrated on your top 20-30 conversion pages and ever-learner insights,
    it becomes like... do your always-on strategist, SEO expert, and content writer.

    The result? Content that sounds like you, only faster. Landing pages built in minutes,
    SEO blogs that actually rank, and social posts that feel human, not robotic. With Vibe,
    you’ll get your next viral social trend built in, fresh content about a '10x' turning
    scattered ideas into a consistent, high-performing content engine. VibeMarketing also has
    a full marketing department baked in.
  `,
    logoUrl: vibemarketing_logo,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
  {
    id: "clickup",
    slug: "clickup",
    title: "ClickUp",
    aboutProject: `
   We partnered with ClickUp to push the boundaries of productivity by building an AI-powered app builder on top of ClickUp AI. Instead of relying on traditional external databases, the solution leverages ClickUp AI itself as the core database, transforming the way data is structured, queried, and deployed within the workspace.
The result is a dynamic app builder where teams can create, manage, 
and scale applications directly inside ClickUp. By integrating workflows, tasks, 
and structured AI memory, the platform allows instant generation of forms, dashboards, and automations without leaving the ecosystem.

This project showcases how AI can go beyond assistance to become an operational backbone. ClickUp AI doesn’t just help users write or summarize it becomes 
the database that fuels app creation, enabling businesses to launch custom tools faster, reduce overhead, and centralize everything in one intelligent hub.
  `,
    logoUrl: clickup_logo,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
  {
    id: "twice",
    slug: "twice",
    title: "Twice",
    aboutProject: `
   Twice is an AI-powered social media app that brings all your connections into one unified platform, making it simple to manage and nurture relationships across different networks.
With its advanced AI engine, Twice doesn’t just suggest random profiles
it learns from your interactions, shared interests, and social behavior to recommend the people you’re most likely to build real connections with. 

More than just another social app, Twice redefines networking by turning fragmented social interactions into a single, intelligent, and meaningful experience.
  `,
    logoUrl: twice_logo,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
  {
    id: "porteiro",
    slug: "porteiro",
    title: "Porteiro",
    aboutProject: `
    Porteiro is a smart, AI-driven booking platform designed to make finding and hiring service providers effortless. Covering a wide range of industries, it streamlines the process by intelligently matching users with providers that best fit their needs, preferences, and location.
Built to deliver a seamless experience across web, iOS, and Android, Porteiro transforms the way people connect with trusted professionals, turning what used to be a time-consuming search into a fast, reliable, and personalized experience.
  `,
    logoUrl: porteirologo,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
  {
    id: "siren-x",
    slug: "siren-x",
    title: "Siren X",
    aboutProject: `
    Siren X is a SaaS-powered booking and management platform designed for independents, agencies, and partners to run their operations with ease and precision. From onboarding 
to scheduling, it centralizes every workflow while keeping sensitive data secure.
Through a streamlined dashboard, tenants can manage workers, schedules, clients, discounts, and exports in one place. Client locations are tracked at the state/city/town level only, while confirmed bookings allow optional details like maps or room numbers. Worker controls, custom labels, and safety timers add flexibility and reliability to daily operations.

The platform supports distinct roles: Owner, Tenant, Moderator, Referrer, and Super Referrer each with tailored permissions and revenue sharing options. Owners configure commission structures and monitor adoption metrics, while referrers earn through unique codes, wallet integrations, and downline tracking. Payouts are handled seamlessly via crypto (BTC, USDT, XMR).

With tiered pricing for independents and agencies, encrypted data exports, and fully configurable settings across scheduling, identity, and client care, Siren X offers more 
than just booking. It’s a complete ecosystem for managing services, revenue, and growth 
at scale.
  `,
    logoUrl: sirenlogo,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
  {
    id: "l-imprimante",
    slug: "l-imprimante",
    title: "L’imprimante",
    aboutProject: `
    L’Imprimante is a powerful SaaS platform that makes copy trading simple, smart, 
and automated. It allows users to mirror trading positions with full control over their risk settings.

With L’Imprimante, users can choose any Telegram trading group they want to follow and connect the SaaS directly to it. Every signal from that Telegram channel is automatically copied to their trading account in real time.

Traders can set fixed lot sizes, adjust risk percentages, and manage their strategies with precision. The platform also provides a real-time performance dashboard, showing open positions, entry and exit prices, PnL, and trading history, making it easy to track performance and results at any moment.

In short, L’Imprimante is a smart trading assistant that bridges Telegram signals and your trading account, giving you automation, flexibility, and control.
  `,
    logoUrl: imprimante,
    liveLink: "https://www.vibemarketing.com",
    screenshots: {
      main: vibemarketing4,
      topL: vibemarketing1,
      topR: vibemarketing3,
      bottomR: vibemarketing2,
    },
  },
];
