import type { LinkItem } from "./types";

export type CaseStudyDetail = {
  slug: string;
  /** Short lede under the title on the detail page. */
  lede: string;
  preview: string;
  previewAlt: string;
  context: string;
  problem: string;
  approach: string[];
  ownership: string[];
  outcomes: { label: string; detail: string }[];
  constraints: string[];
  links: LinkItem[];
};

/**
 * Long-form case studies. Add a slug here to enable /work/[slug].
 * Copy payroll-engine as a template for the next write-up.
 */
export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "payroll-engine": {
    slug: "payroll-engine",
    lede: "Batch payroll in Go — money math, concurrency, and HR rules that have to agree every month.",
    preview: "/previews/numero-hr.png",
    previewAlt: "Screenshot of the Numero HR web application",
    context:
      "Numero builds payroll and HR tooling for organisations that cannot afford a wrong payslip. The public HR front-end gives a visual anchor for the engine work underneath.",
    problem:
      "Monthly payroll runs touch thousands of rows: base pay, Benefit-in-Kind tax, salary advances, and leave deductions must stay consistent. A single hot loop would not scale; neither would running everything serially before a cut-off window.",
    approach: [
      "Modelled payroll as independent batch units (employee groups / pay periods) with clear input contracts from HR and leave systems.",
      "Used goroutines and channels to process batches concurrently while limiting contention on shared DB resources.",
      "Kept tax and advance rules explicit and testable so finance can audit without reading implementation details.",
      "Synced leave balances with payroll deductions so time-off and net pay never drift apart silently.",
    ],
    ownership: [
      "Designed and implemented the core payroll calculation pipeline in Go.",
      "Integrated leave management hooks for deduction and accrual alignment.",
      "Defined batch boundaries, error handling, and safe retry semantics for failed chunks.",
    ],
    outcomes: [
      {
        label: "Concurrent batches",
        detail: "Large employee sets processed in parallel without blocking the whole run on one slow slice.",
      },
      {
        label: "Auditable rules",
        detail: "BIK, advances, and leave deductions expressed as discrete steps finance can reason about.",
      },
      {
        label: "Production HR surface",
        detail: "Visitors can explore the product UI while backend details stay high-level here.",
      },
    ],
    constraints: [
      "Employer data and calculation specifics are confidential — this page stays architectural, not a code dump.",
      "Financial records require strict access control; auth and data handling are part of the design, not an afterthought.",
    ],
    links: [{ label: "Numero HR (demo)", href: "https://kua-hr-go-website.vercel.app/ng" }],
  },
};

export const caseStudySlugs = Object.keys(caseStudyDetails);