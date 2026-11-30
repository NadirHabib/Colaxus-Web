import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Colaxus",
  description: "How Colaxus collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">Legal</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 mb-2">Privacy Policy</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-10">Last updated: December 1, 2026</p>

        <div className="space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us. This may include your name, email address, company name, phone number, and any other information you choose to provide.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">2. How We Use Your Information</h2>
            <p>We use the information we collect to respond to your inquiries, provide our staffing services, send you relevant communications about your engagement with us, improve our website and services, and comply with legal obligations.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">3. Information Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">4. Cookies</h2>
            <p>We use cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookie settings through your browser preferences.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">5. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-slate-900 dark:text-white font-bold text-lg mb-3">6. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@colaxus.com" className="text-sky-600 dark:text-cyan-300 hover:underline font-medium">privacy@colaxus.com</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
