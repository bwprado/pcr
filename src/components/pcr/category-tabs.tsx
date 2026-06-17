import type { CertificateCategory } from "@/lib/certificates";
import { CATEGORY_LABELS } from "@/lib/certificates";
import { cn } from "@/lib/utils";

const categories: CertificateCategory[] = ["core", "licenses", "ceus"];

type CategoryTabsProps = {
  active: CertificateCategory;
  onChange: (category: CertificateCategory) => void;
};

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="mb-8 flex gap-8 overflow-x-auto border-b border-pcr-frame-border">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={cn(
            "whitespace-nowrap pb-4 px-2 font-mono text-sm font-medium uppercase tracking-wide transition-all",
            active === category
              ? "border-b-2 border-primary text-primary"
              : "text-pcr-on-surface-variant hover:text-primary",
          )}
        >
          {CATEGORY_LABELS[category]}
        </button>
      ))}
    </div>
  );
}
