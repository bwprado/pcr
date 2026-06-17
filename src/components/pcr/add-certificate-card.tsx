"use client";

import { CirclePlusIcon } from "lucide-react";

type AddCertificateCardProps = {
  onClick: () => void;
};

export function AddCertificateCard({ onClick }: AddCertificateCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[220px] flex-col items-center justify-center border border-dashed border-pcr-outline-variant bg-white p-6 text-pcr-on-surface-variant transition-colors hover:bg-muted"
    >
      <CirclePlusIcon className="mb-2 size-10 text-primary transition-transform group-hover:scale-110" />
      <p className="font-mono text-sm font-medium uppercase tracking-wide">
        Register New Certification
      </p>
    </button>
  );
}
