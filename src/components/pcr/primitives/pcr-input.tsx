import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type PcrInputProps = ComponentProps<typeof Input>;

export function PcrInput({ className, ...props }: PcrInputProps) {
  return (
    <Input
      className={cn(
        "h-10 rounded border-pcr-frame-border bg-white text-sm shadow-none",
        className,
      )}
      {...props}
    />
  );
}
