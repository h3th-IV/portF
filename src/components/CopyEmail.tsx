"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type State = "idle" | "copied" | "failed";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback for older browsers / non-secure contexts.
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (!ok) throw new Error("copy failed");
      }
      setState("copied");
    } catch {
      setState("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <div className="flex w-full max-w-xl items-stretch overflow-hidden rounded-lg border border-line-strong bg-surface font-mono text-sm">
      <span className="flex items-center border-r border-line px-3 text-signal" aria-hidden="true">
        $
      </span>
      <a
        href={`mailto:${email}`}
        className="min-w-0 flex-1 truncate px-3 py-3 text-fg hover:text-signal"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex shrink-0 items-center gap-1.5 border-l border-line px-3 text-muted transition-colors hover:bg-surface-2 hover:text-fg"
        aria-label={`Copy email address ${email}`}
      >
        {state === "copied" ? (
          <>
            <Check className="h-4 w-4 text-signal" aria-hidden="true" />
            <span className="text-signal">copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{state === "failed" ? "retry" : "copy"}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email copied to clipboard" : state === "failed" ? "Copy failed" : ""}
      </span>
    </div>
  );
}
