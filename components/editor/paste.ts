import { Extension } from "@tiptap/core";

// Normalize common rich clipboard HTML into Tiptap's supported schema.
export function normalizePastedHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc
    .querySelectorAll("script,style,meta,link,iframe,object,embed,xml")
    .forEach((n) => n.remove());
  doc.querySelectorAll("font").forEach((font) => {
    const span = doc.createElement("span");
    const color = font.getAttribute("color"),
      face = font.getAttribute("face"),
      size = font.getAttribute("size");
    if (color) span.style.color = color;
    if (face) span.style.fontFamily = face;
    if (size && /^[1-7]$/.test(size))
      span.style.fontSize =
        [10, 13, 16, 18, 24, 32, 48][Number(size) - 1] + "px";
    span.append(...Array.from(font.childNodes));
    font.replaceWith(span);
  });
  // Word and Docs sometimes put inline font declarations on block elements.
  doc
    .querySelectorAll<HTMLElement>("p,h1,h2,h3,h4,h5,h6,li,td,th,div")
    .forEach((block) => {
      const supported = [
        "color",
        "font-family",
        "font-size",
        "font-weight",
        "font-style",
        "text-decoration",
      ];
      const styles = supported
        .map((key) => [key, block.style.getPropertyValue(key)] as const)
        .filter(([, value]) => value);
      if (!styles.length || !block.childNodes.length) return;
      // Wrap only inline runs instead of introducing spans around nested blocks.
      let run: globalThis.Node[] = [];
      const flush = () => {
        if (!run.length) return;
        const span = doc.createElement("span");
        styles.forEach(([key, value]) => span.style.setProperty(key, value));
        block.insertBefore(span, run[0]);
        span.append(...run);
        run = [];
      };
      for (const child of Array.from(block.childNodes)) {
        if (
          child.nodeType === Node.TEXT_NODE ||
          (child instanceof Element &&
            !/^(P|DIV|H[1-6]|UL|OL|TABLE|BLOCKQUOTE|PRE|LI|TR|TD|TH)$/i.test(
              child.tagName,
            ))
        )
          run.push(child);
        else flush();
      }
      flush();
    });
  return doc.body.innerHTML;
}
export const BlockPresentation = Extension.create({
  name: "blockPresentation",
  addGlobalAttributes() {
    return [
      {
        types: ["paragraph", "heading"],
        attributes: {
          lineSpacing: {
            default: null,
            parseHTML: (element) => element.style.lineHeight || null,
            renderHTML: (attrs) =>
              attrs.lineSpacing
                ? { style: "line-height: " + attrs.lineSpacing }
                : {},
          },
          indentation: {
            default: null,
            parseHTML: (element) => element.style.marginLeft || null,
            renderHTML: (attrs) =>
              attrs.indentation
                ? { style: "margin-left: " + attrs.indentation }
                : {},
          },
        },
      },
      {
        types: ["tableCell", "tableHeader"],
        attributes: {
          cellBackground: {
            default: null,
            parseHTML: (element) => element.style.backgroundColor || null,
            renderHTML: (attrs) =>
              attrs.cellBackground
                ? { style: "background-color: " + attrs.cellBackground }
                : {},
          },
        },
      },
    ];
  },
});
