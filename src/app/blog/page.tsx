import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog | Remote Work Insights & Staffing Strategy",
  description:
    "Expert articles on remote team management, global hiring trends, cost optimization, and building high-performance distributed teams.",
};

const colorTagMap: Record<string, string> = {
  cyan: "bg-sky-500/10 dark:bg-cyan-400/10 text-sky-700 dark:text-cyan-300",
  purple: "bg-indigo-500/10 dark:bg-purple-400/10 text-indigo-700 dark:text-purple-300",
  pink: "bg-pink-500/10 dark:bg-pink-400/10 text-pink-700 dark:text-pink-300",
};

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured) || blogPosts[0];
  const rest = blogPosts.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <section className="relative pt-28 sm:pt-32 pb-16 px-4 sm:px-6 overflow-hidden gradient-bg grid-overlay">
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-cyan-300">The Blog</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-5 text-slate-900 dark:text-white">
            Insights for <span className="gradient-text">Remote-First Leaders</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Strategy, tactics, and real data on building world-class remote teams.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
          <Reveal>
            <div className="glass rounded-3xl p-7 sm:p-10 mb-10 relative overflow-hidden hover:glow-cyan transition-all duration-300">
              <div className="absolute top-0 left-0 w-36 h-1 bg-gradient-to-r from-sky-500 dark:from-cyan-400 to-transparent" />
              <span className={`inline-block text-xs px-3 py-1 rounded-full font-bold mb-4 ${colorTagMap[featured.color]}`}>
                ⭐ Featured · {featured.category}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-4 leading-tight">
                {featured.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 max-w-2xl text-sm sm:text-base">
                {featured.excerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {featured.date} · {featured.readTime}
                </div>
                <Link href={`/blog/${featured.slug}`} className="btn-outline text-xs py-2.5 px-5">
                  Read Article →
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 60}>
                <div className="glass rounded-2xl p-6 h-full flex flex-col hover:-translate-y-1.5 hover:border-indigo-400/40 dark:hover:border-purple-400/35 transition-all duration-300">
                  <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-semibold mb-3 w-fit ${colorTagMap[post.color]}`}>
                    {post.category}
                  </span>
                  <h3 className="font-black text-slate-900 dark:text-white text-lg mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-white/10">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {post.date} · {post.readTime}
                    </div>
                    <Link href={`/blog/${post.slug}`} className="text-xs text-sky-600 dark:text-cyan-300 hover:underline font-semibold">
                      Read →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
