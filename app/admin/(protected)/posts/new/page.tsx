import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { PostForm } from "@/components/admin/post-form";
import { formOptions } from "@/lib/admin-queries";
export default async function NewPostPage() {
  const options = await formOptions();
  return (
    <>
      <PageHeader
        title="New article"
        description="Write, classify and optimize your next article."
        action={
          <Link
            href="/admin/posts"
            className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold"
          >
            All articles
          </Link>
        }
      />
      <PostForm {...options} />
    </>
  );
}
