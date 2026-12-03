import type { Profile } from "./types";

export const profile: Profile = {
  name: "Samuel Busayo Bonu",
  shortName: "Samuel Bonu",
  aliases: ["Samuel", "Busayo", "Bash"],
  handle: "h3th-IV",
  role: "Backend, security & systems engineer",
  location: "Lagos, Nigeria",
  email: "samuelbonux10@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://port-folio-beryl.vercel.app",
  // Swap for a Google Drive link if you'd rather not serve the PDF from here.
  cvUrl: "/Samuel_Bonu_CV.pdf",
  avatar: "/avatar.png",
  status: "open to interesting problems",
  github: "https://github.com/h3th-IV",
  linkedin: "https://www.linkedin.com/in/samuel-bonu-371726202",
  headline: "I build backends that stay up, lock them down, and occasionally solder things that don't.",
  intro: [
    "Backend engineer out of Lagos. Mostly Go, some Node.js/TypeScript and Python. I work on the parts of a system nobody sees until they break: APIs under load, data pipelines, auth, and the infrastructure underneath.",
    "I think about systems from first principles, assume the network is hostile, and prefer boring technology that works over clever technology that pages me at 3am. Off the clock it's Linux, hardware, and whatever is currently disassembled on my desk.",
  ],
  pillars: [
    {
      id: "backend",
      title: "Backend & distributed systems",
      blurb:
        "High-throughput APIs, concurrency, microservices and data pipelines. Making things fast is fun; keeping them fast under real traffic is the job.",
      tags: ["Go", "Node.js/TS", "Python", "gRPC", "PostgreSQL/PostGIS", "Kafka"],
    },
    {
      id: "security",
      title: "Security & cloud",
      blurb:
        "DevSecOps, RBAC, OAuth2/JWT, API security and vulnerability analysis, on AWS, GCP and Azure. Security as an engineering constraint, not a slide.",
      tags: ["DevSecOps", "OAuth2/JWT", "Kubernetes", "Terraform", "AWS/GCP/Azure"],
    },
    {
      id: "systems",
      title: "Linux, embedded & hardware",
      blurb:
        "Linux administration, low-level tinkering, and embedded/automation lab work. Understanding the layer below is the cheapest debugging tool there is.",
      tags: ["Linux", "Bash", "Embedded", "Automation", "Homelab"],
    },
  ],
};
