import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--a23-page-max)] px-[var(--a23-page-gutter)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
