import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    id: "lang",
    title: "Languages & Frameworks",
    note: "Go is home. The rest are where I visit often.",
    groups: [
      { label: "languages", items: ["Go", "TypeScript / Node.js", "Python", "Kotlin", "Bash"] },
      { label: "go", items: ["Gin", "Gorilla Mux", "Beego", "gRPC"] },
      { label: "node", items: ["Express", "NestJS"] },
      { label: "python", items: ["FastAPI", "Django", "Flask"] },
      { label: "testing", items: ["Testify", "Ginkgo", "TDD / BDD"] },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    note: "Infrastructure as code, observability before it's needed.",
    groups: [
      { label: "cloud", items: ["AWS", "GCP", "Azure"] },
      { label: "containers", items: ["Docker", "Kubernetes"] },
      { label: "iac", items: ["Terraform", "Ansible"] },
      { label: "ci/cd", items: ["GitHub Actions", "Jenkins", "CircleCI"] },
      { label: "observability", items: ["Prometheus", "Grafana", "ELK"] },
      { label: "os", items: ["Linux administration"] },
    ],
  },
  {
    id: "secdata",
    title: "Security & Data",
    note: "Least privilege, indexed queries.",
    groups: [
      { label: "security", items: ["DevSecOps", "RBAC", "OAuth2 / JWT", "API security", "Vulnerability analysis", "SSL/TLS"] },
      { label: "databases", items: ["PostgreSQL", "PostGIS", "MySQL", "MongoDB", "Cassandra"] },
      { label: "streaming", items: ["Apache Kafka"] },
      { label: "protocols", items: ["REST", "gRPC", "GraphQL", "WebSockets", "HTTP/3"] },
    ],
  },
];
