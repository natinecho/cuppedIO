import CuppedHero from "./components/hero";
import OurClients from "./components/ourClients";
import TheyTalkAboutUs from "./components/theyTalkAboutUs";
import ProjectCarousel from "./components/ProjectCarousel";
import Processes from "./components/processes";
import CuppedMethod from "./components/CuppedMethod";
import Web3Showcase from "./components/Web3Showcase";
import FAQSection from "./components/FAQSection"; 
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import VisionPanel from "./components/VisionPanel";
import CaseStadies from "./components/caseStudy";
import BlogSection from "./components/ourBlogs";

export default function Home() {
  return (
    <div className="mt-20 flex flex-col gap-10">
      <CuppedHero />
      <OurClients />
      <TheyTalkAboutUs />
      <ProjectCarousel />
      <Processes />
      <CuppedMethod/>
      <Web3Showcase/>
      <CaseStadies/>
      <AboutUs/>
      <Testimonials/>
      <BlogSection/>
      <VisionPanel/>
      <FAQSection/>
    </div>
  );
}
