// import ourworkheader from "@/public/images/ourWorkImage.svg";
// import Image from "next/image";
// import Link from "next/link";

import React from "react";
import CaseStudyCard from "./caseStudyCard";
import { Gem, File, FileText, LayoutGrid } from "lucide-react";
import { FaUser } from "react-icons/fa6";

import Image from "next/image";
import phone_usecase from "@/public/images/phone_usecase.svg";
import dashboard from "@/public/images/dashboard.svg";
import cloud from "@/public/images/cloud.svg";
import truck from "@/public/images/truck-front.svg";
import { RiRobot2Fill } from "react-icons/ri";
import ourworkheader from "@/public/images/ourWorkImage.svg";



// Placeholder for the dark UI mockup in Card 1
const AiAgentVisual = () => (
  <div className="my-6 bg-[#266ACA] rounded-lg p-4 pb-0 w-60 h-40 border border-gray-700">
    <Image src={dashboard} alt="dashboard" className="w-56" />
  </div>
);

// Placeholder for the phone mockup in Card 3
const PhoneMockup = () => (
  <Image src={phone_usecase} alt="phone" className="w-36" />
  // <div className="shrink-0 w-24 h-48 bg-gray-900 rounded-2xl p-2 border-4 border-gray-800">
  // </div>
);

const CaseStudies = () => {
  return (
    <section className="relative py-20  overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          {/* This wrapper sits on top of the line, and its BG hides the line */}
          <div className="flex justify-center mb-4">
            <Image src={ourworkheader} alt="" className="w-16 sm:w-20" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Case studies
          </h2>
          <p className="text-lg text-gray-600">
            From brief to business outcomes.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: AI AGENT */}
            <CaseStudyCard
              icon={
                <RiRobot2Fill className="text-[#2F88FF] stroke-2 stroke-[#000000f1] text-3xl sm:text-3xl" />
              }
              category="AI AGENT"
              title="Reducing repetitive tickets for a SaaS startup"
              footerText="We didn't expect results this fast."
              caseLink="/cases/ai-agent"
            >
              <>
                <div className="flex items-center justify-center">
                  <AiAgentVisual />
                </div>
                <div className="flex justify-between text-center">
                  <div>
                    <p className="text-2xl font-bold text-[#266ACA]">60%</p>
                    <p className="text-sm text-[#222222b2]">Tickets handled</p>
                  </div>
                  <div>|</div>
                  <div>
                    <p className="text-2xl font-bold">&lt; 2 min</p>
                    <p className="text-sm text-[#222222b2]">Response</p>
                  </div>
                  <div>|</div>
                  <div>
                    <p className="text-2xl font-bold text-[#266ACA]">$18k</p>
                    <p className="text-sm text-[#222222b2]">Saved</p>
                  </div>
                </div>
              </>
            </CaseStudyCard>

            {/* Card 2: SAAS */}
            <CaseStudyCard
              icon={<Image src={cloud} alt="cloud" className="w-16 h-16" />}
              category="SAAS"
              title="A unified platform for an accounting firm"
              footerText="Everything is smoother, faster, & less stressful."
              caseLink="/cases/software"
            >
              <div className="flex flex-col gap-4 items-center">
                <div className="flex bg-linear-to-b from-transparent justify-between to-[#DDEDFD] p-4 w-11/12 rounded-2xl">
                  <div className="text-center flex flex-col items-center justify-center">
                    <LayoutGrid className="w-8 h-8 text-[#266ACA]" />
                    <p className="mt-2 text-sm text-gray-600">Onboarding</p>
                  </div>
                  <div className="text-center">
                    <div className="">
                      <File className="w-8 h-8 text-[#266ACA]" />
                    </div>
                    <p className="mt-2 text-sm text-gray-600">Files</p>
                  </div>
                  <div className="text-center">
                    <div className="">
                      <FileText className="w-8 h-8 text-[#266ACA]" />
                    </div>
                    <p className="mt-2 text-sm text-gray-600">Invoices</p>
                  </div>
                </div>
                <div className="w-[95%] sm:w-11/12 flex gap-3 justify-between text-center py-2 items-end">
                  <div className="bg-linear-to-b from-transparent  to-[#DDEDFD] p-4 rounded-2xl">
                    <p className="text-xl sm:text-2xl font-bold text-[#266ACA]">
                      60%
                    </p>
                    <p className="text-sm text-gray-500">service time</p>
                  </div>

                  <div className="bg-linear-to-b from-transparent to-[#DDEDFD] p-4 rounded-2xl">
                    <FaUser className="text-5xl text-[#266ACA]" />
                  </div>
                  <div className="bg-linear-to-b from-transparent to-[#DDEDFD] p-4 rounded-2xl">
                    <p className="text-xl sm:text-2xl font-bold text-[#266ACA]">
                      30%
                    </p>
                    <p className="text-sm text-gray-500">Customers</p>
                  </div>
                </div>
              </div>
            </CaseStudyCard>

            {/* Card 3: LOGISTICS */}
            <CaseStudyCard
              icon={<Image src={truck} alt="cloud" className="w-16 h-16" />}
              category="LOGISTICS"
              title="Mobile app for a delivery company"
              footerText="Full control of every delivery, every day."
              caseLink="/cases/mobile-app"
            >
              <div className="my-6 flex gap-4 items-center h-40">
                {/* Metrics */}
                <div className="flex-1 space-y-4">
                  <div className="bg-linear-to-b from-transparent to-[#DDEDFD] p-5 rounded-2xl">
                    <p className="sm:text-xl font-bold text-gray-900">
                      <span className="">2.5h</span> →
                      <span className="text-[#266ACA]">20min</span>
                    </p>
                    <p className="text-sm text-[#22222260]">Dispatch time</p>
                  </div>
                  <div className="bg-linear-to-b from-transparent to-[#DDEDFD] p-5 rounded-2xl">
                    <p className="sm:text-xl font-bold text-gray-900">
                      <span className="">$22k</span>/
                      <span className="text-[#266ACA]">yr saved</span>
                    </p>
                    <p className="text-sm text-[#22222260]">No extra admin</p>
                  </div>
                </div>
                {/* Phone Mockup */}
                <PhoneMockup />
              </div>
            </CaseStudyCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
