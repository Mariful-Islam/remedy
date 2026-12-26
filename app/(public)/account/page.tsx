import { PublicPageGuide } from "@/components/public/public-page-guide";
import Link from "next/link";
import type { Metadata } from "next";
import { getMember } from "@/lib/members";
import { prisma } from "@/lib/db";
import { translator } from "@/lib/preferences";
import { getCategories } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ActionForm } from "@/components/ui/action-form";
import { FormField, inputStyle } from "@/components/ui/form-field";
import { memberAccess, memberLogout, submitArticle } from "./actions";

export const metadata: Metadata = {
  title: "Your NatureMedi Account",
  description: "Sign in or create an account to track program progress or submit an article for editorial review.",
  robots: { index: false, follow: true },
};

const panel = "rounded-3xl border border-stone-200 bg-white p-6 sm:p-8";

export default async function Account({ searchParams }: { searchParams: Promise<{ submitted?: string }> }) {
  const [member, t, query] = await Promise.all([getMember(), translator(), searchParams]);
  const credentials = (register: boolean) => <>
    <FormField label={t("Username", "ব্যবহারকারীর নাম")}><input className={inputStyle} name="username" autoComplete="username" minLength={3} maxLength={40} pattern="[a-zA-Z0-9._\-]{3,40}" required /></FormField>
    <FormField label={t("Password", "পাসওয়ার্ড")}><input className={inputStyle} type="password" name="password" minLength={10} maxLength={128} autoComplete={register ? "new-password" : "current-password"} required /></FormField>
  </>;
  const [categories, posts] = member?.role === "AUTHOR" ? await Promise.all([
    getCategories(),
    prisma.post.findMany({ where: { memberId: member.id }, orderBy: { createdAt: "desc" }, select: { id: true, title: true, slug: true, status: true } }),
  ]) : [[], []];
  return <section className="mx-auto max-w-5xl space-y-6 px-5 py-12">
    <h1 className="font-serif text-4xl font-bold text-forest">{t("Your account", "আপনার অ্যাকাউন্ট")}</h1>
    {!member ? <div className="grid items-start gap-5 md:grid-cols-2">
      <section className={panel}>
        <h2 className="mb-5 text-xl font-bold text-forest">{t("Sign in", "প্রবেশ করুন")}</h2>
        <ActionForm action={memberAccess.bind(null, false)} submit={t("Sign in", "প্রবেশ করুন")}>{credentials(false)}</ActionForm>
      </section>
      <section className={panel}>
        <h2 className="mb-5 text-xl font-bold text-forest">{t("Create an account", "অ্যাকাউন্ট তৈরি করুন")}</h2>
        <ActionForm action={memberAccess.bind(null, true)} submit={t("Create account", "অ্যাকাউন্ট তৈরি করুন")}>
          <FormField label={t("Display name", "প্রদর্শিত নাম")}><input name="name" autoComplete="name" className={inputStyle} minLength={2} maxLength={100} required /></FormField>
          {credentials(true)}
          <FormField label={t("Account type", "অ্যাকাউন্টের ধরন")}><select className={inputStyle} name="role">
            <option value="PARTICIPANT">{t("Participant · Follow programs", "অংশগ্রহণকারী · প্রোগ্রাম অনুসরণ করুন")}</option>
            <option value="AUTHOR">{t("Author · Write for the journal", "লেখক · জার্নালে লিখুন")}</option>
          </select></FormField>
        </ActionForm>
      </section>
    </div> : <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">{member.name} · {member.role === "AUTHOR" ? t("Author", "লেখক") : t("Participant", "অংশগ্রহণকারী")}</p>
        <form action={memberLogout}><Button variant="secondary">{t("Sign out", "বেরিয়ে যান")}</Button></form>
      </div>
      {member.role === "AUTHOR" ? <div className="grid items-start gap-5 md:grid-cols-[1.4fr_1fr]">
        <section className={panel}>
          <h2 className="mb-4 text-xl font-bold text-forest">{t("Write an article", "লেখা তৈরি করুন")}</h2>
          {query.submitted === "1" && <p role="status" className="mb-4 rounded-xl bg-sage p-3">{t("Article submitted for review.", "লেখাটি পর্যালোচনার জন্য জমা হয়েছে।")}</p>}
          {categories.length ? <ActionForm action={submitArticle} submit={t("Submit for review", "পর্যালোচনার জন্য জমা দিন")}>
            <FormField label={t("Title", "শিরোনাম")}><input name="title" className={inputStyle} minLength={3} maxLength={120} required /></FormField>
            <FormField label={t("Category", "বিভাগ")}><select className={inputStyle} name="categoryId" required>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></FormField>
            <FormField label={t("Summary", "সারাংশ")}><textarea className={inputStyle} name="excerpt" minLength={10} maxLength={320} required /></FormField>
            <FormField label={t("Article", "লেখা")}><textarea className={inputStyle} name="body" rows={10} minLength={20} maxLength={80000} required /></FormField>
          </ActionForm> : <p>{t("An editor needs to create a category before you can submit an article.", "লেখা জমা দেওয়ার আগে সম্পাদককে একটি বিভাগ তৈরি করতে হবে।")}</p>}
        </section>
        <section className={panel}>
          <h2 className="mb-4 text-xl font-bold text-forest">{t("Your submissions", "আপনার জমা দেওয়া লেখা")}</h2>
          {posts.length ? <ul className="grid gap-3">{posts.map(post => <li key={post.id} className="rounded-xl bg-cream p-3">
            {post.status === "PUBLISHED" ? <Link className="font-semibold underline" href={"/articles/" + encodeURIComponent(post.slug)}>{post.title}</Link> : <p className="font-semibold">{post.title}</p>}
            <p className="text-sm text-muted">{post.status === "PUBLISHED" ? t("Published", "প্রকাশিত") : t("Awaiting review", "পর্যালোচনার অপেক্ষায়")}</p>
          </li>)}</ul> : <p className="text-muted">{t("No submissions yet.", "এখনও কোনো লেখা জমা হয়নি।")}</p>}
        </section>
      </div> : <Link className="inline-flex rounded-xl bg-forest px-5 py-3 font-semibold text-white" href="/programs">{t("Browse programs", "প্রোগ্রাম দেখুন")}</Link>}
    </>}
    <PublicPageGuide page="account" />
  </section>;
}
