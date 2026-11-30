import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Client Portfolio | Remote Staffing Success Stories",
  description:
    "See how Colaxus has helped startups, SMBs, agencies, and enterprises across the USA and Canada build high-performing remote teams.",
};

const caseStudies = [
  {
    client: "GrowthStack",
    industry: "SaaS / Tech",
    location: "San Francisco, CA",
    result: "3× faster product releases",
    metric: "12 engineers placed in 3 weeks",
    description:
      "GrowthStack needed to scale their engineering team fast after a Series A. Colaxus sourced and placed 12 full-stack developers within 21 days — fully onboarded and shipping code by week 4.",
    tags: ["IT & Tech", "Engineering", "Startup"],
    color: "cyan",
  },
  {
    client: "NorthBridge Consulting",
    industry: "Management Consulting",
    location: "Toronto, ON",
    result: "60% reduction in admin overhead",
    metric: "5 executive VAs deployed",
    description:
      "NorthBridge's partners were spending 20+ hours/week on administrative tasks. Colaxus placed 5 senior executive VAs, freeing the team to focus exclusively on client delivery.",
    tags: ["Virtual Assistants", "Admin", "SMB"],
    color: "purple",
  },
  {
    client: "Dex Commerce",
    industry: "E-Commerce",
    location: "New York, NY",
    result: "CSAT score from 72% → 96%",
    metric: "24/7 support team of 18",
    description:
      "Dex Commerce was drowning in support tickets during peak season. Colaxus built them a 24/7 BPO support team of 18 agents — trained, deployed, and fully operational in 2 weeks.",
    tags: ["Customer Support", "BPO", "E-Commerce"],
    color: "pink",
  },
  {
    client: "Apex Financial Group",
    industry: "Financial Services",
    location: "Chicago, IL",
    result: "$340K saved in year one",
    metric: "Full finance team of 7",
    description:
      "Apex replaced their local bookkeeping and accounting staff with a 7-person remote finance team, maintaining full US GAAP compliance while cutting costs by 68%.",
    tags: ["Finance & Accounting", "Compliance", "Enterprise"],
    color: "cyan",
  },
  {
    client: "LaunchBolt Agency",
    industry: "Digital Marketing Agency",
    location: "Austin, TX",
    result: "Output volume increased 4×",
    metric: "10-person creative team",
    description:
      "LaunchBolt scaled their content production by placing a 10-person creative team covering copywriters, designers, and video editors — all managed through a single Colaxus pod.",
    tags: ["Creative & Design", "Marketing", "Agency"],
    color: "purple",
  },
  {
    client: "ClearPath Health",
    industry: "Healthcare Tech",
    location: "Vancouver, BC",
    result: "HIPAA-compliant team in 10 days",
    metric: "8 specialized support staff",
    description:
      "ClearPath needed HIPAA-trained support staff fast. Colaxus sourced, vetted, and deployed 8 healthcare-specialized agents within 10 business days, fully compliant from day one.",
    tags: ["Customer Support", "Healthcare", "Compliance"],
    color: "pink",
  },
];

const colorBorderMap: Record<string, string> = {
  cyan: "hover:border-sky-400/50 dark:hover:border-cyan-400/40",
  purple: "hover:border-indigo-400/50 dark:hover:border-purple-400/40",
  pink: "hover:border-pink-400/50 dark:hover:border-pink-400/40",
};

const colorTagMap: Record<string, string> = {
  cyan: "bg-sky-500/10 dark:bg-cyan-400/10 text-sky-700 dark:text-cyan-300",
  purple: "bg-indigo-500/10 dark:bg-purple-400/10 text-indigo-700 dark:text-purple-300",
  pink: "bg-pink-500/10 dark:bg-pink-400/10 text-pink-700 dark:text-pink-300",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Portfolio</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-5 text-slate-900 dark:text-white">
            Real Results. <span className="gradient-text">Real Businesses.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            From funded startups to established enterprises — here&apos;s how Colaxus has helped businesses across North America scale smarter with remote talent.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {caseStudies.map((cs, idx) => (
            <Reveal key={cs.client} delay={idx * 60}>
              <div
                className={`glass rounded-2xl p-6 sm:p-7 h-full flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${colorBorderMap[cs.color]}`}
              >
                <div className="mb-4">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">{cs.client}</h2>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{cs.industry} · {cs.location}</div>
                </div>
                <div className="bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 rounded-xl p-4 mb-5">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Key Result</div>
                  <div className="text-xl font-black gradient-text">{cs.result}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{cs.metric}</div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex-1 mb-5">{cs.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2.5 py-1 rounded-full font-semibold ${colorTagMap[cs.color]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Your Success Story Starts Here</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8">Join 500+ businesses already scaling with Colaxus remote talent.</p>
          <Link href="/contact" className="btn-primary">Start Your Journey</Link>
        </div>
      </section>
    </>
  );
}
