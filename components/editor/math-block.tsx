import katex from "katex";

export function MathBlock({ source }: { source: string }) {
  const html = katex.renderToString(source, {
    displayMode: true,
    throwOnError: false,
    trust: false,
    strict: "warn",
    maxExpand: 1000,
  });
  return (
    <div
      className="my-3 overflow-x-auto rounded-xl border border-stone-200 bg-white p-4 text-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
