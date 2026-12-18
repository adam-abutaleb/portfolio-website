"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

const RESET_AFTER_MS = 2000;

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let next: CopyStatus;
    try {
      await navigator.clipboard.writeText(email);
      next = "copied";
    } catch {
      next = "failed";
    }
    setStatus(next);
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
      timeoutRef.current = null;
    }, RESET_AFTER_MS);
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className="border-water-deep/30 text-text hover:border-accent focus-visible:outline-accent rounded-md border px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Copy email
      </button>
      <span aria-live="polite" className="text-muted text-sm">
        {status === "copied" ? "Copied" : null}
        {status === "failed" ? "Copy failed" : null}
      </span>
    </span>
  );
}
