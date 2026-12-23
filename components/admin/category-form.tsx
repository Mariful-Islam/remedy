"use client";
import { useActionState, useState } from "react";
import { Save } from "lucide-react";
import { saveCategory } from "@/app/admin/(protected)/categories/actions";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/site";
export type EditableCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  parentId: string | null;
};
export function CategoryForm({
  category,
  parents,
}: {
  category?: EditableCategory;
  parents: { id: string; label: string }[];
}) {
  const [name, setName] = useState(category?.name || ""),
    [slug, setSlug] = useState(category?.slug || ""),
    [auto, setAuto] = useState(!category);
  const [state, action, pending] = useActionState(
    saveCategory.bind(null, category?.id || null),
    {},
  );
  return (
    <form action={action} className="space-y-4">
      <Field label="Name" htmlFor={"category-name-" + (category?.id || "new")}>
        <Input
          id={"category-name-" + (category?.id || "new")}
          name="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (auto) setSlug(slugify(e.target.value));
          }}
          required
          maxLength={100}
          placeholder="e.g. Natural wellness"
        />
      </Field>
      <Field label="URL slug">
        <Input
          name="slug"
          aria-label="URL slug"
          value={slug}
          onChange={(e) => {
            setAuto(false);
            setSlug(e.target.value);
          }}
          required
          maxLength={120}
          placeholder="natural-wellness"
        />
      </Field>
      <Field label="Parent category">
        <Select
          name="parentId"
          defaultValue={category?.parentId || ""}
          aria-label="Parent category"
        >
          <option value="">None – main category</option>
          {parents.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Description">
        <Textarea
          name="description"
          aria-label="Category description"
          defaultValue={category?.description}
          maxLength={500}
          placeholder="What this topic covers"
        />
      </Field>
      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="rounded-lg bg-sage p-2 text-sm text-forest">
          {state.success}
        </p>
      )}
      <Button disabled={pending}>
        <Save size={17} />
        {pending ? "Saving…" : category ? "Save changes" : "Create category"}
      </Button>
    </form>
  );
}
