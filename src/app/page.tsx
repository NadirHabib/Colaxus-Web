import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Colaxus | Remote Staffing Agency for US & Canadian Businesses",
  description:
    "Scale your team with world-class remote talent. Colaxus handles sourcing, vetting, and onboarding for startups, SMBs, and enterprises across the USA and Canada.",
};

const stats = [
  { value: "500+", label: "Businesses Served" },
  { value: "2,000+", label: "Placements Made" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "72h", label: "Avg. Time to Hire" },
];

const services = [
  {
    icon: "🖥️",
    title: "Virtual Assistants",
    description: "Skilled VAs who handle admin, scheduling, research, and communication — letting you focus on what matters.",
  },
  {
    icon: "⚙️",
    title: "IT & Tech Talent",
    description: "Developers, QA engineers, cloud architects, and DevOps professionals ready to integrate with your team.",
  },
  {
    icon: "📈",
    title: "Sales & Marketing",
    description: "Lead generation specialists, SDRs, content creators, and digital marketers that drive measurable ROI.",
  },
  {
    icon: "🎧",
    title: "Customer Support",
    description: "24/7-capable support agents and BPO teams trained in your brand voice and ticketing systems.",
  },
  {
    icon: "💼",
    title: "Finance & Accounting",
    description: "Bookkeepers, accountants, and financial analysts who keep your numbers clean and your compliance current.",
  },
  {
    icon: "🎨",
    title: "Creative & Design",
    description: "Graphic designers, video editors, UX designers, and brand specialists at a fraction of local cost.",
  },
];

const steps = [
  { step: "01", title: "Tell Us What You Need", desc: "Share your team requirements, role descriptions, and culture fit — we listen first." },
  { step: "02", title: "We Source & Vet", desc: "Our talent team screens, interviews, and skill-tests candidates from our global network." },
  { step: "03", title: "You Meet the Best", desc: "Review a curated shortlist. Interview your top picks and choose with full confidence." },
  { step: "04", title: "Onboard & Scale", desc: "We handle contracts, payroll, and HR — you just onboard and start scaling." },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden gradient-bg grid-overlay">
        <div className="absolute top-20 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-sky-400/15 dark:bg-cyan-500/12 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-indigo-400/15 dark:bg-purple-500/12 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "3s" }} />

        <div className="relative z-10 w-full max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 sm:pt-32 pb-16 sm:pb-20">
          <div className="animate-fade-up inline-flex items-center gap-2 glass border border-sky-500/25 dark:border-cyan-400/30 rounded-full px-4 py-1.5 mb-7 text-[11px] sm:text-xs font-semibold text-sky-700 dark:text-cyan-300 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-sky-500 dark:bg-cyan-400 rounded-full animate-pulse-glow" />
            Remote Staffing Agency — USA & Canada
          </div>

          <h1 className="animate-fade-up animate-delay-100 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
            <span className="text-slate-900 dark:text-white">Build Your Dream Team.</span>
            <br />
            <span className="gradient-text text-glow-cyan">Without Limits.</span>
          </h1>

          <p className="animate-fade-up animate-delay-200 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed">
            Colaxus connects US & Canadian businesses with elite remote professionals — vetted, onboarded, and ready to perform from day one. Scale fast. Cut costs. Stay ahead.
          </p>

          <div className="animate-fade-up animate-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto text-sm py-3.5 px-8">
              Start Hiring Today
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/services" className="btn-outline w-full sm:w-auto text-sm py-3.5 px-8">
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="animate-fade-up animate-delay-400 mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 sm:p-5 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{s.value}</div>
                <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 uppercase tracking-widest font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto">
          <Reveal>
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">What We Do</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-2 mb-4 text-slate-900 dark:text-white">
                Full-Spectrum <span className="gradient-text">Remote Talent</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
                Whether you need one specialist or an entire outsourced department, Colaxus delivers.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <Reveal key={svc.title} delay={idx * 60}>
                <div className="glass rounded-2xl p-6 h-full group hover:-translate-y-1.5 hover:border-sky-400/50 dark:hover:border-cyan-400/40 hover:glow-cyan transition-all duration-300">
                  <div className="text-3xl mb-4">{svc.icon}</div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-cyan-300 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{svc.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-outline text-sm">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-100/80 dark:bg-slate-900/60">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 dark:text-purple-300">Our Process</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-2 text-slate-900 dark:text-white">
                Hire in <span className="gradient-text">4 Simple Steps</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 80}>
                <div className="glass rounded-2xl p-6 h-full relative overflow-hidden group hover:-translate-y-1.5 hover:border-indigo-400/50 dark:hover:border-purple-400/40 transition-all duration-300">
                  <div className="text-5xl font-black text-indigo-500/10 dark:text-purple-400/15 absolute top-3 right-4 leading-none pointer-events-none select-none">
                    {s.step}
                  </div>
                  <div className="text-xs font-bold text-indigo-600 dark:text-purple-300 mb-3 uppercase tracking-widest relative z-10">
                    Step {s.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 pr-8 relative z-10">
                    {s.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed relative z-10">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY COLAXUS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Why Choose Us</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-2 mb-6 text-slate-900 dark:text-white leading-tight">
                  The Smarter Way to <span className="gradient-text">Scale Your Business</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                  Traditional hiring is slow, expensive, and risky. Colaxus flips the script — giving you access to pre-vetted talent from day one, with no long-term commitments unless you want them.
                </p>
                <ul className="space-y-3.5">
                  {[
                    "Save up to 70% vs. in-house hiring costs",
                    "72-hour average time to shortlist",
                    "Full HR, payroll & compliance handled",
                    "Dedicated account manager on every engagement",
                    "No hidden fees — transparent per-seat pricing",
                    "Risk-free 2-week trial on every placement",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                      <span className="text-sky-600 dark:text-cyan-300 font-bold mt-0.5 shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/about" className="btn-primary mt-8 inline-flex text-sm">
                  Learn About Colaxus →
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="glass rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-sky-400/15 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative">
                  <div className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white mb-2">70%</div>
                  <div className="text-slate-600 dark:text-slate-300 text-sm mb-8">Average cost savings vs. local hires</div>
                  <div className="space-y-5">
                    {[
                      { label: "Talent Quality", pct: 97 },
                      { label: "Placement Speed", pct: 92 },
                      { label: "Client Retention", pct: 95 },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-2">
                          <span className="font-medium">{bar.label}</span>
                          <span className="text-sky-600 dark:text-cyan-300 font-bold">{bar.pct}%</span>
                        </div>
                        <div className="h-2.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 dark:from-cyan-400 dark:to-purple-500 transition-all duration-1000"
                            style={{ width: `${bar.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative glass border border-sky-400/25 dark:border-cyan-400/25 rounded-3xl p-8 sm:p-14 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-indigo-500/5 to-pink-500/5 pointer-events-none" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-sky-500 dark:via-cyan-400 to-transparent" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4">
                  Ready to <span className="gradient-text">Scale Smarter?</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-lg mx-auto text-sm sm:text-base">
                  Get your free staffing consultation today. No commitment — just clarity on how Colaxus can grow your team.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="btn-primary w-full sm:w-auto">
                    Book Free Consultation
                  </Link>
                  <Link href="/pricing" className="btn-outline w-full sm:w-auto">
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
