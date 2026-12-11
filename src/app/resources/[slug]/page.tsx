import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleAlert, Clock } from "lucide-react";
import { articles, getArticle, readingTime } from "@/content/articles";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { CoverArt } from "@/components/art/CoverArt";
import { CtaBand } from "@/components/layout/CtaBand";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { ...pageMeta({ title: a.title, description: a.excerpt, path: `/resources/${a.slug}` }), openGraph: { type: "article", title: a.title, description: a.excerpt } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          url: `${site.url}/resources/${a.slug}`,
          ...(a.date ? { datePublished: a.date } : {}),
          publisher: { "@id": `${site.url}/#clinic` },
          about: a.category,
        }}
      />
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <CoverArt variant={a.art} className="absolute inset-0 -z-10 h-full w-full opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        <div className="container-x py-16 md:py-24">
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden="true" /> All resources
          </Link>
          <Reveal className="mt-8 max-w-3xl">
            <p className="flex items-center gap-3 text-sm text-teal-200">
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold">{a.category}</span>
              <span className="flex items-center gap-1.5 text-white/65"><Clock className="size-3.5" aria-hidden="true" /> {readingTime(a)} min read</span>
            </p>
            <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.5rem)] font-extrabold leading-[1.06] !text-white">{a.title}</h1>
            <p className="mt-5 text-lg text-white/75">{a.excerpt}</p>
          </Reveal>
        </div>
      </header>

      <article className="container-x py-16 md:py-20">
        <div className="prose-care mx-auto max-w-[42rem]">
          {a.body.map((b, i) =>
            "h" in b ? <h2 key={i}>{b.h}</h2>
            : "p" in b ? <p key={i}>{b.p}</p>
            : "list" in b ? <ul key={i}>{b.list.map((l) => <li key={l}>{l}</li>)}</ul>
            : (
              <p key={i} className="flex gap-3 rounded-xl border border-alert/15 bg-alert-50 p-5 text-[0.95rem]">
                <CircleAlert className="mt-1 size-5 shrink-0 text-alert" aria-hidden="true" /> <span>{b.note}</span>
              </p>
            ),
          )}
          <p className="!mt-12 rounded-xl bg-sage-50 p-5 text-sm leading-relaxed text-ink/75">
            This article is general health information from {site.clinic}. It is not personal medical advice; please consult a doctor about your own symptoms and treatment.
          </p>
        </div>
      </article>

      <section className="border-t border-line bg-white py-16 md:py-20" aria-labelledby="more-title">
        <div className="container-x">
          <h2 id="more-title" className="text-2xl font-extrabold">Keep reading</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => <li key={m.slug}><ArticleCard a={m} /></li>)}
          </ul>
        </div>
      </section>
      <div className="pt-20 md:pt-28"><CtaBand /></div>
    </>
  );
}
