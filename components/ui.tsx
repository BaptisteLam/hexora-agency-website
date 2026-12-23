import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "./Icons";

type Variant = "primary" | "dark" | "outline" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-cobalt text-white hover:bg-cobalt-ink",
  dark: "bg-ink text-paper hover:bg-[#26262a]",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "bg-white text-ink hover:bg-paper",
};

const sizes = {
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base",
  sm: "h-11 px-5 text-sm",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
};

export function buttonClasses(variant: Variant = "primary", size: keyof typeof sizes = "md") {
  return `inline-flex items-center justify-center gap-2 rounded-[var(--radius-field)] font-medium transition-colors duration-200 ease-[var(--ease-hexora)] ${variants[variant]} ${sizes[size]}`;
}

export function ButtonLink({ variant = "primary", size = "md", arrow, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={`${buttonClasses(variant, size)} ${className}`} {...props}>
      {children}
      {arrow && <ArrowRight />}
    </Link>
  );
}

export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`inline-flex border-b border-current pb-0.5 font-medium text-cobalt transition-colors hover:text-cobalt-ink ${className}`}
      {...props}
    />
  );
}

export function Tag({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex h-8 items-center rounded-full border px-3.5 text-sm ${
        active ? "border-ink bg-ink text-paper" : "border-line bg-surface"
      }`}
    >
      {children}
    </span>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`label ${className}`}>{children}</span>;
}

/** En-tête de section : label numéroté + titre H2 */
export function SectionHeading({
  label,
  title,
  action,
  dark,
}: {
  label: string;
  title: ReactNode;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
        <Label className={dark ? "text-cobalt-light" : "text-cobalt"}>{label}</Label>
        <h2 className="max-w-[760px] text-[clamp(36px,5vw,64px)] leading-[1.02] font-medium tracking-[-0.04em]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

/** Bloc filet : simple filet supérieur, sans fond ni bordure */
export function RuleBlock({
  marker,
  title,
  children,
  dark,
}: {
  marker: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-3 border-t pt-6 ${dark ? "border-[#3a3a3e]" : "border-ink"}`}>
      <span className={`font-mono text-xs ${dark ? "text-cobalt-light" : "text-cobalt"}`}>{marker}</span>
      <span className="text-[22px] font-medium tracking-[-0.02em]">{title}</span>
      <span className={`text-base leading-[1.55] ${dark ? "text-muted-dark" : "text-muted"}`}>{children}</span>
    </div>
  );
}
