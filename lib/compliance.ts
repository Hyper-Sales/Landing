/**
 * The compliance badges on /trust, in the order they are shown.
 *
 * `live` is a public claim that the standard is in place at Hyper: set it
 * only when the owner confirms it. Everything else shows "Coming soon"
 * (owner's call, 2026-11-12: only GDPR is live).
 *
 * The names are proper nouns, the same in every language. The badges are
 * drawn in code in components/trust/ComplianceBadges.tsx; they are Hyper's
 * own drawings, never the standards bodies' official seals.
 */

export type ComplianceStatus = "live" | "soon";

export type ComplianceId =
  | "gdpr"
  | "soc1"
  | "soc2"
  | "iso27001"
  | "cyberEssentials"
  | "hipaa"
  | "csaStar"
  | "dpf"
  | "ccpa"
  | "nist80053"
  | "euAiAct"
  | "nistAiRmf";

export type ComplianceItem = {
  id: ComplianceId;
  name: string;
  status: ComplianceStatus;
};

export const COMPLIANCE: ComplianceItem[] = [
  { id: "gdpr", name: "GDPR", status: "live" },
  { id: "soc1", name: "SOC 1", status: "soon" },
  { id: "soc2", name: "SOC 2", status: "soon" },
  { id: "iso27001", name: "ISO 27001", status: "soon" },
  { id: "cyberEssentials", name: "Cyber Essentials", status: "soon" },
  { id: "hipaa", name: "HIPAA", status: "soon" },
  { id: "csaStar", name: "CSA STAR Level 1", status: "soon" },
  { id: "dpf", name: "DPF", status: "soon" },
  { id: "ccpa", name: "CCPA", status: "soon" },
  { id: "nist80053", name: "NIST SP 800-53", status: "soon" },
  { id: "euAiAct", name: "EU AI Act", status: "soon" },
  { id: "nistAiRmf", name: "NIST AI RMF", status: "soon" },
];
