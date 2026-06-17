"use client";

import { useState } from "react";
import type { Certificate, CertificateCategory } from "@/lib/certificates";
import { deriveStatus } from "@/lib/certificates";
import { CertificateDropzone } from "@/components/pcr/certificate-dropzone";
import {
  PcrGhostButton,
  PcrPrimaryButton,
} from "@/components/pcr/primitives/pcr-buttons";
import { isoFromDate, PcrDatePicker } from "@/components/pcr/primitives/pcr-date-picker";
import { PcrDialogShell } from "@/components/pcr/primitives/pcr-dialog-shell";
import { PcrFormLabel } from "@/components/pcr/primitives/pcr-form-label";
import { PcrInput } from "@/components/pcr/primitives/pcr-input";

type UploadCertificateDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CertificateCategory;
  onUpload: (certificate: Certificate) => void;
  formKey: number;
};

function UploadCertificateForm({
  category,
  onUpload,
  onClose,
}: {
  category: CertificateCategory;
  onUpload: (certificate: Certificate) => void;
  onClose: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [issuingBody, setIssuingBody] = useState("");
  const [issueDate, setIssueDate] = useState<Date | undefined>();
  const [expirationDate, setExpirationDate] = useState<Date | undefined>();
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setFormError("Certificate name is required.");
      return;
    }
    if (!expirationDate) {
      setFormError("Expiration date is required.");
      return;
    }
    const expirationIso = isoFromDate(expirationDate);
    onUpload({
      id: `cert-${Date.now()}`,
      title: title.trim(),
      certificationId: `#UP-${Date.now().toString().slice(-6)}`,
      expirationDate: expirationIso,
      status: deriveStatus(expirationIso),
      category,
      issuingBody: issuingBody.trim() || undefined,
      issueDate: issueDate ? isoFromDate(issueDate) : undefined,
    });
    onClose();
  };

  return (
    <form id="upload-certificate-form" onSubmit={handleSubmit} className="space-y-8">
      <CertificateDropzone
        file={file}
        onFileChange={setFile}
        error={fileError}
        onError={setFileError}
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <PcrFormLabel htmlFor="upload-title">Certificate Name</PcrFormLabel>
          <PcrInput
            id="upload-title"
            placeholder="e.g. Advanced Cardiac Life Support (ACLS)"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <PcrFormLabel htmlFor="upload-issuing-body">Issuing Body</PcrFormLabel>
          <PcrInput
            id="upload-issuing-body"
            placeholder="e.g. American Heart Association"
            value={issuingBody}
            onChange={(event) => setIssuingBody(event.target.value)}
          />
        </div>
        <div>
          <PcrFormLabel>Issue Date</PcrFormLabel>
          <PcrDatePicker value={issueDate} onChange={setIssueDate} />
        </div>
        <div>
          <PcrFormLabel>Expiration Date</PcrFormLabel>
          <PcrDatePicker value={expirationDate} onChange={setExpirationDate} />
        </div>
      </div>
      {formError ? <p className="text-sm text-pcr-error">{formError}</p> : null}
    </form>
  );
}

export function UploadCertificateDialog({
  open,
  onOpenChange,
  category,
  onUpload,
  formKey,
}: UploadCertificateDialogProps) {
  return (
    <PcrDialogShell
      open={open}
      onOpenChange={onOpenChange}
      title="Upload Certificate"
      footer={
        <>
          <PcrGhostButton type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </PcrGhostButton>
          <PcrPrimaryButton type="submit" form="upload-certificate-form">
            Upload &amp; Save
          </PcrPrimaryButton>
        </>
      }
    >
      {open ? (
        <UploadCertificateForm
          key={`${category}-${formKey}`}
          category={category}
          onUpload={onUpload}
          onClose={() => onOpenChange(false)}
        />
      ) : null}
    </PcrDialogShell>
  );
}
