"use client";
import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  ReactNodeViewRenderer,
  type NodeViewProps,
} from "@tiptap/react";
import { Trash2 } from "lucide-react";
import { RichWidget } from "./rich-widget";
function RichBlockView({
  node,
  updateAttributes,
  deleteNode,
  selected,
}: NodeViewProps) {
  const kind = node.attrs.kind as string,
    source = node.attrs.source as string;
  return (
    <NodeViewWrapper
      contentEditable={false}
      className={
        "my-4 rounded-xl border bg-cream p-4 " +
        (selected ? "border-moss" : "border-stone-200")
      }
    >
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-moss">
          {kind === "math" ? "LaTeX equation" : "Mermaid flowchart / diagram"}
        </label>
        <button
          type="button"
          onClick={deleteNode}
          title="Delete block"
          aria-label="Delete block"
          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
        </button>
      </div>
      <textarea
        aria-label={kind === "math" ? "LaTeX source" : "Mermaid source"}
        value={source}
        onChange={(e) => updateAttributes({ source: e.target.value })}
        rows={kind === "math" ? 2 : 4}
        maxLength={15000}
        className="w-full resize-y rounded-lg border border-stone-200 bg-white p-3 font-mono text-sm text-ink outline-none focus:border-moss"
      />
      <RichWidget kind={kind} source={source} />
    </NodeViewWrapper>
  );
}
export const RichBlock = Node.create({
  name: "richBlock",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,
  addAttributes() {
    return {
      kind: {
        default: "diagram",
        parseHTML: (el) => el.getAttribute("data-kind"),
        renderHTML: (attrs) => ({ "data-kind": attrs.kind }),
      },
      source: {
        default: "",
        parseHTML: (el) => el.getAttribute("data-source") || "",
        renderHTML: (attrs) => ({ "data-source": attrs.source }),
      },
    };
  },
  parseHTML() {
    return [{ tag: "div[data-rich-block]" }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, { "data-rich-block": "true" }),
      ["span", {}, String(HTMLAttributes["data-source"] || "")],
    ];
  },
  addNodeView() {
    return ReactNodeViewRenderer(RichBlockView);
  },
});
