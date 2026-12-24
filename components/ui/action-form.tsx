"use client";

import { startTransition, useActionState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "./button";
import type { ActionState } from "@/lib/action-state";

export function ActionForm({ action, children, submit, className }: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>;
  children?: React.ReactNode;
  submit: string;
  className?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, {});
  return <form action={dispatch} onSubmit={event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => dispatch(form));
  }} className={className ?? "grid gap-4"} aria-busy={pending}>
    {children}
    {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{state.error}</p>}
    <Button type="submit" disabled={pending}>{pending && <LoaderCircle size={16} aria-hidden className="motion-safe:animate-spin" />}{submit}</Button>
  </form>;
}
