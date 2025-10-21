import CuppedHero  from "./components/hero";
import OurClients  from "./components/ourClients";
import TheyTalkAboutUs from "./components/theyTalkAboutUs";

export default function Home() {
  return (
    <div className="mt-20 flex flex-col gap-10">
      <CuppedHero />
      <OurClients/>
      <TheyTalkAboutUs/>
    </div>

  );
}
