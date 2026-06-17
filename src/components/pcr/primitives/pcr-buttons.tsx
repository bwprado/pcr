import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentProps<typeof Button>;

export function PcrPrimaryButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={cn(
        "h-10 rounded px-6 font-mono text-sm font-medium uppercase tracking-wide",
        className,
      )}
      {...props}
    />
  );
}

export function PcrOutlineButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        "h-10 rounded border-pcr-frame-border bg-white px-4 font-mono text-sm font-medium uppercase tracking-wide",
        className,
      )}
      {...props}
    />
  );
}

export function PcrGhostButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="ghost"
      className={cn(
        "h-10 px-6 font-mono text-sm font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
