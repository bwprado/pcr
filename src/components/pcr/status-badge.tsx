import type { CertificateStatus } from "@/lib/certificates";
import { STATUS_LABELS } from "@/lib/certificates";
import { cn } from "@/lib/utils";

const statusStyles: Record<CertificateStatus, string> = {
  active: "border-green-200 bg-green-100 text-green-700",
  renewal_due: "border-orange-200 bg-orange-100 text-orange-700",
  expired: "border-red-200 bg-red-100 text-red-700",
};

export function StatusBadge({
  status,
  className,
}: {
  status: CertificateStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded border px-2 py-1 text-[10px] font-bold uppercase tracking-wider",
        statusStyles[status],
        className,
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
