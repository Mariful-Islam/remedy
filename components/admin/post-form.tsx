"use client";
import { useActionState, useState } from "react";
import type { JSONContent } from "@tiptap/react";
import { LoaderCircle, Save, Plus, Trash2, Globe, FileText } from "lucide-react";
import { RichEditor } from "@/components/editor/rich-editor";
import { KeywordSelect } from "./keyword-select";
import { CoverInput } from "./cover-input";
import { Field, Input, Textarea, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { panelClass } from "@/components/ui/styles";
import { slugify } from "@/lib/site";
import { savePost } from "@/app/admin/(protected)/posts/actions";
export type PostFormData = {
  id: string;
  title: string;
  slug: string;
  titleBn: string;
  excerptBn: string;
  bodyBn: string;
  excerpt: string;
  contentHtml: string;
  contentJson: JSONContent | null;
  coverImage: string;
  coverAlt: string;
  authorName: string;
  reviewerName: string;
  metaTitle: string;
  metaDescription: string;
  status: "DRAFT" | "PUBLISHED";
  featured: boolean;
  categoryId: string;
  keywords: string[];
  sources: { title: string; url: string }[];
};
export function PostForm({
  post,
  categories,
  keywords,
}: {
  post?: PostFormData;
  categories: { id: string; label: string }[];
  keywords: string[];
}) {
  const [state, action, pending] = useActionState(
    savePost.bind(null, post?.id || null),
    {},
  );
  const [title, setTitle] = useState(post?.title || ""),
    [slug, setSlug] = useState(post?.slug || ""),
    [autoSlug, setAutoSlug] = useState(!post);
  const [html, setHtml] = useState(post?.contentHtml || ""),
    [json, setJson] = useState<JSONContent | null>(post?.contentJson || null);
  const [tags, setTags] = useState(post?.keywords || []),
    [sources, setSources] = useState(post?.sources || []);
  const [metaTitle, setMetaTitle] = useState(post?.metaTitle || ""),
    [metaDescription, setMetaDescription] = useState(
      post?.metaDescription || "",
    );
  const [status, setStatus] = useState(post?.status || "DRAFT");
  return (
    <form action={action} className="space-y-5">
      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}
      <input type="hidden" name="contentHtml" value={html} />
      <input
        type="hidden"
        name="contentJson"
        value={json ? JSON.stringify(json) : ""}
      />
      <input type="hidden" name="keywords" value={JSON.stringify(tags)} />
      <input type="hidden" name="sources" value={JSON.stringify(sources)} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <section className={panelClass + " space-y-5"}>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-forest">
              <FileText size={20} />
              Article content
            </h2>
            <Field label="Article title" htmlFor="title">
              <Input
                id="title"
                name="title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (autoSlug) setSlug(slugify(e.target.value));
                }}
                placeholder="Write a clear, informative headline"
                required
                maxLength={180}
              />
            </Field>
            <Field
              label="URL slug"
              htmlFor="slug"
              hint="Changing a published URL can break existing links."
            >
              <Input
                id="slug"
                name="slug"
                value={slug}
                onChange={(e) => {
                  setAutoSlug(false);
                  setSlug(e.target.value);
                }}
                placeholder="article-title"
                required
                maxLength={120}
              />
            </Field>
            <Field
              label="Excerpt"
              htmlFor="excerpt"
              hint="A concise summary shown on article cards."
            >
              <Textarea
                id="excerpt"
                name="excerpt"
                defaultValue={post?.excerpt}
                placeholder="Summarize what readers will learn…"
                required
                maxLength={500}
              />
            </Field>
            <details className="rounded-xl border border-stone-200 p-4">
              <summary className="cursor-pointer font-semibold text-forest">Bengali version</summary>
              <div className="mt-4 space-y-3">
                <Field label="Title · বাংলা"><Input name="titleBn" aria-label="Bengali title" defaultValue={post?.titleBn} maxLength={180} /></Field>
                <Field label="Excerpt · বাংলা"><Textarea name="excerptBn" aria-label="Bengali excerpt" defaultValue={post?.excerptBn} maxLength={500} /></Field>
                <Field label="Article · বাংলা"><Textarea name="bodyBn" aria-label="Bengali article text" defaultValue={post?.bodyBn} maxLength={80000} rows={8} /></Field>
              </div>
            </details>
            <div>
              <p className="mb-2 text-sm font-semibold">Description</p>
              <RichEditor
                initialHtml={post?.contentHtml || ""}
                initialJson={post?.contentJson}
                onChange={(h, j) => {
                  setHtml(h);
                  setJson(j);
                }}
              />
              <p className="mt-2 text-xs text-muted">
                Paste formatted content, or use the toolbar to insert tables,
                Mermaid diagrams and LaTeX equations.
              </p>
            </div>
          </section>
          <section className={panelClass + " space-y-4"}>
            <h2 className="text-lg font-semibold text-forest">
              Sources &amp; references
            </h2>
            <p className="text-sm text-muted">
              Add reliable evidence and references to support health-related
              claims.
            </p>
            {sources.map((s, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <Input
                  placeholder="Source title"
                  aria-label={"Source " + (i + 1) + " title"}
                  value={s.title}
                  onChange={(e) =>
                    setSources(
                      sources.map((x, j) =>
                        j === i ? { ...x, title: e.target.value } : x,
                      ),
                    )
                  }
                />
                <Input
                  placeholder="https://source…"
                  aria-label={"Source " + (i + 1) + " URL"}
                  value={s.url}
                  onChange={(e) =>
                    setSources(
                      sources.map((x, j) =>
                        j === i ? { ...x, url: e.target.value } : x,
                      ),
                    )
                  }
                />
                <Button
                  type="button"
                  variant="danger"
                  aria-label="Remove source"
                  onClick={() => setSources(sources.filter((_, j) => j !== i))}
                >
                  <Trash2 size={17} />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSources([...sources, { title: "", url: "" }])}
              disabled={sources.length >= 30}
            >
              <Plus size={17} />
              Add source
            </Button>
          </section>
          <section className={panelClass + " space-y-5"}>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-forest">
              <Globe size={20} />
              Search engine optimization
            </h2>
            <Field
              label="Meta title"
              htmlFor="metaTitle"
              hint={`${metaTitle.length} characters · aim for a concise, descriptive title (often 50–60).`}
            >
              <Input
                id="metaTitle"
                name="metaTitle"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="SEO title"
                required
                maxLength={120}
              />
            </Field>
            <Field
              label="Meta description"
              htmlFor="metaDescription"
              hint={`${metaDescription.length} characters · aim for roughly 150–160.`}
            >
              <Textarea
                id="metaDescription"
                name="metaDescription"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Describe the article for search engines"
                required
                maxLength={320}
              />
            </Field>
            <div className="rounded-xl border border-stone-200 bg-[#fafbfa] p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                Search preview
              </p>
              <p className="truncate text-xs text-muted">
                naturemedi › articles › {slug || "article"}
              </p>
              <p className="mt-1 truncate text-xl font-medium text-[#1a0dab]">
                {metaTitle || title || "Article title"}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-muted">
                {metaDescription || "Your search description will appear here."}
              </p>
            </div>
          </section>
        </div>
        <aside className="space-y-5">
          <section className={panelClass + " space-y-4"}>
            <h2 className="text-lg font-semibold text-forest">Publishing</h2>
            <Field label="Status" htmlFor="status">
              <Select
                id="status"
                name="status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "DRAFT" | "PUBLISHED")
                }
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </Select>
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={post?.featured}
                className="size-4 accent-forest"
              />
              Feature on homepage
            </label>
            <Button className="w-full" disabled={pending || !categories.length}>
              {pending ? <LoaderCircle size={17} className="motion-safe:animate-spin" /> : <Save size={17} />}
              {pending
                ? "Saving…"
                : status === "PUBLISHED"
                  ? "Save & publish"
                  : "Save draft"}
            </Button>
            {!categories.length && (
              <p className="text-xs text-red-700">
                Create a category before adding articles.
              </p>
            )}
          </section>
          <section className={panelClass + " space-y-4"}>
            <h2 className="text-lg font-semibold text-forest">
              Classification
            </h2>
            <Field label="Category" htmlFor="category">
              <Select
                id="category"
                name="categoryId"
                defaultValue={post?.categoryId || ""}
                required
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label="Keywords"
              hint="Select existing tags or type and press Enter to create a new one."
            >
              <KeywordSelect
                selected={tags}
                available={keywords}
                onChange={setTags}
              />
            </Field>
          </section>
          <section className={panelClass + " space-y-4"}>
            <h2 className="text-lg font-semibold text-forest">Cover image</h2>
            <CoverInput initial={post?.coverImage || ""} />
            <Field label="Alternative text" htmlFor="coverAlt">
              <Input
                id="coverAlt"
                name="coverAlt"
                defaultValue={post?.coverAlt}
                placeholder="Describe the image"
                maxLength={250}
              />
            </Field>
          </section>
          <section className={panelClass + " space-y-4"}>
            <h2 className="text-lg font-semibold text-forest">Attribution</h2>
            <Field label="Author name" htmlFor="author">
              <Input
                id="author"
                name="authorName"
                defaultValue={post?.authorName || "Editorial team"}
                required
                maxLength={120}
              />
            </Field>
            <Field
              label="Reviewer (optional)"
              htmlFor="reviewer"
              hint="Only name a genuine qualified reviewer who reviewed this content."
            >
              <Input
                id="reviewer"
                name="reviewerName"
                defaultValue={post?.reviewerName}
                placeholder="Reviewer name"
                maxLength={120}
              />
            </Field>
          </section>
        </aside>
      </div>
      <div className="flex justify-end">
        <Button disabled={pending || !categories.length}>
          {pending ? <LoaderCircle size={17} className="motion-safe:animate-spin" /> : <Save size={17} />}
          {pending ? "Saving…" : "Save article"}
        </Button>
      </div>
    </form>
  );
}
