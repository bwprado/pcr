"use client";

import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type PcrDialogShellProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  footer: ReactNode | null;
  className?: string;
};

export function PcrDialogShell({
  open,
  onOpenChange,
  title,
  children,
  footer,
  className,
}: PcrDialogShellProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className={cn(
          "max-w-2xl gap-0 overflow-hidden rounded-xl p-0 sm:max-w-2xl",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-pcr-frame-border px-6 py-5">
          <DialogTitle className="font-heading text-2xl font-medium text-foreground">
            {title}
          </DialogTitle>
        </div>
        <div className="flex flex-col gap-8 px-6 py-6 md:px-8 md:py-8">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-4 border-t border-pcr-frame-border bg-muted/40 px-6 py-5">
            {footer}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
