"use client";

import { useState } from "react";
import FAQItem from "./FAQItem";

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs = [
    {
      question: "What Makes Cupped’s Development Approach Unique?",
      answer:
        "We create clean, intuitive software solutions that users love. Our team handles everything from wireframes and user flows to polished, pixel-perfect interfaces and smooth interactions, ensuring your product stands out in the market.",
    },
    {
      question: "Do You Help With Both Design And Development?",
      answer:
        "Absolutely. We offer end-to-end services, including UI/UX design, prototyping, and full-stack development for iOS and Android apps.",
    },
    {
      question: "What Types Of Projects Do You Work On?",
      answer:
        "We work on web and mobile apps across many industries — marketplaces, SaaS, fintech, health, and more. Tell us your idea and we’ll advise the best approach.",
    },
    {
      question: "How Do You Ensure Software Scalability?",
      answer:
        "Our codebase is built for scalability, enabling easy updates, feature additions, and integrations as your business evolves.",
    },
  ];

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className=" px-6 py-12 sm:px-12 max-w-6xl mx-auto scroll-mt-24" id="faq">
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-5xl font-extrabold text-[#09325E]">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-8">
        {faqs.map((f, i) => (
          <FAQItem
            key={i}
            id={i}
            question={f.question}
            answer={f.answer}
            isOpen={openId === i}
            onToggle={toggle}
          />
        ))}
      </div>
    </section>
  );
}
