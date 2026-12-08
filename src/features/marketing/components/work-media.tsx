import Image from "next/image";

import { CapabilityDrawing } from "@/features/marketing/components/drawings";
import type {
  PortfolioId,
  WorkScreenshot,
} from "@/features/marketing/localizations";

export function WorkMedia({
  id,
  screenshots,
}: {
  id: PortfolioId;
  screenshots?: {
    desktop?: WorkScreenshot;
    mobile?: WorkScreenshot;
  };
}) {
  const desktop = screenshots?.desktop;
  const mobile = screenshots?.mobile;

  if (!desktop && !mobile) {
    return (
      <div className="work-frame aspect-[16/10] border border-[var(--a23-line)] text-[#F3F0E8]">
        <CapabilityDrawing id={id} />
      </div>
    );
  }

  return (
    <div className="work-frame relative aspect-[16/10] border border-[var(--a23-line)] bg-[#101010] p-3 sm:p-4">
      {desktop ? (
        <div className="relative h-full w-full overflow-hidden border border-[var(--a23-line)] bg-[#151515]">
          <Image
            src={desktop.src}
            alt={desktop.alt}
            width={desktop.width}
            height={desktop.height}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      ) : null}
      {mobile ? (
        <div className="absolute right-3 bottom-3 w-[28%] overflow-hidden border border-[var(--a23-line)] bg-[#151515] shadow-[0_0_0_1px_rgba(243,240,232,0.08)] sm:right-4 sm:bottom-4">
          <Image
            src={mobile.src}
            alt={mobile.alt}
            width={mobile.width}
            height={mobile.height}
            className="h-auto w-full object-cover object-top"
            loading="lazy"
            sizes="120px"
          />
        </div>
      ) : null}
    </div>
  );
}
