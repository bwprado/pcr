import { ArrowUpDownIcon, UploadIcon } from "lucide-react";
import { PcrOutlineButton, PcrPrimaryButton } from "@/components/pcr/primitives/pcr-buttons";

type CertificatesToolbarProps = {
  onUploadClick: () => void;
};

export function CertificatesToolbar({ onUploadClick }: CertificatesToolbarProps) {
  return (
    <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
      <h2 className="font-heading text-2xl font-medium text-foreground">
        Active Compliance Portfolio
      </h2>
      <div className="flex gap-3">
        <PcrOutlineButton type="button">
          <ArrowUpDownIcon className="size-[18px]" />
          Sort
        </PcrOutlineButton>
        <PcrPrimaryButton type="button" onClick={onUploadClick}>
          <UploadIcon className="size-[18px]" />
          Upload Certification
        </PcrPrimaryButton>
      </div>
    </div>
  );
}
