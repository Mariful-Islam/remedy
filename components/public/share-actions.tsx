"use client";

import { useEffect, useState } from "react";

export function ShareActions({ url, title, labels }: {
  url: string;
  title: string;
  labels: { share: string; copy: string; copied: string; failed: string };
}) {
  const [canShare, setCanShare] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setStatus("failed");
      }
    }
  }

  const buttonClass = "underline underline-offset-4 hover:text-forest";

  return (
    <>
      {canShare && <button type="button" className={buttonClass} onClick={share}>{labels.share}</button>}
      <button type="button" className={buttonClass} onClick={copyLink}>{labels.copy}</button>
      <span role="status" className={status === "idle" ? "sr-only" : ""}>
        {status === "copied" ? labels.copied : status === "failed" ? labels.failed : null}
      </span>
      {status === "failed" && <input className="max-w-full rounded-lg border border-stone-300 bg-white px-2 py-1" readOnly value={url} aria-label={labels.copy} onFocus={(event) => event.currentTarget.select()} />}
    </>
  );
}
