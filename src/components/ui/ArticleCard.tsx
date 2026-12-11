import Link from "next/link";
import { Clock } from "lucide-react";
import { readingTime, type Article } from "@/content/articles";
import { CoverArt } from "@/components/art/CoverArt";

export function ArticleCard({ a, headingLevel = 3 }: { a: Article; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <CoverArt variant={a.art} className="h-full w-full transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal backdrop-blur">{a.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <H className="text-lg font-bold leading-snug">
          <Link href={`/resources/${a.slug}`} className="after:absolute after:inset-0 group-hover:text-teal">{a.title}</Link>
        </H>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>
        <p className="mt-5 flex items-center gap-2 text-xs font-medium text-muted">
          <Clock className="size-3.5" aria-hidden="true" /> {readingTime(a)} min read
          {a.date && <> · <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time></>}
        </p>
      </div>
    </article>
  );
}
