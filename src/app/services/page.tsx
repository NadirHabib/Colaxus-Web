import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Remote Staffing Services | Virtual Assistants, IT, Sales & More",
  description:
    "Colaxus offers full-spectrum remote staffing — virtual assistants, IT & tech talent, sales teams, customer support, finance, and creative professionals for US & Canadian businesses.",
};

const services = [
  {
    icon: "🖥️",
    title: "Virtual Assistants & Admin",
    description:
      "Executive VAs, administrative coordinators, and operations support professionals who handle your day-to-day so you can focus on growth.",
    capabilities: ["Calendar & inbox management", "Travel booking", "Data entry & research", "CRM management", "Report preparation"],
    color: "cyan",
  },
  {
    icon: "⚙️",
    title: "IT & Tech Talent",
    description:
      "Full-stack developers, QA engineers, cloud architects, and DevOps professionals who integrate seamlessly into your existing workflows.",
    capabilities: ["Web & app development", "Cloud infrastructure (AWS/GCP/Azure)", "QA & testing", "DevOps & CI/CD", "Cybersecurity"],
    color: "purple",
  },
  {
    icon: "📈",
    title: "Sales & Marketing",
    description:
      "Demand-generation specialists, SDRs, content marketers, and paid ads managers who deliver measurable pipeline and ROI.",
    capabilities: ["Lead generation & SDR", "Content creation & SEO", "Paid ads management", "Email marketing", "Social media management"],
    color: "pink",
  },
  {
    icon: "🎧",
    title: "Customer Support & BPO",
    description:
      "24/7-ready support agents and BPO teams trained in your brand standards, escalation processes, and ticketing systems.",
    capabilities: ["Live chat & email support", "Phone support", "Help desk management", "Returns & order management", "Multilingual support"],
    color: "cyan",
  },
  {
    icon: "💼",
    title: "Finance & Accounting",
    description:
      "Bookkeepers, accountants, and financial analysts who keep your financials accurate, your taxes compliant, and your reporting on time.",
    capabilities: ["Bookkeeping & accounts payable", "Payroll processing", "Financial reporting", "Tax preparation support", "Budget forecasting"],
    color: "purple",
  },
  {
    icon: "🎨",
    title: "Creative & Design",
    description:
      "Graphic designers, video editors, UX/UI designers, and brand specialists who elevate your visual identity and content output.",
    capabilities: ["Brand identity & logos", "UI/UX design", "Video editing & motion", "Social media graphics", "Print & digital design"],
    color: "pink",
  },
];

const colorMap: Record<string, string> = {
  cyan: "hover:border-sky-400/50 dark:hover:border-cyan-400/40 hover:glow-cyan",
  purple: "hover:border-indigo-400/50 dark:hover:border-purple-400/40 hover:glow-purple",
  pink: "hover:border-pink-400/50 dark:hover:border-pink-400/40",
};

const badgeMap: Record<string, string> = {
  cyan: "bg-sky-500/10 dark:bg-cyan-400/10 text-sky-700 dark:text-cyan-300",
  purple: "bg-indigo-500/10 dark:bg-purple-400/10 text-indigo-700 dark:text-purple-300",
  pink: "bg-pink-500/10 dark:bg-pink-400/10 text-pink-700 dark:text-pink-300",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Our Services</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-6 text-slate-900 dark:text-white">
            Every Role You Need. <span className="gradient-text">One Partner.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            From a single specialist to a fully outsourced department — Colaxus sources, vets, and deploys talent across every business function.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {services.map((svc, idx) => (
            <Reveal key={svc.title} delay={idx * 60}>
              <div
                className={`glass rounded-2xl p-6 sm:p-7 h-full transition-all duration-300 group hover:-translate-y-1.5 ${colorMap[svc.color]}`}
              >
                <div className="text-4xl mb-4">{svc.icon}</div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-3">
                  {svc.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5">{svc.description}</p>
                <ul className="space-y-2">
                  {svc.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${badgeMap[svc.color]}`}>✓</span>
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl mx-auto glass rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-4">Not Sure What You Need?</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-8 text-sm sm:text-base">
                Book a free 30-minute discovery call. We&apos;ll help you map out exactly the roles and structure that will drive your growth.
              </p>
              <Link href="/contact" className="btn-primary">Book a Free Call</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
