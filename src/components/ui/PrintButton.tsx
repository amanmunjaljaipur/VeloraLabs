"use client";

import { Button } from "@/components/ui/Button";
import { Printer } from "lucide-react";

export function PrintButton({
  label = "Print / Save as PDF",
  prominent = false,
}: {
  label?: string;
  /** VL-40 T31: larger, high-contrast button that is easy to spot on a phone. */
  prominent?: boolean;
}) {
  return (
    <Button
      type="button"
      variant={prominent ? "cta" : "secondary"}
      size={prominent ? "lg" : "md"}
      onClick={() => window.print()}
      className={prominent ? "w-full print:hidden sm:w-auto" : "print:hidden"}
    >
      <Printer className="h-4 w-4" />
      {label}
    </Button>
  );
}