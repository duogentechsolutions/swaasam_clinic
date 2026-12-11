"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { articles, categories, type Category } from "@/content/articles";
import { ArticleCard } from "@/components/ui/ArticleCard";

export function ArticleBrowser() {
  const [cat, setCat] = useState<Category | "All">("All");
  const list = cat === "All" ? articles : articles.filter((a) => a.category === cat);
  const count = (c: Category) => articles.filter((a) => a.category === c).length;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`relative h-10 rounded-full px-4 text-sm font-semibold transition-colors ${cat === c ? "text-white" : "border border-line bg-white text-ink/75 hover:border-teal hover:text-teal"}`}
          >
            {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-teal" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{c}{c !== "All" && <span className="ml-1.5 opacity-60">{count(c)}</span>}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} articles shown</p>
      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((a) => (
            <motion.li
              key={a.slug} layout
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArticleCard a={a} headingLevel={2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
