"use client";
import { useEffect, useId, useState } from "react";
export function RichDiagram({ source }: { source: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const render = async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "neutral",
          maxTextSize: 15000,
          flowchart: { htmlLabels: false },
        });
        const { svg } = await mermaid.render("diagram" + id, source);
        if (active) {
          setImage(
            "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
          );
          setError("");
        }
      } catch {
        if (active) {
          setImage("");
          setError("Diagram could not be rendered. Check the Mermaid syntax.");
        }
      }
    };
    const timeout = setTimeout(render, 250);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [source, id]);
  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-stone-200 bg-white p-4">
      {image ? (
        <img
          src={image}
          alt="Diagram described by the Mermaid source"
          className="mx-auto max-w-full"
        />
      ) : (
        <pre className="whitespace-pre-wrap text-sm text-muted">{source}</pre>
      )}
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <details className="mt-3 text-xs text-muted">
        <summary className="cursor-pointer">Diagram source</summary>
        <pre className="mt-2 whitespace-pre-wrap">{source}</pre>
      </details>
    </div>
  );
}
