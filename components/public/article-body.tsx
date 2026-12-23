import { attributesToProps, domToReact, Element, htmlToDOM, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { MathBlock } from "@/components/editor/math-block";
import { RichDiagram } from "@/components/editor/rich-diagram";
import { proseClass } from "@/components/editor/prose";
import { sanitizeArticle } from "@/lib/sanitize";
import { ArticleToc } from "@/components/public/article-toc";

function textContent(node: DOMNode): string {
  if (node.type === "text") return node.data;
  if (node instanceof Element) return node.children.map((child) => textContent(child as DOMNode)).join("");
  return "";
}

export function ArticleBody({ html }: { html: string }) {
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
        const id = `article-section-${++headingIndex}`;
        node.attribs.id = id;
        if (node.name === "h1" || node.name === "h2") {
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
  const content = domToReact(htmlToDOM(sanitizeArticle(html)), options);

  return (
    <div className={headings.length ? "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_clamp(15rem,20vw,22rem)] lg:gap-8 xl:gap-10" : ""}>
      <ArticleToc headings={headings} />
      <div id="article-content" className={proseClass + " min-w-0 lg:col-start-1 lg:row-start-1 [&_h1]:scroll-mt-28 [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28 [&_h4]:scroll-mt-28 [&_h5]:scroll-mt-28 [&_h6]:scroll-mt-28 [&>:first-child]:mt-0"}>
        {content}
      </div>
    </div>
  );
}
