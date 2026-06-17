"use client";

import {
  BellIcon,
  BriefcaseIcon,
  DownloadIcon,
  FileDownIcon,
  FileIcon,
} from "lucide-react";
import { useState } from "react";
import type { Certificate, CertificateFile, CertificateStatus } from "@/lib/certificates";
import { defaultReminderSettings, STATUS_LABELS } from "@/lib/certificates";
import { CertificateDropzone } from "@/components/pcr/certificate-dropzone";
import { StatusBadge } from "@/components/pcr/status-badge";
import {
  PcrGhostButton,
  PcrPrimaryButton,
} from "@/components/pcr/primitives/pcr-buttons";
import {
  dateFromIso,
  isoFromDate,
  PcrDatePicker,
} from "@/components/pcr/primitives/pcr-date-picker";
import { PcrDialogShell } from "@/components/pcr/primitives/pcr-dialog-shell";
import { PcrFormLabel } from "@/components/pcr/primitives/pcr-form-label";
import { PcrInput } from "@/components/pcr/primitives/pcr-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type CertificateEditDialogProps = {
  certificate: Certificate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (certificate: Certificate) => void;
};

type DialogTab = "info" | "file" | "reminders";

const statusOptions: CertificateStatus[] = [
  "active",
  "renewal_due",
  "expired",
];

const dialogTabs: {
  id: DialogTab;
  label: string;
  icon: typeof BriefcaseIcon;
}[] = [
  { id: "info", label: "Certificate Information", icon: BriefcaseIcon },
  { id: "file", label: "File for Download", icon: FileDownIcon },
  { id: "reminders", label: "Reminder Settings", icon: BellIcon },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function createMockCertificateFile(meta: CertificateFile): File {
  const content = `Certificate: ${meta.name}\n(Placeholder file for demo purposes.)`;
  return new File([content], meta.name, { type: "application/pdf" });
}

type CertificateDialogTabsProps = {
  active: DialogTab;
  onChange: (tab: DialogTab) => void;
};

function CertificateDialogTabs({ active, onChange }: CertificateDialogTabsProps) {
  return (
    <div className="-mx-6 -mt-2 flex gap-4 overflow-x-auto border-b border-pcr-frame-border px-6 md:-mx-8 md:px-8">
      {dialogTabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={cn(
            "flex items-center gap-2 whitespace-nowrap pb-3 pt-1 font-mono text-xs font-medium uppercase tracking-wide transition-all",
            active === id
              ? "border-b-2 border-primary text-primary"
              : "text-pcr-on-surface-variant hover:text-primary",
          )}
        >
          <Icon className="size-4" />
          {label}
        </button>
      ))}
    </div>
  );
}

type EditCertificateFormProps = {
  certificate: Certificate;
  onSave: (certificate: Certificate) => void;
};

function EditCertificateForm({
  certificate,
  onSave,
}: EditCertificateFormProps) {
  const [activeTab, setActiveTab] = useState<DialogTab>("info");
  const [title, setTitle] = useState(certificate.title);
  const [certificationId, setCertificationId] = useState(certificate.certificationId);
  const [issuingBody, setIssuingBody] = useState(certificate.issuingBody ?? "");
  const [certificationLevel, setCertificationLevel] = useState(
    certificate.certificationLevel ?? "",
  );
  const [issueDate, setIssueDate] = useState(
    certificate.issueDate ? dateFromIso(certificate.issueDate) : undefined,
  );
  const [expirationDate, setExpirationDate] = useState(
    dateFromIso(certificate.expirationDate),
  );
  const [status, setStatus] = useState<CertificateStatus>(certificate.status);
  const [attachedFile, setAttachedFile] = useState<CertificateFile | undefined>(
    certificate.attachedFile,
  );
  const [localFile, setLocalFile] = useState<File | null>(() =>
    certificate.attachedFile
      ? createMockCertificateFile(certificate.attachedFile)
      : null,
  );
  const [fileError, setFileError] = useState<string | null>(null);
  const reminders = certificate.reminderSettings ?? defaultReminderSettings();
  const [emailEnabled, setEmailEnabled] = useState(reminders.emailEnabled);
  const [smsEnabled, setSmsEnabled] = useState(reminders.smsEnabled);
  const [daysBefore, setDaysBefore] = useState(String(reminders.daysBefore));

  const handleFileChange = (file: File | null) => {
    setLocalFile(file);
    if (file) {
      setAttachedFile({ name: file.name, sizeBytes: file.size });
    }
  };

  const handleDownload = () => {
    if (!localFile) return;
    const url = URL.createObjectURL(localFile);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = localFile.name;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!expirationDate || !title.trim() || !certificationId.trim()) return;
    const parsedDays = Number(daysBefore);
    if (!Number.isFinite(parsedDays) || parsedDays < 1 || parsedDays > 365) return;

    onSave({
      ...certificate,
      title: title.trim(),
      certificationId: certificationId.trim(),
      issuingBody: issuingBody.trim() || undefined,
      certificationLevel: certificationLevel.trim() || undefined,
      issueDate: issueDate ? isoFromDate(issueDate) : undefined,
      expirationDate: isoFromDate(expirationDate),
      status,
      attachedFile,
      reminderSettings: {
        emailEnabled,
        smsEnabled,
        daysBefore: parsedDays,
      },
    });
  };

  return (
    <form id="edit-certificate-form" onSubmit={handleSubmit} className="space-y-6">
      <CertificateDialogTabs active={activeTab} onChange={setActiveTab} />

      {activeTab === "info" ? (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <StatusBadge status={status} />
            <span className="font-mono text-sm text-muted-foreground">
              ID: {certificationId}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <PcrFormLabel htmlFor="edit-title">Certificate Title</PcrFormLabel>
              <PcrInput
                id="edit-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <PcrFormLabel htmlFor="edit-cert-id">Certification ID</PcrFormLabel>
              <PcrInput
                id="edit-cert-id"
                className="font-mono"
                value={certificationId}
                onChange={(event) => setCertificationId(event.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <PcrFormLabel htmlFor="edit-issuing-body">Issuing Body</PcrFormLabel>
              <PcrInput
                id="edit-issuing-body"
                value={issuingBody}
                onChange={(event) => setIssuingBody(event.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <PcrFormLabel htmlFor="edit-cert-level">Certification Level</PcrFormLabel>
              <PcrInput
                id="edit-cert-level"
                value={certificationLevel}
                onChange={(event) => setCertificationLevel(event.target.value)}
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
            <div>
              <PcrFormLabel>Status</PcrFormLabel>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as CertificateStatus)}
              >
                <SelectTrigger className="h-10 w-full rounded border-pcr-frame-border bg-white text-sm shadow-none data-[size=default]:h-10">
                  <SelectValue>
                    {STATUS_LABELS[status]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {STATUS_LABELS[option]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      ) : null}

      {activeTab === "file" ? (
        <div className="space-y-6">
          {attachedFile ? (
            <div>
              <PcrFormLabel>Attached Document</PcrFormLabel>
              <div className="flex items-center justify-between gap-4 rounded-lg border border-pcr-frame-border bg-muted/50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded border border-pcr-frame-border bg-white">
                    <FileIcon className="size-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {attachedFile.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(attachedFile.sizeBytes)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={handleDownload}
                  disabled={!localFile}
                  aria-label="Download file"
                >
                  <DownloadIcon className="size-5" />
                </button>
              </div>
              {!localFile ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  No file on device; upload a replacement to enable download.
                </p>
              ) : null}
            </div>
          ) : null}
          <div>
            <PcrFormLabel>Replace File</PcrFormLabel>
            <CertificateDropzone
              file={localFile}
              onFileChange={handleFileChange}
              error={fileError}
              onError={setFileError}
            />
          </div>
        </div>
      ) : null}

      {activeTab === "reminders" ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-lg border border-pcr-frame-border p-4">
            <div>
              <p className="text-sm font-medium text-foreground">Email</p>
              <p className="text-xs text-muted-foreground">
                Send reminder emails before expiration
              </p>
            </div>
            <Switch
              checked={emailEnabled}
              onCheckedChange={setEmailEnabled}
              aria-label="Enable email reminders"
            />
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg border border-pcr-frame-border p-4">
            <div>
              <p className="text-sm font-medium text-foreground">SMS</p>
              <p className="text-xs text-muted-foreground">
                Send reminder text messages before expiration
              </p>
            </div>
            <Switch
              checked={smsEnabled}
              onCheckedChange={setSmsEnabled}
              aria-label="Enable SMS reminders"
            />
          </div>
          <div>
            <PcrFormLabel htmlFor="edit-days-before">
              Days Before Expiration
            </PcrFormLabel>
            <PcrInput
              id="edit-days-before"
              type="number"
              min={1}
              max={365}
              className="max-w-[120px]"
              value={daysBefore}
              onChange={(event) => setDaysBefore(event.target.value)}
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Reminders will be sent this many days before the expiration date.
            </p>
          </div>
        </div>
      ) : null}
    </form>
  );
}

export function CertificateEditDialog({
  certificate,
  open,
  onOpenChange,
  onSave,
}: CertificateEditDialogProps) {
  return (
    <PcrDialogShell
      open={open && certificate !== null}
      onOpenChange={onOpenChange}
      title={certificate?.title ?? "Edit Certification"}
      footer={
        <>
          <PcrGhostButton type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </PcrGhostButton>
          <PcrPrimaryButton type="submit" form="edit-certificate-form">
            Save Changes
          </PcrPrimaryButton>
        </>
      }
    >
      {certificate ? (
        <EditCertificateForm
          key={certificate.id}
          certificate={certificate}
          onSave={(updated) => {
            onSave(updated);
            onOpenChange(false);
          }}
        />
      ) : null}
    </PcrDialogShell>
  );
}
