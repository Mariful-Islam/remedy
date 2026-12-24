"use client";

import { useActionState, useId, useRef } from "react";
import type { ActionState } from "@/lib/action-state";
import { LoaderCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DeleteForm({
  action,
  label = "Delete",
  message = "Delete this item permanently?",
}: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>;
  label?: string;
  message?: string;
}) {
  const [state, run, pending] = useActionState(action, {});
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const description = useId();

  return <>
    <Button type="button" variant="danger" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Trash2 size={15} />{label}
    </Button>
    <dialog ref={dialog} aria-labelledby={title} aria-describedby={description}
      className="fixed inset-0 m-auto w-[min(calc(100vw-2rem),28rem)] rounded-3xl border border-stone-200 bg-white p-6 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      onCancel={event => { if (pending) event.preventDefault(); }}>
      <h2 id={title} className="text-xl font-bold text-forest">{label}</h2>
      <p id={description} className="mt-2 text-sm text-muted">{message}</p>
      <form action={run} className="mt-5 grid gap-4">
        {state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800" role="alert">{state.error}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="secondary" autoFocus disabled={pending} onClick={() => dialog.current?.close()}>Cancel</Button>
          <Button type="submit" variant="danger" disabled={pending}>
            {pending ? <LoaderCircle size={15} className="motion-safe:animate-spin" /> : <Trash2 size={15} />}
            {pending ? "Deleting…" : label}
          </Button>
        </div>
      </form>
    </dialog>
  </>;
}
