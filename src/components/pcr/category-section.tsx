import type { ReactNode } from "react";
import { BadgeCheckIcon } from "lucide-react";
import { AddCertificateCard } from "@/components/pcr/add-certificate-card";
import type { CertificateCategory } from "@/lib/certificates";
import { CATEGORY_LABELS } from "@/lib/certificates";

type CategorySectionProps = {
  category: CertificateCategory;
  count: number;
  onAddClick: () => void;
  children: ReactNode;
};

export function CategorySection({
  category,
  count,
  onAddClick,
  children,
}: CategorySectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between border-l-4 border-primary bg-muted px-6 py-3">
        <div className="flex items-center gap-2">
          <BadgeCheckIcon className="size-5 fill-primary text-primary-foreground" />
          <h3 className="font-mono text-sm font-medium uppercase tracking-[0.2em]">
            {CATEGORY_LABELS[category]}
          </h3>
        </div>
        <span className="font-mono text-xs opacity-60">TOTAL ACTIVE: {count}</span>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {children}
        <AddCertificateCard onClick={onAddClick} />
      </div>
    </section>
  );
}
