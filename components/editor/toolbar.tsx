"use client";
import { useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  SquareCode,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Table,
  Plus,
  Trash2,
  Link2,
  Unlink,
  ImagePlus,
  RemoveFormatting,
  CheckSquare,
  Subscript,
  Superscript,
  Minus,
  Workflow,
  Sigma,
  ChevronDown,
  Upload,
} from "lucide-react";
import { safeUrl } from "@/lib/site";
import { uploadImage } from "./upload";
import { Input } from "@/components/ui/field";
function Tool({
  label,
  active = false,
  disabled = false,
  children,
  onClick,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={
        "flex size-9 shrink-0 items-center justify-center rounded-lg text-sm transition disabled:opacity-30 " +
        (active
          ? "bg-sage text-forest ring-1 ring-moss/25"
          : "text-muted hover:bg-white hover:text-forest")
      }
    >
      {children}
    </button>
  );
}
const Divider = () => <span className="mx-1 h-6 w-px bg-stone-200" />;
export function Toolbar({ editor }: { editor: Editor }) {
  const [mode, setMode] = useState<"link" | "image" | null>(null);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const chain = () => editor.chain().focus();
  const linkApply = () => {
    if (!safeUrl(url)) {
      setError("Enter a valid HTTPS, HTTP or local URL.");
      return;
    }
    if (mode === "link") {
      chain().extendMarkRange("link").setLink({ href: url }).run();
    } else {
      chain().setImage({ src: url, alt }).run();
    }
    setMode(null);
  };
  const activate = (next: "link" | "image") => {
    setMode(next);
    setError("");
    setAlt("");
    setUrl(next === "link" ? editor.getAttributes("link").href || "" : "");
  };
  const table = editor.isActive("table");
  return (
    <div className="border-b border-stone-200 bg-[#f5f6f1] p-2 sm:p-3">
      <div
        role="toolbar"
        aria-label="Rich text formatting"
        className="flex flex-wrap items-center gap-0.5"
      >
        <Tool
          label="Undo"
          disabled={!editor.can().undo()}
          onClick={() => chain().undo().run()}
        >
          <Undo2 size={18} />
        </Tool>
        <Tool
          label="Redo"
          disabled={!editor.can().redo()}
          onClick={() => chain().redo().run()}
        >
          <Redo2 size={18} />
        </Tool>
        <Divider />
        <Tool
          label="Bold"
          active={editor.isActive("bold")}
          onClick={() => chain().toggleBold().run()}
        >
          <Bold size={18} />
        </Tool>
        <Tool
          label="Italic"
          active={editor.isActive("italic")}
          onClick={() => chain().toggleItalic().run()}
        >
          <Italic size={18} />
        </Tool>
        <Tool
          label="Underline"
          active={editor.isActive("underline")}
          onClick={() => chain().toggleUnderline().run()}
        >
          <Underline size={18} />
        </Tool>
        <Tool
          label="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => chain().toggleStrike().run()}
        >
          <Strikethrough size={18} />
        </Tool>
        <Tool
          label="Inline code"
          active={editor.isActive("code")}
          onClick={() => chain().toggleCode().run()}
        >
          <Code size={18} />
        </Tool>
        <Tool
          label="Highlight"
          active={editor.isActive("highlight")}
          onClick={() => chain().toggleHighlight({ color: "#fef08a" }).run()}
        >
          <Highlighter size={18} />
        </Tool>
        <Divider />
        {[
          { level: 1, I: Heading1 },
          { level: 2, I: Heading2 },
          { level: 3, I: Heading3 },
        ].map(({ level, I }) => (
          <Tool
            key={level}
            label={"Heading " + level}
            active={editor.isActive("heading", { level })}
            onClick={() =>
              chain()
                .toggleHeading({ level: level as 1 | 2 | 3 })
                .run()
            }
          >
            <I size={20} />
          </Tool>
        ))}
        <Tool
          label="Paragraph"
          active={editor.isActive("paragraph")}
          onClick={() => chain().setParagraph().run()}
        >
          P
        </Tool>
        <Divider />
        <Tool
          label="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => chain().toggleBulletList().run()}
        >
          <List size={18} />
        </Tool>
        <Tool
          label="Numbered list"
          active={editor.isActive("orderedList")}
          onClick={() => chain().toggleOrderedList().run()}
        >
          <ListOrdered size={18} />
        </Tool>
        <Tool
          label="Task list"
          active={editor.isActive("taskList")}
          onClick={() => chain().toggleTaskList().run()}
        >
          <CheckSquare size={18} />
        </Tool>
        <Tool
          label="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => chain().toggleBlockquote().run()}
        >
          <Quote size={18} />
        </Tool>
        <Tool
          label="Code block"
          active={editor.isActive("codeBlock")}
          onClick={() => chain().toggleCodeBlock().run()}
        >
          <SquareCode size={18} />
        </Tool>
        <Tool
          label="Horizontal rule"
          onClick={() => chain().setHorizontalRule().run()}
        >
          <Minus size={18} />
        </Tool>
        <Divider />
        {(
          [
            { a: "left", I: AlignLeft },
            { a: "center", I: AlignCenter },
            { a: "right", I: AlignRight },
            { a: "justify", I: AlignJustify },
          ] as const
        ).map(({ a, I }) => (
          <Tool
            key={a}
            label={"Align " + a}
            active={editor.isActive({ textAlign: a })}
            onClick={() => chain().setTextAlign(a).run()}
          >
            <I size={18} />
          </Tool>
        ))}
        <Divider />
        <Tool
          label="Insert table"
          onClick={() =>
            chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
        >
          <Table size={18} />
        </Tool>
        <Tool
          label="Insert link"
          active={editor.isActive("link")}
          onClick={() => activate("link")}
        >
          <Link2 size={18} />
        </Tool>
        <Tool
          label="Remove link"
          disabled={!editor.isActive("link")}
          onClick={() => chain().unsetLink().run()}
        >
          <Unlink size={18} />
        </Tool>
        <Tool label="Insert image" onClick={() => activate("image")}>
          <ImagePlus size={18} />
        </Tool>
        <Tool
          label="Subscript"
          active={editor.isActive("subscript")}
          onClick={() => chain().toggleSubscript().run()}
        >
          <Subscript size={18} />
        </Tool>
        <Tool
          label="Superscript"
          active={editor.isActive("superscript")}
          onClick={() => chain().toggleSuperscript().run()}
        >
          <Superscript size={18} />
        </Tool>
        <Tool
          label="Insert flowchart or diagram"
          onClick={() =>
            chain()
              .insertContent({
                type: "richBlock",
                attrs: {
                  kind: "diagram",
                  source:
                    "flowchart TD\n  A[Start] --> B[Step]\n  B --> C[Finish]",
                },
              })
              .run()
          }
        >
          <Workflow size={18} />
        </Tool>
        <Tool
          label="Insert LaTeX math"
          onClick={() =>
            chain()
              .insertContent({
                type: "richBlock",
                attrs: { kind: "math", source: "E = mc^2" },
              })
              .run()
          }
        >
          <Sigma size={18} />
        </Tool>
        <Tool
          label="Clear formatting"
          onClick={() => chain().unsetAllMarks().clearNodes().run()}
        >
          <RemoveFormatting size={18} />
        </Tool>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-stone-200 pt-2">
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Font
          <select
            aria-label="Font family"
            value={editor.getAttributes("textStyle").fontFamily || ""}
            onChange={(e) =>
              e.target.value
                ? chain().setFontFamily(e.target.value).run()
                : chain().unsetFontFamily().run()
            }
            className="rounded-md border border-stone-200 bg-white px-2 py-1.5 text-xs"
          >
            <option value="">Default</option>
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="monospace">Monospace</option>
            <option value="system-ui">System UI</option>
            <option value="Inter">Inter</option>
            <option value="Roboto">Roboto</option>
            <option value="Open Sans">Open Sans</option>
            <option value="Lato">Lato</option>
            <option value="Montserrat">Montserrat</option>
            <option value="Poppins">Poppins</option>
            <option value="Merriweather">Merriweather</option>
            <option value="Playfair Display">Playfair Display</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Custom
          <input
            aria-label="Custom font family"
            type="text"
            placeholder="Font name"
            value={editor.getAttributes("textStyle").fontFamily || ""}
            onChange={(e) => e.target.value ? chain().setFontFamily(e.target.value).run() : chain().unsetFontFamily().run()}
            className="w-28 rounded-md border border-stone-200 bg-white px-2 py-1.5 text-xs sm:w-36"
          />
        </label>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Size
          <input
            aria-label="Font size"
            type="number"
            min={8}
            max={96}
            step={1}
            value={Number.parseInt(editor.getAttributes("textStyle").fontSize || "16", 10)}
            onChange={(e) => {
              const size = Number(e.target.value);
              if (size >= 8 && size <= 96) chain().setFontSize(size + "px").run();
              else if (!e.target.value) chain().unsetFontSize().run();
            }}
            className="w-16 rounded-md border border-stone-200 bg-white px-2 py-1.5 text-xs"
          />
          <span className="-ml-1 text-xs text-muted">px</span>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Text{" "}
          <input
            aria-label="Text color"
            type="color"
            onChange={(e) => chain().setColor(e.target.value).run()}
            className="size-7 cursor-pointer rounded"
            defaultValue="#202e27"
          />
        </label>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Background{" "}
          <input
            aria-label="Text background color"
            type="color"
            onChange={(e) => chain().setBackgroundColor(e.target.value).run()}
            className="size-7 cursor-pointer rounded"
            defaultValue="#fef08a"
          />
        </label>
        {table && (
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-xs font-semibold text-moss">Table:</span>
            {[
              ["+ Row", () => chain().addRowAfter().run()],
              ["+ Column", () => chain().addColumnAfter().run()],
              ["− Row", () => chain().deleteRow().run()],
              ["− Column", () => chain().deleteColumn().run()],
              ["Merge/split", () => chain().mergeOrSplit().run()],
              ["Header", () => chain().toggleHeaderRow().run()],
              ["Delete table", () => chain().deleteTable().run()],
            ].map(([name, fn]) => (
              <button
                key={String(name)}
                type="button"
                onClick={fn as () => void}
                className="rounded-md border border-stone-200 bg-white px-2 py-1.5 text-xs text-ink hover:bg-sage"
              >
                {String(name)}
              </button>
            ))}
          </div>
        )}
      </div>
      {mode && (
        <div className="mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-3">
          <label className="text-sm font-semibold">
            {mode === "image" ? "Insert image" : "Insert link"}
          </label>
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://…"
            aria-label="URL"
          />
          {mode === "image" && (
            <>
              <Input
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                placeholder="Image alternative text"
                aria-label="Image alternative text"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm">
                <Upload size={16} />
                {busy ? "Uploading…" : "Upload image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  disabled={busy}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setBusy(true);
                    setError("");
                    try {
                      setUrl(await uploadImage(file));
                    } catch (err) {
                      setError((err as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              </label>
            </>
          )}
          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={linkApply}
              className="rounded-lg bg-forest px-4 py-2 text-sm text-white"
            >
              Insert
            </button>
            <button
              type="button"
              onClick={() => setMode(null)}
              className="rounded-lg border border-stone-200 px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
