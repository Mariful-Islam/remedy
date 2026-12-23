"use client";
import { useActionState } from "react";
import type { ActionState } from "@/lib/action-state";
import { Trash2 } from "lucide-react";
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
  return (
    <form
      action={run}
      onSubmit={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
      >
        <Trash2 size={15} />
        {pending ? "Deleting…" : label}
      </button>
      {state.error && (
        <p
          className="mt-1 max-w-64 whitespace-normal text-xs text-red-700"
          role="alert"
        >
          {state.error}
        </p>
      )}
    </form>
  );
}
