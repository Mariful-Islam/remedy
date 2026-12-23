"use client";
import { useEditor, EditorContent, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { TableKit } from "@tiptap/extension-table";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { RichBlock } from "./rich-block";
import { Toolbar } from "./toolbar";
import { proseClass } from "./prose";
import { normalizePastedHtml, BlockPresentation } from "./paste";
export function RichEditor({
  initialHtml,
  initialJson,
  onChange,
}: {
  initialHtml: string;
  initialJson?: JSONContent | null;
  onChange: (html: string, json: JSONContent) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        link: {
          openOnClick: false,
          autolink: true,
          linkOnPaste: true,
          defaultProtocol: "https",
        },
        heading: { levels: [1, 2, 3, 4, 5, 6] },
      }),
      TextStyleKit,
      Highlight.configure({ multicolor: true }),
      Image.configure({ allowBase64: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TableKit.configure({ table: { resizable: true } }),
      Placeholder.configure({
        placeholder: "Write your article or paste formatted content…",
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Subscript,
      Superscript,
      RichBlock,
      BlockPresentation,
    ],
    content: initialJson || initialHtml || "<p></p>",
    editorProps: {
      transformPastedHTML: normalizePastedHtml,
      attributes: {
        class:
          proseClass +
          "min-h-[320px] outline-none px-4 py-4 sm:px-6 [&_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)] [&_p.is-editor-empty:first-child]:before:float-left [&_p.is-editor-empty:first-child]:before:pointer-events-none [&_p.is-editor-empty:first-child]:before:text-stone-400 [&_p.is-editor-empty:first-child]:before:h-0",
        role: "textbox",
        "aria-label": "Article content",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML(), editor.getJSON()),
  });
  return (
    <div className="flex h-[min(72vh,760px)] min-h-[440px] flex-col overflow-hidden rounded-2xl border border-stone-300 bg-white focus-within:ring-2 focus-within:ring-sage">
      {editor ? (
        <>
          <Toolbar editor={editor} />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <EditorContent editor={editor} />
          </div>
        </>
      ) : (
        <div className="min-h-96 p-5 text-sm text-muted">Loading editor…</div>
      )}
    </div>
  );
}
