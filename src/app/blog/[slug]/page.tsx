import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `https://colaxus.com/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            author: {
              "@type": "Person",
              name: post.author.name,
            },
            publisher: {
              "@type": "Organization",
              name: "Colaxus",
              url: "https://colaxus.com",
            },
            datePublished: post.date,
          }),
        }}
      />

      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-cyan-300 hover:underline mb-8"
        >
          ← Back to all articles
        </Link>

        <div className="mb-8">
          <span className="inline-block text-xs px-3 py-1 rounded-full font-bold bg-sky-500/10 dark:bg-cyan-400/10 text-sky-700 dark:text-cyan-300 mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight mb-5">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 pb-6 border-b border-slate-200 dark:border-white/10">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {post.author.name} · {post.author.role}
            </span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>

        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="glass rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                    >
                      <span className="text-sky-600 dark:text-cyan-300 font-bold mt-0.5">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* CTA */}
        <div className="glass rounded-3xl p-8 text-center mt-12">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
            Ready to Put This Into Practice?
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mb-6 max-w-lg mx-auto">
            Let Colaxus source, vet, and onboard your next remote team member in as little as 72 hours.
          </p>
          <Link href="/contact" className="btn-primary">
            Book Free Consultation
          </Link>
        </div>

        {/* Related Articles */}
        <div className="mt-14">
          <h3 className="text-lg font-black text-slate-900 dark:text-white mb-5">
            More From Colaxus
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="glass rounded-2xl p-5 hover:border-sky-400/50 dark:hover:border-cyan-400/40 transition-all hover:-translate-y-1 block"
              >
                <span className="text-xs font-semibold text-sky-600 dark:text-cyan-300">
                  {item.category} · {item.readTime}
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white mt-1.5 mb-2 leading-snug">
                  {item.title}
                </h4>
                <span className="text-xs font-semibold text-sky-600 dark:text-cyan-300">
                  Read Article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
