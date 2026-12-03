import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

const title = `${profile.name} · Backend, Security & Systems Engineer`;
const description =
  "Backend engineer in Lagos building high-throughput APIs, distributed systems and secure cloud infrastructure in Go, Node.js/TypeScript and Python. Linux, security and hardware on the side.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s · ${profile.shortName}`,
  },
  description,
  applicationName: `${profile.shortName} portfolio`,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  keywords: [
    "Samuel Bonu",
    "Samuel Busayo Bonu",
    "h3th-iv",
    "backend engineer",
    "Go developer",
    "Golang",
    "Node.js",
    "TypeScript",
    "distributed systems",
    "DevSecOps",
    "cybersecurity",
    "cloud engineer",
    "Kubernetes",
    "Lagos",
    "Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.shortName,
    title,
    description,
    locale: "en_US",
    firstName: "Samuel",
    lastName: "Bonu",
    username: profile.handle,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.aliases,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.avatar}`,
  email: `mailto:${profile.email}`,
  jobTitle: "Software & Security Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Lagos State University" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Go", "Node.js", "TypeScript", "Python", "Distributed systems", "Cybersecurity", "Cloud computing", "Linux"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh" suppressHydrationWarning>
        <script
          type="application/ld+json"
          // Static, author-controlled data; safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
