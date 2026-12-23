"use client";
import { useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/field";
import { uploadImage } from "@/components/editor/upload";
import { safeUrl } from "@/lib/site";
export function CoverInput({ initial }: { initial: string }) {
  const [url, setUrl] = useState(initial),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <div className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-stone-200 bg-cream">
        {url && safeUrl(url) ? (
          <>
            <img
              src={url}
              alt="Cover preview"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              aria-label="Remove cover"
              onClick={() => setUrl("")}
              className="absolute right-2 top-2 rounded-full bg-white p-2 text-forest"
            >
              <X size={17} />
            </button>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-sm text-muted">
            <ImagePlus size={28} className="mb-2" />
            No cover image
          </div>
        )}
      </div>
      <Input
        name="coverImage"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://… or upload below"
        aria-label="Cover image URL"
      />
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white p-3 text-sm font-medium hover:bg-sage">
        <Upload size={17} />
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
      {error && <p className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
