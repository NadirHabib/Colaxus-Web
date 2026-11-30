import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us | Get Your Free Staffing Consultation",
  description:
    "Ready to build your remote team? Contact Colaxus for a free 30-minute staffing consultation. We serve businesses across the USA and Canada.",
};

const contactMethods = [
  {
    icon: "📧",
    title: "Email Us",
    value: "hello@colaxus.com",
    sub: "We reply within 2 business hours",
    href: "mailto:hello@colaxus.com",
  },
  {
    icon: "📞",
    title: "Call Us",
    value: "+1 (800) COLAXUS",
    sub: "Mon–Fri, 9AM–6PM EST",
    href: "tel:+18002652987",
  },
  {
    icon: "💬",
    title: "Quick Inquiry",
    value: "Jump to the form",
    sub: "Get a tailored staffing plan today",
    href: "#contact-form",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-3xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Get in Touch</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-5 text-slate-900 dark:text-white">
            Let&apos;s Build Your <span className="gradient-text">Dream Team</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Tell us what you need. We&apos;ll get back to you within 2 hours with a plan.
          </p>
        </div>
      </section>

      <section id="contact-form" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          <div className="lg:col-span-3">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <Reveal delay={100}>
              <div className="mb-2">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Other Ways to Reach Us</h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm">We&apos;re a real team of real people. Reach out however works best for you.</p>
              </div>
              <div className="space-y-4">
                {contactMethods.map((m) => (
                  <a
                    key={m.title}
                    href={m.href}
                    className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-sky-400/50 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all group"
                  >
                    <div className="text-2xl">{m.icon}</div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">{m.title}</div>
                      <div className="font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-cyan-300 transition-colors">{m.value}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{m.sub}</div>
                    </div>
                  </a>
                ))}
                <div className="glass rounded-2xl p-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">Office Hours</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-200">Monday – Friday</span>
                      <span className="text-sky-700 dark:text-cyan-300 font-semibold">9:00 AM – 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-200">Saturday</span>
                      <span className="text-slate-600 dark:text-slate-300">By appointment</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-200">Sunday</span>
                      <span className="text-slate-500 dark:text-slate-400">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
