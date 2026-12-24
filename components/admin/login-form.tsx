"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";
import { loginAction } from "@/app/admin/login/actions";
import { Field, Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
export function LoginForm({ lang }: { lang: string }) {
  const t = (en: string, bn: string) => lang === "bn" ? bn : en;
  const [state, action, pending] = useActionState(loginAction, {});
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="mt-7 space-y-4">
      <Field label={t("Username", "ব্যবহারকারীর নাম")} htmlFor="username">
        <Input
          id="username"
          name="username"
          autoComplete="username"
          required
          placeholder={t("Username", "ব্যবহারকারীর নাম")}
        />
      </Field>
      <Field label={t("Password", "পাসওয়ার্ড")} htmlFor="password">
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            required
            placeholder={t("Password", "পাসওয়ার্ড")}
            className="pr-11"
          />
          <button
            type="button"
            aria-label={show ? t("Hide password", "পাসওয়ার্ড লুকান") : t("Show password", "পাসওয়ার্ড দেখান")}
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
          >
            {show ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
      </Field>
      {state.error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}
      <Button disabled={pending} className="w-full">
        {pending ? <LoaderCircle size={17} className="motion-safe:animate-spin" /> : <LockKeyhole size={17} />}
        {pending ? t("Signing in…", "প্রবেশ করা হচ্ছে…") : t("Sign in", "প্রবেশ করুন")}
      </Button>
    </form>
  );
}
