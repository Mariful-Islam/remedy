"use client";
import { useActionState, useState } from "react";
import { saveKeyword } from "@/app/admin/(protected)/keywords/actions";
import { Field, Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/site";
export function KeywordForm({
  keyword,
}: {
  keyword?: { id: string; name: string; slug: string };
}) {
  const [name, setName] = useState(keyword?.name || ""),
    [slug, setSlug] = useState(keyword?.slug || ""),
    [auto, setAuto] = useState(!keyword);
  const [state, action, pending] = useActionState(
    saveKeyword.bind(null, keyword?.id || null),
    {},
  );
  return (
    <form action={action} className="space-y-3">
      <Field label="Keyword">
        <Input
          name="name"
          aria-label="Keyword name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (auto) setSlug(slugify(e.target.value));
          }}
          placeholder="e.g. Mindful living"
          required
          maxLength={80}
        />
      </Field>
      <Field label="Slug">
        <Input
          name="slug"
          value={slug}
          aria-label="Keyword slug"
          onChange={(e) => {
            setAuto(false);
            setSlug(e.target.value);
          }}
          required
          maxLength={120}
        />
      </Field>
      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="text-sm text-moss">
          {state.success}
        </p>
      )}
      <Button disabled={pending}>
        {pending ? "Saving…" : keyword ? "Save changes" : "Create keyword"}
      </Button>
    </form>
  );
}
