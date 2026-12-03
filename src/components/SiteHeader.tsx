import Image from "next/image";
import { profile } from "@/data/profile";

const nav = [
  { href: "#experience", label: "experience" },
  { href: "#work", label: "work" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-sm"
      >
        skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="group flex min-w-0 items-center gap-2.5 font-mono text-sm">
          <Image
            src={profile.avatar}
            alt=""
            width={24}
            height={24}
            className="pixelated rounded-[3px] ring-1 ring-line-strong"
            unoptimized
            priority
          />
          <span className="truncate text-muted">
            <span className="text-signal">bash</span>
            <span className="text-faint">@</span>
            <span className="text-fg group-hover:text-signal">lagos</span>
            <span className="text-faint">:~$</span>
          </span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-1 font-mono text-[13px]">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden rounded px-2 py-1 text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:inline-block"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            className="ml-1 rounded border border-line-strong px-2.5 py-1 text-fg transition-colors hover:border-signal hover:text-signal"
            target="_blank"
            rel="noopener"
          >
            cv
          </a>
        </nav>
      </div>
    </header>
  );
}
