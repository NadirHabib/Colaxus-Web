import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Colaxus | Our Mission, Team & Story",
  description:
    "Learn how Colaxus was built to solve the talent gap for US and Canadian businesses — connecting growth-stage companies with world-class remote professionals.",
};

const values = [
  {
    icon: "🎯",
    title: "Quality Over Quantity",
    desc: "We'd rather place one exceptional hire than ten mediocre ones. Our 7-stage vetting process ensures only the top 3% make it to your shortlist.",
  },
  {
    icon: "🤝",
    title: "Radical Transparency",
    desc: "No hidden fees, no surprise mark-ups. What you see in our pricing is exactly what you pay — ever.",
  },
  {
    icon: "⚡",
    title: "Speed Without Compromise",
    desc: "Our talent pipeline is always warm. We average 72 hours from brief to candidate shortlist — without cutting corners on quality.",
  },
  {
    icon: "🌐",
    title: "Global Reach, Local Understanding",
    desc: "We understand US and Canadian business culture deeply. Every hire is briefed on your time zone, communication style, and expectations.",
  },
];

const team = [
  { name: "Alex Mercer", role: "CEO & Co-Founder", bio: "Former VP of Operations at a Fortune 500 staffing firm. Built Colaxus to fix what was broken." },
  { name: "Priya Nair", role: "Head of Talent", bio: "10+ years in global recruitment. Personally led 500+ placements across SaaS, fintech, and e-commerce." },
  { name: "Jordan Hayes", role: "CTO", bio: "Full-stack engineer and systems architect. Built the proprietary vetting platform that powers Colaxus." },
  { name: "Sofia Ramirez", role: "Head of Client Success", bio: "Obsessed with outcomes. Ensures every client-talent relationship thrives beyond the first 90 days." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Our Story</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-6 text-slate-900 dark:text-white leading-tight">
            We Built Colaxus to <span className="gradient-text">Change Hiring</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Too many great companies were spending 3–6 months hiring the wrong people at the wrong price. We built Colaxus to give businesses a faster, smarter, more affordable path to world-class remote talent.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <Reveal>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Our Mission</span>
                <h2 className="text-3xl sm:text-4xl font-black mt-2 mb-6 text-slate-900 dark:text-white">
                  Leveling the Playing Field for Growth-Stage Businesses
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-5 text-sm sm:text-base">
                  Enterprise companies have always had access to global talent networks and HR infrastructure. We built Colaxus to give that same advantage to startups, SMBs, and agencies — without the enterprise price tag.
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  Every business we serve gets a dedicated account manager, a curated talent pipeline, and ongoing support — not just a job board with a matching algorithm.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "2019", label: "Founded" },
                { n: "32+", label: "Countries" },
                { n: "2,000+", label: "Placements" },
                { n: "500+", label: "Clients" },
              ].map((s, idx) => (
                <Reveal key={s.label} delay={idx * 60}>
                  <div className="glass rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                    <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{s.n}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 uppercase tracking-widest">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-100/80 dark:bg-slate-900/60">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-12 sm:mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 dark:text-purple-300">Our Values</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-2 text-slate-900 dark:text-white">What We Stand For</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 70}>
                <div className="glass rounded-2xl p-6 sm:p-7 h-full hover:-translate-y-1 transition-all duration-300">
                  <div className="text-3xl mb-3">{v.icon}</div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-12 sm:mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">The Team</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-2 text-slate-900 dark:text-white">People Who Actually Care</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 70}>
                <div className="glass rounded-2xl p-6 h-full text-center hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 dark:from-cyan-400 dark:to-purple-600 flex items-center justify-center mx-auto mb-4 group-hover:glow-cyan transition-all">
                    <span className="text-white dark:text-slate-950 font-black text-lg">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-0.5">{member.name}</h3>
                  <div className="text-xs text-sky-700 dark:text-cyan-300 mb-3 font-semibold">{member.role}</div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Want to Work With Us?</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8">Join 500+ businesses that trust Colaxus to build their remote teams.</p>
          <Link href="/contact" className="btn-primary">Book a Free Consultation</Link>
        </div>
      </section>
    </>
  );
}
