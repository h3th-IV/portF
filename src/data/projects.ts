import type { Project, ProjectKind } from "./types";
import { githubProjectsFromApi } from "./github-projects.generated";

/**
 * Projects, case studies, lab notes and writeups.
 *
 * - "case-study": production work. Client details stay high-level.
 * - "project":    personal or open-source projects with repos.
 * - "lab":        Linux / hardware / security bench work.
 * - "writeup":    articles and notes.
 *
 * Entries with status "notes-pending" are slots waiting for real content.
 * Replace the summary and add `links` (repo, writeup, demo) as you publish.
 */
const portfolioProjects: Project[] = [
  {
    slug: "fleet-telemetry",
    title: "Fleet telemetry & tracking APIs",
    kind: "case-study",
    status: "private",
    origin: "Tenit Federal Services",
    summary:
      "Real-time vehicle tracking for a trucking fleet. Most of the win came from geospatial query work and PostgreSQL indexing, not from adding more servers.",
    stack: ["Go", "Node.js", "PostgreSQL", "OAuth2", "RBAC"],
  },
  {
    slug: "payroll-engine",
    title: "Concurrent payroll engine",
    kind: "case-study",
    status: "shipped",
    origin: "Numero",
    summary:
      "Payroll, BIK tax and salary-advance calculations processed in batches with goroutines and channels, wired into leave management.",
    stack: ["Go", "Goroutines", "Channels", "PostgreSQL"],
    links: [
      { label: "live product", href: "https://kua-hr-go-website.vercel.app/ng" },
      { label: "case study", href: "/work/payroll-engine" },
    ],
    preview: "/previews/numero-hr.png",
    previewAlt: "Screenshot of the Numero HR web application",
  },
  {
    slug: "geospatial-platform",
    title: "Geospatial analysis platform",
    kind: "case-study",
    status: "shipped",
    origin: "SwiftWings",
    summary:
      "PostGIS + Mapbox platform for travel data. Halved processing time by pushing spatial work into the database where it belongs.",
    stack: ["Go", "PostGIS", "Mapbox", "Microservices"],
    links: [{ label: "SwiftWings", href: "https://swiftwingsjet.com/" }],
    preview: "/previews/swiftwings.png",
    previewAlt: "Screenshot of the SwiftWings private jet charter site",
  },
  {
    slug: "booking-http3",
    title: "Booking APIs: HTTP/3 + gRPC migration",
    kind: "case-study",
    status: "shipped",
    origin: "SwiftWings",
    summary:
      "Flights, rides and hotel booking services moved from HTTP/2 to HTTP/3, with gRPC between services and proper load balancing. 40% faster responses.",
    stack: ["Go", "gRPC", "HTTP/3", "Kafka", "Kubernetes"],
    links: [{ label: "SwiftWings", href: "https://swiftwingsjet.com/" }],
    preview: "/previews/swiftwings.png",
    previewAlt: "Screenshot of the SwiftWings private jet charter site",
  },
  {
    slug: "loan-matching",
    title: "Loan matching & payment gateways",
    kind: "case-study",
    status: "shipped",
    origin: "Phliptech Labs",
    summary:
      "Real-time matching of customers to loan products from credit reports, plus six payment gateways including USSD for people without smartphones.",
    stack: ["Node.js", "Go", "Flutterwave", "Stripe", "USSD"],
  },
  {
    slug: "kafka-pipelines",
    title: "Real-time Kafka pipelines",
    kind: "case-study",
    status: "shipped",
    origin: "Skooleo",
    summary:
      "Streaming pipelines with Prometheus and Grafana watching cluster health, so problems show up on a dashboard before they show up in support.",
    stack: ["Kafka", "Go", "Prometheus", "Grafana"],
  },
  {
    slug: "anville",
    title: "Anville",
    kind: "project",
    status: "ongoing",
    origin: "Personal · Rust",
    summary:
      "Systems project in Rust with a TypeScript web front. Exploring performance-sensitive tooling without reaching for Go by default.",
    stack: ["Rust", "TypeScript"],
    links: [
      { label: "repo", href: "https://github.com/h3th-IV/anville" },
      { label: "web", href: "https://github.com/h3th-IV/anville-web" },
    ],
  },
  {
    slug: "stm",
    title: "STM — secure task manager",
    kind: "project",
    status: "shipped",
    origin: "Personal",
    summary: "Task manager API with security-first defaults: auth, scoped access, and boring persistence.",
    stack: ["Go", "REST", "PostgreSQL"],
    links: [{ label: "repo", href: "https://github.com/h3th-IV/STM" }],
  },
  {
    slug: "port-skaner",
    title: "port-skaner",
    kind: "project",
    status: "shipped",
    origin: "Personal · security",
    summary: "Fast port scanner in Go — concurrency, timeouts, and readable output for lab and recon work.",
    stack: ["Go", "Networking"],
    links: [{ label: "repo", href: "https://github.com/h3th-IV/port-skaner" }],
  },
  {
    slug: "alumni",
    title: "LASU Alumni network",
    kind: "project",
    status: "shipped",
    origin: "Personal · LASU",
    summary:
      "Alumni platform for Lagos State University: connect graduates and current students for collaboration and mentorship.",
    stack: ["Go", "REST", "PostgreSQL"],
    links: [{ label: "repo", href: "https://github.com/h3th-IV/Alumni" }],
  },
  {
    slug: "mackerel",
    title: "Mackerel (thesis)",
    kind: "project",
    status: "shipped",
    origin: "Final-year project",
    summary:
      "Phishing-awareness system built for a cybersecurity thesis — understanding attack surfaces by building one, safely and ethically.",
    stack: ["Security research", "HTML", "Go"],
    links: [{ label: "repo", href: "https://github.com/h3th-IV/mackerel" }],
  },
  {
    slug: "chat-be",
    title: "chat-be",
    kind: "project",
    status: "ongoing",
    origin: "Personal",
    summary: "Real-time chat backend: rooms, messaging, and the usual websocket scaling headaches.",
    stack: ["Go", "WebSockets"],
    links: [{ label: "repo", href: "https://github.com/h3th-IV/chat-be" }],
  },
  {
    slug: "linux-hardening",
    title: "Linux hardening baseline",
    kind: "lab",
    status: "notes-pending",
    origin: "Lab notes",
    summary:
      "The checklist for a fresh box: SSH, firewall, users, updates, audit logging. Writeup in progress.",
    stack: ["Linux", "Bash", "SSH", "Firewalling"],
  },
  {
    slug: "embedded-bench",
    title: "Embedded & automation bench",
    kind: "lab",
    status: "notes-pending",
    origin: "Hardware lab",
    summary:
      "Microcontroller and automation experiments: sensors, small controllers, and the software that talks to them. Build logs coming.",
    stack: ["Microcontrollers", "Sensors", "Automation"],
  },
  {
    slug: "api-auth-notes",
    title: "Notes: API auth that survives contact with production",
    kind: "writeup",
    status: "notes-pending",
    origin: "Writeup",
    summary:
      "OAuth2, JWT lifetimes, token revocation and RBAC. What actually goes wrong and how to design around it.",
    stack: ["OAuth2", "JWT", "RBAC", "API security"],
  },
];

export const projects: Project[] = [...portfolioProjects, ...githubProjectsFromApi];

export const projectFilters: { id: "all" | ProjectKind; label: string }[] = [
  { id: "all", label: "all" },
  { id: "case-study", label: "case studies" },
  { id: "project", label: "projects" },
  { id: "lab", label: "lab" },
  { id: "writeup", label: "writeups" },
];
