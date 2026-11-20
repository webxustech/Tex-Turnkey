import { SITE_SETTINGS } from "@/data/siteSettings";

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  service_interest: string;
  message: string;
}

export interface CareerApplicationSubmission {
  career_id: number;
  role_title: string;
  full_name: string;
  email: string;
  phone?: string;
  cover_letter?: string;
  resume_filename: string;
}

export interface StaticSubmissionResult {
  success: boolean;
  ticketId: string;
  mailtoUrl: string;
}

function persistLocalRecord(key: string, record: unknown) {
  try {
    const existingRaw = window.localStorage.getItem(key);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const next = Array.isArray(existing) ? [record, ...existing].slice(0, 50) : [record];
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function buildMailtoUrl(subject: string, bodyLines: string[]): string {
  const to = SITE_SETTINGS.contact_email || "info@texturnkey.com";
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });
  return `mailto:${to}?${params.toString()}`;
}

export async function submitStaticContactInquiry(
  payload: ContactSubmission,
  prefix: "RES" | "TT-SRV" = "RES"
): Promise<StaticSubmissionResult> {
  const ticketId = `${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;
  const timestamp = new Date().toISOString();

  persistLocalRecord("tti_contact_inquiries", {
    ticketId,
    timestamp,
    ...payload,
  });

  const mailtoUrl = buildMailtoUrl(
    `[${ticketId}] ${payload.service_interest} — ${payload.name}`,
    [
      `Reference: ${ticketId}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.phone ? `Phone / Company: ${payload.phone}` : "",
      `Primary Interest: ${payload.service_interest}`,
      "",
      "Project Scope:",
      payload.message,
    ].filter(Boolean)
  );

  // Brief natural UX pause so the button loading state feels responsive
  await new Promise((resolve) => setTimeout(resolve, 350));

  return { success: true, ticketId, mailtoUrl };
}

export async function submitStaticCareerApplication(
  payload: CareerApplicationSubmission
): Promise<StaticSubmissionResult> {
  const ticketId = `TT-APP-${Math.floor(10000 + Math.random() * 90000)}`;
  const timestamp = new Date().toISOString();

  persistLocalRecord("tti_career_applications", {
    ticketId,
    timestamp,
    ...payload,
  });

  const mailtoUrl = buildMailtoUrl(
    `[${ticketId}] Career Application: ${payload.role_title} — ${payload.full_name}`,
    [
      `Reference: ${ticketId}`,
      `Position: ${payload.role_title}`,
      `Applicant: ${payload.full_name}`,
      `Email: ${payload.email}`,
      payload.phone ? `Phone: ${payload.phone}` : "",
      `Attached Resume: ${payload.resume_filename}`,
      "",
      payload.cover_letter ? `Cover Letter:\n${payload.cover_letter}` : "",
    ].filter(Boolean)
  );

  await new Promise((resolve) => setTimeout(resolve, 350));

  return { success: true, ticketId, mailtoUrl };
}
