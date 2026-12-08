"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { createQuoteCheckoutAction } from "@/features/billing/actions/billing";
import { Button } from "@/components/ui/button";

export function PayQuoteButton({
  quoteId,
  disabled,
}: {
  quoteId: string;
  disabled?: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={disabled || isPending}
      onClick={() => {
        startTransition(async () => {
          const result = await createQuoteCheckoutAction(quoteId);
          if (result?.error) {
            toast.error(result.error);
          }
        });
      }}
    >
      {isPending ? "…" : "Pagar"}
    </Button>
  );
}
