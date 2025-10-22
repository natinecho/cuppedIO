import {  Truck } from "lucide-react";
import { RiRobot2Fill } from "react-icons/ri";
import { IoCloudy } from "react-icons/io5";

import dashboardImage from "@/public/images/casestudyDashboard.svg";
import phone from "@/public/images/casestudyphone.svg";
import ourworkheader from "@/public/images/ourWorkImage.svg";
import Image from "next/image";

export default function CasesStudies() {
  const cases = [
    {
      icon: RiRobot2Fill,
      category: "AI AGENT",
      title: "Reducing repetitive tickets for a SaaS startup",
      stats: [
        { value: "60 %", label: "Tickets handled" },
        { value: "< 2 min", label: "Response" },
        { value: "$18k", label: "Saved" },
      ],
      quote: "We didn't expect results this fast.",
      image: dashboardImage,
    },
    {
      icon: IoCloudy,
      category: "SAAS",
      title: "A unified platform for an accounting firm",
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
      icon: Truck,
      category: "LOGISTICS",
      title: "Mobile app for a delivery company",
      stats: [
        { value: "2.5h", label: "→ 20min" },
        { label: "Dispatch time" },
        { value: "$22k/yr saved", label: "No extra admin" },
      ],
      quote: "Full control of every delivery, every day.",
      image: phone,
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
                   <div className="absolute left-1/4 top-0 inset-0 flex pointer-events-none">
                  <div className="w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de57] blur-3xl " />
                </div>
                <div className="absolute left-3/4 top-0  flex pointer-events-none">
                  <div className="w-[100px] h-[200px] rounded-full bg-radial-glow bg-[#57a6de57] blur-3xl " />
                </div>
        
                <div className="flex justify-center mb-4">
                  <Image src={ourworkheader} alt="" className="w-14" />
                </div>
                <div className="mb-6">
                  <div className="flex  gap-6 items-center justify-center mb-3">
                    <div className="h-[2px] w-8 sm:w-28 bg-[#dbeffd] rounded" />
                    <h3 className="text-2xl sm:text-4xl font-bold text-[#09325E]">
                      Cases studies
                    </h3>
                    <div className="h-[2px] w-8 sm:w-28 bg-[#dbeffd] rounded" />
                  </div>
                  <p className="text-[#6b7280] text-center">
                    From brief to business outcomes.
                  </p>
                </div>

        
     
        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => {
            const IconComponent = caseItem.icon;
            return (
              <div
                key={index}
                className="border-2 border-blue-200 rounded-3xl p-8 bg-linear-to-br from-blue-50 to-white hover:shadow-lg transition-shadow"
              >
                {/* Icon and Category */}
                <div className="h-[400px]" >

                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm font-bold text-gray-900 tracking-wide">
                    {caseItem.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-blue-600 mb-6 leading-tight">
                  {caseItem.title}
                </h3>

                {/* Content Area */}
                {index === 0 && (
                  <>
                    {/* AI Agent Case - with image */}
                    <div className="mb-6 rounded-xl overflow-hidden">
                      <Image
                        src={caseItem.image}
                        alt="AI Agent Dashboard"
                        className="w-full h-40 object-cover"
                      />
                    </div>
                    <div className="flex gap-4 mb-6 text-sm">
                      {caseItem.stats.map((stat, i) => (
                        <div key={i} className="flex-1">
                          <div className="font-bold text-gray-900">
                            {stat.value}
                          </div>
                          <div className="text-gray-600 text-xs">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {index === 1 && (
                  <>
                    {/* SAAS Case - with features and stats */}
                    <div className="mb-6">
                      <div className="flex justify-around mb-6">
                        {caseItem?.features?.map((feature, i) => (
                          <div key={i} className="text-center">
                            <div className="text-3xl mb-2">{feature.icon}</div>
                            <div className="text-xs text-gray-600">
                              {feature.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-around">
                        {caseItem.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="font-bold text-lg text-gray-900">
                              {stat.value}
                            </div>
                            <div className="text-xs text-gray-600">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {index === 2 && (
                  <>
                    {/* Logistics Case - with stats and image */}
                    <div className="flex gap-4 mb-6">
                      <div className="flex-1">
                        <div className="text-sm font-bold text-gray-900 mb-2">
                          {caseItem.stats[0].value}
                        </div>
                        <div className="text-xs text-gray-600 mb-4">
                          {caseItem.stats[1].label}
                        </div>
                        <div className="text-sm font-bold text-gray-900">
                          {caseItem.stats[2].value}
                        </div>
                        <div className="text-xs text-gray-600">
                          {caseItem.stats[2].label}
                        </div>
                      </div>
                      <div className="shrink-0">
                        <Image
                          src={caseItem.image}
                          alt="Mobile App"
                          className="w-24 h-40 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  </>
                )}
                </div>


                {/* Quote */}
                <div className="">
                  <p className="text-gray-900 font-semibold text-center mb-6">
                    {caseItem.quote}
                  </p>

                  {/* Button */}
                  <button className="w-1/3 mx-auto bg-[#266ACA] hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-2xl transition-colors">
                    view case
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
