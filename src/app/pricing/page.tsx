import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Pricing | Transparent Per-Seat Remote Staffing Plans",
  description:
    "Simple, transparent per-seat pricing for remote staffing. Choose from Starter, Growth, or Enterprise plans — no hidden fees, no long-term lock-ins.",
};

const tiers = [
  {
    name: "Starter",
    tagline: "Perfect for solopreneurs & small teams",
    price: 1499,
    unit: "/ seat / month",
    highlight: false,
    features: [
      "1–3 remote staff members",
      "Dedicated talent coordinator",
      "72-hour shortlist guarantee",
      "Basic background checks",
      "Standard onboarding support",
      "Email & chat support",
      "Monthly performance reviews",
    ],
    cta: "Get Started",
    ctaLink: "/contact",
  },
  {
    name: "Growth",
    tagline: "Best for scaling SMBs & agencies",
    price: 1299,
    unit: "/ seat / month",
    highlight: true,
    badge: "Most Popular",
    features: [
      "4–15 remote staff members",
      "Dedicated account manager",
      "48-hour shortlist guarantee",
      "Advanced background & skills vetting",
      "Full onboarding & 90-day check-ins",
      "Priority support (24/7)",
      "Bi-weekly performance reviews",
      "Talent replacement guarantee",
      "Culture fit assessment",
    ],
    cta: "Start Scaling",
    ctaLink: "/contact",
  },
  {
    name: "Enterprise",
    tagline: "For large orgs & full-team outsourcing",
    price: null,
    unit: "Custom pricing",
    highlight: false,
    features: [
      "15+ remote staff members",
      "Dedicated team pod (manager + HR)",
      "Same-day shortlist SLA",
      "Full due diligence & compliance",
      "White-glove onboarding",
      "24/7 dedicated Slack channel",
      "Weekly executive reporting",
      "Unlimited replacements",
      "Custom SLA agreements",
      "Multi-country deployment",
    ],
    cta: "Contact Sales",
    ctaLink: "/contact",
  },
];

const faqs = [
  {
    q: "Is there a setup or placement fee on top of the per-seat price?",
    a: "No. Our pricing is fully all-inclusive. The per-seat monthly rate covers sourcing, vetting, onboarding support, HR administration, and ongoing account management.",
  },
  {
    q: "What is the minimum commitment?",
    a: "We offer month-to-month contracts on all plans. We also offer discounted 6-month and 12-month rates — ask your account manager for details.",
  },
  {
    q: "What if the hire doesn't work out?",
    a: "Growth and Enterprise plans include a talent replacement guarantee. If a placement doesn't work out within the first 90 days, we'll source a replacement at no additional cost.",
  },
  {
    q: "Are there volume discounts?",
    a: "Yes. The per-seat rate decreases as you scale. Contact us for a custom quote if you need 10+ seats.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-3xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Pricing</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-5 text-slate-900 dark:text-white">
            Simple. <span className="gradient-text">Transparent.</span> No Surprises.
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Per-seat monthly pricing that scales with you. No placement fees. No hidden charges.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 items-stretch">
          {tiers.map((tier, idx) => (
            <Reveal key={tier.name} delay={idx * 80} className="flex">
              <div
                className={`relative glass rounded-3xl p-7 sm:p-8 flex flex-col w-full transition-all duration-300 hover:-translate-y-1 ${
                  tier.highlight
                    ? "border-sky-500/60 dark:border-cyan-400/60 glow-cyan md:scale-[1.03]"
                    : "hover:border-sky-400/40 dark:hover:border-cyan-400/30"
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-indigo-600 dark:from-cyan-400 dark:to-indigo-500 text-white dark:text-slate-950 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap shadow-md">
                    {tier.badge}
                  </div>
                )}
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">{tier.name}</h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">{tier.tagline}</p>
                </div>
                <div className="mb-7">
                  {tier.price ? (
                    <>
                      <span className="text-4xl sm:text-5xl font-black gradient-text">${tier.price}</span>
                      <span className="text-slate-600 dark:text-slate-300 text-sm ml-2">{tier.unit}</span>
                    </>
                  ) : (
                    <span className="text-3xl font-black text-slate-900 dark:text-white">{tier.unit}</span>
                  )}
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <span className="text-sky-600 dark:text-cyan-300 font-bold shrink-0 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={tier.ctaLink}
                  className={tier.highlight ? "btn-primary justify-center w-full" : "btn-outline justify-center w-full"}
                >
                  {tier.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-3xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white text-center mb-10">Pricing FAQs</h2>
          <FaqAccordion items={faqs} />
        </Reveal>
      </section>
    </>
  );
}
