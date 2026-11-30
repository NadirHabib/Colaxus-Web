import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ | Remote Staffing Questions Answered",
  description:
    "Get answers to the most common questions about remote staffing, pricing, vetting, timelines, and working with Colaxus.",
};

const faqs = [
  {
    category: "Getting Started",
    items: [
      {
        q: "How quickly can I get a remote team member placed?",
        a: "Our average shortlist turnaround is 72 hours from receiving your brief. Final placement (after your interviews and selection) typically takes 5–10 business days.",
      },
      {
        q: "Do I need to sign a long-term contract?",
        a: "No. All plans are month-to-month by default. We also offer discounted 6- and 12-month rates for clients who want to lock in pricing.",
      },
      {
        q: "What countries do you source talent from?",
        a: "We source from 32+ countries, with deep talent pools in South Asia, Southeast Asia, Eastern Europe, and Latin America — all selected for strong English communication skills and professional work ethic.",
      },
    ],
  },
  {
    category: "Vetting & Quality",
    items: [
      {
        q: "How do you vet candidates?",
        a: "Every candidate goes through our 7-stage vetting process: application screening, skills assessment, personality & culture fit test, language proficiency check, background verification, panel interview, and reference checks.",
      },
      {
        q: "What percentage of applicants make it through vetting?",
        a: "Less than 3%. We receive hundreds of applications for every role and present only the candidates we'd confidently hire ourselves.",
      },
      {
        q: "What if the hire doesn't perform as expected?",
        a: "Growth and Enterprise clients get our talent replacement guarantee. If a placement isn't meeting expectations within the first 90 days, we'll source a replacement at no additional cost.",
      },
    ],
  },
  {
    category: "Pricing & Billing",
    items: [
      {
        q: "What's included in the per-seat monthly price?",
        a: "Everything. Talent sourcing, vetting, onboarding support, HR administration, payroll processing, compliance handling, and ongoing account management are all included.",
      },
      {
        q: "Are there any setup or placement fees?",
        a: "None. We don't charge placement fees, setup fees, or recruitment surcharges. The per-seat monthly rate is all-inclusive.",
      },
      {
        q: "Do you offer volume discounts?",
        a: "Yes. The per-seat rate decreases as you scale — the Growth plan already reflects a volume discount vs. Starter. For 10+ seats, contact us for a custom Enterprise quote.",
      },
    ],
  },
  {
    category: "Working Relationship",
    items: [
      {
        q: "Who manages the remote staff — Colaxus or my company?",
        a: "Day-to-day task direction comes from you. We handle HR, payroll, compliance, and performance support. You get the management upside without the administrative overhead.",
      },
      {
        q: "What time zones will my staff work in?",
        a: "We match staff to your preferred time zone. All candidates are briefed on and vetted for alignment with US Eastern, Central, Mountain, or Pacific time, depending on your location.",
      },
      {
        q: "What tools will my remote staff use?",
        a: "Your staff uses whichever tools your team already uses — Slack, Zoom, Asana, Jira, HubSpot, etc. We handle onboarding to your stack as part of the placement process.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-3xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">FAQ</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-5 text-slate-900 dark:text-white">
            Got Questions? <span className="gradient-text">We Have Answers.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Everything you need to know about working with Colaxus.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          {faqs.map((section, idx) => (
            <Reveal key={section.category} delay={idx * 50}>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300 mb-5 pb-3 border-b border-slate-200 dark:border-white/10">
                  {section.category}
                </h2>
                <FaqAccordion items={section.items} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Still Have Questions?</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8">Our team is happy to answer anything specific to your situation — no sales pressure, just clarity.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary w-full sm:w-auto">Talk to a Human</Link>
            <Link href="/pricing" className="btn-outline w-full sm:w-auto">View Pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
