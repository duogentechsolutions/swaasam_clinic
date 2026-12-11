import type { ElementType } from "react";

/**
 * Renders text as masked words that rise into place when the element gets `.in`.
 * Wrap words in *asterisks* to set them in italic, e.g. "One *pair* of lungs."
 * Split at render time, so there is no layout shift and screen readers get one label.
 */
export default function Words({
  text,
  as: Tag = "span",
  className = "",
  reveal = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  reveal?: boolean;
}) {
  const plain = text.replace(/\*/g, "");
  const tokens: { word: string; italic: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((chunk) => {
    const italic = chunk.startsWith("*") && chunk.endsWith("*");
    chunk
      .replace(/\*/g, "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => tokens.push({ word, italic }));
  });

  return (
    <Tag className={`words ${className}`} aria-label={plain} {...(reveal ? { "data-reveal": "" } : {})}>
      {tokens.map((t, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            <span style={{ ["--i" as string]: i }}>{t.italic ? <em>{t.word}</em> : t.word}</span>
          </span>
          {i < tokens.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
