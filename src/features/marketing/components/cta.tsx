import { cn } from "@/lib/utils";

const variants = {
  /* #151515 on #F26A38 ≈ 6.0:1 (WCAG AA). White/cream on orange fails. */
  primary:
    "bg-[#F26A38] text-[#151515] hover:bg-[#F3F0E8] focus-visible:bg-[#F3F0E8]",
  secondary:
    "border border-[#F3F0E8]/45 text-[#F3F0E8] hover:border-[#F26A38] hover:text-[#F26A38]",
  outline:
    "border border-[#F26A38] text-[#F3F0E8] hover:bg-[#F26A38] hover:text-[#151515] focus-visible:bg-[#F26A38] focus-visible:text-[#151515]",
} as const;

export function ctaClassName(
  variant: keyof typeof variants,
  className?: string,
) {
  return cn(
    "a23-display inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 px-5 text-[0.95rem] tracking-[-0.03em] transition-colors disabled:cursor-wait disabled:opacity-60",
    variants[variant],
    className,
  );
}

export function CtaLink({
  href,
  variant = "primary",
  children,
  className,
  onClick,
}: {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a href={href} className={ctaClassName(variant, className)} onClick={onClick}>
      <span>{children}</span>
      {variant === "primary" ? (
        <span aria-hidden="true" className="h-px w-6 bg-current" />
      ) : null}
    </a>
  );
}
