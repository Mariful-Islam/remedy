import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formOptions } from "@/lib/admin-queries";
import { PageHeader } from "@/components/admin/page-header";
import { PostForm, type PostFormData } from "@/components/admin/post-form";
import { DeleteForm } from "@/components/admin/delete-form";
import { deletePost } from "../actions";
import { pathPart } from "@/lib/site";
export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const [post, options] = await Promise.all([
    prisma.post.findUnique({ where: { id }, include: { keywords: true } }),
    formOptions(),
  ]);
  if (!post) notFound();
  const form: PostFormData = {
    ...post,
    contentJson: post.contentJson as PostFormData["contentJson"],
    coverImage: post.coverImage || "",
    coverAlt: post.coverAlt || "",
    reviewerName: post.reviewerName || "",
    keywords: post.keywords.map((k) => k.name),
    sources: Array.isArray(post.sources)
      ? (post.sources as PostFormData["sources"])
      : [],
  };
  return (
    <>
      <PageHeader
        title="Edit article"
        description={post.title}
        action={
          <div className="flex gap-2">
            {post.status === "PUBLISHED" && (
              <Link
                target="_blank"
                href={"/articles/" + pathPart(post.slug)}
                className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-semibold"
              >
                View article
              </Link>
            )}
            <DeleteForm
              action={deletePost.bind(null, id)}
              label="Delete article"
              message="Permanently delete this article?"
            />
          </div>
        }
      />
      {saved === "1" && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-moss/25 bg-sage p-3 text-sm text-forest"
        >
          Article saved successfully.
        </p>
      )}
      <PostForm post={form} {...options} />
    </>
  );
}
