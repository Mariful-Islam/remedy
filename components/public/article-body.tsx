import type { ReactNode } from "react";
import { attributesToProps, domToReact, Element, htmlToDOM, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { MathBlock } from "@/components/editor/math-block";
import { RichDiagram } from "@/components/editor/rich-diagram";
import { proseClass } from "@/components/editor/prose";
import { sanitizeArticle } from "@/lib/sanitize";
import { ArticleToc } from "@/components/public/article-toc";

function textContent(node: DOMNode): string {
  if (node.type === "text") return node.data;
  if (node instanceof Element) {
    const separator = /^(?:p|div|h[1-6]|li|td|th|br)$/.test(node.name) ? " " : "";
    return separator + node.children.map((child) => textContent(child as DOMNode)).join("") + separator;
  }
  return "";
}

export function ArticleBody({ html, plainText, excerpt, shortBodyGuide }: {
  html: string;
  plainText?: string;
  excerpt: string;
  shortBodyGuide: ReactNode;
}) {
  const needsGuide = (text: string) => (text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’-]*/gu)?.length ?? 0) < 250;
  if (plainText) {
    return (
      <>
        <div lang="bn" className="space-y-5 whitespace-pre-line text-lg leading-relaxed">
          {plainText.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        {needsGuide(excerpt + " " + plainText) && shortBodyGuide}
      </>
    );
  }

  const parentLevels: number[] = [];
  const nodes = htmlToDOM(sanitizeArticle(html));
  const articleText = nodes.map((node) => textContent(node)).join(" ");
  let headingIndex = 0;
  const headings: { id: string; label: string }[] = [];
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return;
      if (node.name === "img") {
        node.attribs.loading = "lazy";
        node.attribs.decoding = "async";
      }
      if (node.name === "table") {
        return (
          <div className="overflow-x-auto">
            <table {...attributesToProps(node.attribs, node.name)}>
              {domToReact(node.children as DOMNode[], options)}
            </table>
          </div>
        );
      }
      if (/^h[1-6]$/.test(node.name)) {
        // The article title is the H1. Preserve nesting without skipping levels.
        const level = Math.max(2, Number(node.name[1]));
        while (parentLevels.length && parentLevels[parentLevels.length - 1] >= level) {
          parentLevels.pop();
        }
        node.name = "h" + (2 + parentLevels.length);
        parentLevels.push(level);
        const id = `article-section-${++headingIndex}`;
        node.attribs.id = id;
        if (node.name === "h2") {
          const label = textContent(node).trim();
          if (label) headings.push({ id, label });
        }
      }
      if (node.name === "div" && node.attribs["data-rich-block"] === "true") {
        const kind = node.attribs["data-kind"];
        const source = (node.attribs["data-source"] || "").slice(0, 15000);
        if (kind === "math") return <MathBlock source={source} />;
        if (kind === "diagram") return <RichDiagram source={source} />;
      }
    },
  };
  const content = domToReact(nodes, options);

  return (
    <>
      <div className={headings.length ? "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_clamp(15rem,20vw,22rem)] lg:gap-8 xl:gap-10" : ""}>
        <ArticleToc headings={headings} />
        <div id="article-content" className={proseClass + " min-w-0 lg:col-start-1 lg:row-start-1 [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28 [&_h4]:scroll-mt-28 [&_h5]:scroll-mt-28 [&_h6]:scroll-mt-28 [&>:first-child]:mt-0"}>
          {content}
        </div>
      </div>
      {needsGuide(excerpt + " " + articleText) && shortBodyGuide}
    </>
  );
}
