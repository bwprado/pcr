import { ArrowRightIcon, MoreVerticalIcon } from "lucide-react";
import type { Certificate } from "@/lib/certificates";
import { formatDisplayDate } from "@/lib/certificates";
import { StatusBadge } from "@/components/pcr/status-badge";
import { cn } from "@/lib/utils";

type CertificateCardProps = {
  certificate: Certificate;
  onClick: () => void;
};

export function CertificateCard({ certificate, onClick }: CertificateCardProps) {
  const expirationClass =
    certificate.status === "renewal_due" || certificate.status === "expired"
      ? "text-pcr-error"
      : "text-primary";

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      className="certification-card cursor-pointer border border-pcr-frame-border bg-white p-6 transition-all"
    >
      <div className="mb-4 flex items-start justify-between">
        <StatusBadge status={certificate.status} />
        <button
          type="button"
          className="text-pcr-outline hover:text-foreground"
          onClick={(event) => event.stopPropagation()}
          aria-label="More options"
        >
          <MoreVerticalIcon className="size-5" />
        </button>
      </div>
      <h4 className="font-heading text-xl font-medium text-foreground">
        {certificate.title}
      </h4>
      <p className="mt-2 text-sm text-pcr-on-surface-variant">
        Certification ID: {certificate.certificationId}
      </p>
      <div className="mt-6 flex items-end justify-between border-t border-dashed border-pcr-frame-border pt-4">
        <div>
          <p className="text-[10px] font-bold uppercase text-pcr-outline">
            Expiration Date
          </p>
          <p className={cn("font-mono text-sm font-medium", expirationClass)}>
            {formatDisplayDate(certificate.expirationDate)}
          </p>
        </div>
        <span className="flex items-center gap-1 font-mono text-sm font-bold text-primary hover:underline">
          Details
          <ArrowRightIcon className="size-4" />
        </span>
      </div>
    </article>
  );
}
