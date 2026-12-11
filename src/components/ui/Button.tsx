import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "light" | "outlineLight" | "link";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold text-[0.9375rem] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-soft)] focus-visible:outline-offset-4 active:scale-[0.98] whitespace-nowrap";
const variants: Record<Variant, string> = {
  primary: "bg-teal text-white px-6 h-12 hover:bg-teal-700 shadow-[0_10px_24px_-12px_rgb(22_125_131/0.8)]",
  secondary: "border border-navy/15 text-navy px-6 h-12 hover:border-teal hover:text-teal bg-white",
  light: "bg-white text-navy px-6 h-12 hover:bg-sage",
  outlineLight: "border border-white/30 text-white px-6 h-12 hover:bg-white/10 hover:border-white/60",
  link: "text-teal hover:text-teal-700 h-auto px-0 rounded-none",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
  icon?: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function Button({ href, children, variant = "primary", arrow, className = "", external, icon, ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
