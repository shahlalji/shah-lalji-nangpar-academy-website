import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  compact?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  compact = false,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : ""}>
      <div
        className={`mb-4 flex items-center gap-3 text-[0.67rem] font-bold uppercase tracking-[0.19em] sm:mb-5 sm:text-[0.7rem] sm:tracking-[0.22em] ${
          align === "center" ? "justify-center" : ""
        } ${isLight ? "text-school-gold" : "text-school-red"}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-8 ${isLight ? "bg-school-gold" : "bg-school-red"}`}
        />
        {eyebrow}
      </div>
      <h2
        className={`font-serif leading-[1] tracking-[-0.03em] sm:leading-[0.98] sm:tracking-[-0.035em] ${
          compact
            ? "text-[clamp(2rem,4.2vw,3.8rem)]"
            : "text-[clamp(2rem,5vw,4.65rem)]"
        } ${
          isLight ? "text-white" : "text-school-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-[0.95rem] leading-7 ${
            compact ? "sm:mt-5 sm:text-base sm:leading-7" : "sm:mt-6 sm:text-lg sm:leading-8"
          } ${
            align === "center" ? "mx-auto" : ""
          } ${isLight ? "text-white/70" : "text-school-muted"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
