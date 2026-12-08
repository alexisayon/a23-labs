import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  title,
  id,
  children,
  tone = "dark",
}: {
  index: string;
  title: string;
  id: string;
  children?: React.ReactNode;
  tone?: "dark" | "paper";
}) {
  const muted =
    tone === "paper" ? "text-[#5c5c58]" : "text-[var(--a23-caption)]";

  return (
    <header className="grid gap-5 lg:grid-cols-12 lg:gap-8">
      <p className={cn("a23-caption lg:col-span-3", muted)}>{index}</p>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="a23-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.045em] text-balance"
        >
          {title}
        </h2>
        {children ? (
          <div className={cn("mt-6 max-w-2xl text-lg leading-relaxed", muted)}>
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
