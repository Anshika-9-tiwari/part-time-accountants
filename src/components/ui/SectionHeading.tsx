import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  id?: string;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  id,
  eyebrow,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wide text-primary uppercase">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {description && (
        <div className="mt-4 text-base leading-relaxed text-base-content/80 md:text-lg">
          {description}
        </div>
      )}
    </header>
  );
}