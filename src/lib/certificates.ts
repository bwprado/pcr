export type CertificateStatus = "active" | "renewal_due" | "expired";

export type CertificateCategory = "core" | "licenses" | "ceus";

export type ReminderSettings = {
  emailEnabled: boolean;
  smsEnabled: boolean;
  daysBefore: number;
};

export type CertificateFile = {
  name: string;
  sizeBytes: number;
};

export type Certificate = {
  id: string;
  title: string;
  certificationId: string;
  expirationDate: string;
  status: CertificateStatus;
  category: CertificateCategory;
  issuingBody?: string;
  certificationLevel?: string;
  issueDate?: string;
  attachedFile?: CertificateFile;
  reminderSettings?: ReminderSettings;
};

export function defaultReminderSettings(): ReminderSettings {
  return {
    emailEnabled: true,
    smsEnabled: false,
    daysBefore: 30,
  };
}

export const CATEGORY_LABELS: Record<CertificateCategory, string> = {
  core: "Core Certifications",
  licenses: "Operational Licenses",
  ceus: "Continuing Education units (CEUs)",
};

export const STATUS_LABELS: Record<CertificateStatus, string> = {
  active: "Active",
  renewal_due: "Renewal Due",
  expired: "Expired",
};

export function deriveStatus(expirationDate: string): CertificateStatus {
  const expiration = new Date(expirationDate);
  const now = new Date();
  if (expiration < now) return "expired";
  const sixtyDaysMs = 60 * 24 * 60 * 60 * 1000;
  if (expiration.getTime() - now.getTime() <= sixtyDaysMs) return "renewal_due";
  return "active";
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toUpperCase();
}

export function formatInputDate(isoDate: string): string {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function parseInputDate(value: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return null;
  }
  return date.toISOString();
}
