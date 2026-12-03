import type { Education, Experience } from "./types";

/**
 * Most recent first. Keep highlights to 3–4 per role; the full list lives in the CV.
 */
export const experience: Experience[] = [
  {
    id: "tenit",
    role: "Software & Security Engineer",
    company: "Tenit Federal Services",
    context: "Hauling and trucking",
    start: "2025-09",
    end: null,
    summary:
      "Real-time fleet telemetry and tracking APIs, plus the security plumbing around them.",
    highlights: [
      {
        text: "Built telemetry and vehicle-tracking APIs in Go and Node.js; reworked geospatial queries for real-time fleet operations.",
        metric: "−35% server latency",
      },
      {
        text: "Tuned PostgreSQL schemas and indexing for haulage telemetry logs so peak freight traffic stopped being an event.",
        metric: "+40% processing speed",
      },
      {
        text: "Set up DevSecOps pipelines with automated vulnerability scanning and RBAC policies across core logistics infrastructure.",
        metric: "SOC2 readiness",
      },
      {
        text: "Implemented OAuth2 authentication and token management to protect driver metrics and enterprise shipping data.",
      },
    ],
    stack: ["Go", "Node.js", "PostgreSQL", "OAuth2", "RBAC", "CI/CD"],
  },
  {
    id: "research",
    role: "Research & Technical Assistant",
    company: "Cybersecurity & Cloud Computing Research",
    context: "Academic · remote",
    periodLabel: "Ongoing",
    location: "Remote",
    summary:
      "Supporting research initiatives in cybersecurity and cloud computing. Details stay with the research team; the short version is lab setup, technical analysis and reading a lot of papers.",
    highlights: [
      { text: "Technical support on cybersecurity and cloud computing research work." },
      { text: "Environment setup, experimentation and analysis for security and cloud topics." },
    ],
    stack: ["Cloud", "Security research", "Linux"],
  },
  {
    id: "numero",
    role: "Software Engineer",
    company: "Numero",
    context: "Payroll & HR",
    start: "2025-12",
    end: "2026-05",
    summary:
      "Core payroll engine in Go. Money math, at batch scale, where being off by one is a support ticket.",
    highlights: [
      {
        text: "Designed and built the payroll engine: monthly disbursements, Benefit-in-Kind (BIK) taxation and salary advance requests.",
      },
      {
        text: "Used goroutines and channels for batch processing of large employee and payroll datasets.",
        metric: "concurrent batches",
      },
      {
        text: "Integrated leave management so time-off tracking and payroll deductions stay in sync, with secure handling of financial records.",
      },
    ],
    stack: ["Go", "Concurrency", "PostgreSQL", "Data protection"],
    links: [{ label: "Numero HR (demo)", href: "https://kua-hr-go-website.vercel.app/ng" }],
  },
  {
    id: "swiftwings",
    role: "Backend Engineer",
    company: "SwiftWings",
    context: "Travel booking: flights, rides, hotels",
    start: "2024-06",
    end: "2025-10",
    summary:
      "Booking systems across 5+ projects, a protocol migration, and a geospatial platform.",
    highlights: [
      {
        text: "Moved services from HTTP/2 to HTTP/3, added gRPC and load balancing across booking APIs.",
        metric: "−40% response time",
      },
      {
        text: "Led a PostGIS + Mapbox geospatial analysis platform.",
        metric: "−50% processing time",
      },
      {
        text: "Kafka-backed microservices, ELK log aggregation and Kubernetes deployments; Testify/Ginkgo suites cut manual testing by 70%.",
        metric: "95% service stability",
      },
    ],
    stack: ["Go", "Node.js", "TypeScript", "gRPC", "HTTP/3", "PostGIS", "Kafka", "ELK", "Kubernetes"],
    links: [{ label: "SwiftWings", href: "https://swiftwingsjet.com/" }],
  },
  {
    id: "phliptech",
    role: "Software Engineer",
    company: "Phliptech Labs",
    context: "Fintech",
    start: "2023-06",
    end: "2024-05",
    summary: "Loan matching, HR tooling and the unglamorous art of integrating six payment gateways.",
    highlights: [
      {
        text: "Built a real-time matching algorithm that pairs customers with loan products based on credit reports (Node.js).",
      },
      {
        text: "Shipped an HR system in Go for startup financial services providers.",
        metric: "+40% satisfaction",
      },
      {
        text: "Co-implemented Flutterwave, Stripe, Quickteller, USSD, Apple Pay and Google Pay integrations.",
        metric: "6 gateways",
      },
    ],
    stack: ["Node.js", "Go", "REST", "Payments"],
  },
  {
    id: "skooleo",
    role: "Software Engineer",
    company: "Skooleo",
    context: "Edtech & e-commerce platforms",
    start: "2023-02",
    end: "2023-12",
    summary: "Backends for web and mobile apps, real-time pipelines, and a lot of concurrent users.",
    highlights: [
      {
        text: "Wrote ~70% of the backend APIs across 5 web/mobile apps in Go (Gin, Gorilla) and Python (Django, Flask, FastAPI).",
      },
      {
        text: "Built real-time Kafka pipelines, monitored with Prometheus and Grafana.",
      },
      {
        text: "PostgreSQL, Cassandra and MongoDB tuning for portals and platforms handling high concurrency.",
        metric: "+30% query efficiency",
      },
    ],
    stack: ["Go", "Python", "Kafka", "Prometheus", "Grafana", "PostgreSQL", "Cassandra", "MongoDB"],
  },
];

export const education: Education[] = [
  {
    degree: "B.Sc. Computer Science",
    school: "Lagos State University",
    location: "Lagos, Nigeria",
    start: "2021-08",
    end: "2024-09",
    note: "GPA 4.12 / 5.00",
  },
];
