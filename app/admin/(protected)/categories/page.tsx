import { prisma } from "@/lib/db";
import { categoryPath, descendantIds } from "@/lib/content";
import { PageHeader } from "@/components/admin/page-header";
import { CategoryForm } from "@/components/admin/category-form";
import { DeleteForm } from "@/components/admin/delete-form";
import { deleteCategory } from "./actions";
import { panelClass } from "@/components/ui/styles";
import { Folder, FolderTree } from "lucide-react";
export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const { saved, deleted } = await searchParams;
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true, children: true } } },
  });
  const rows = categories
    .map((c) => ({ category: c, path: categoryPath(c.id, categories) }))
    .sort((a, b) =>
      a.path
        .map((x) => x.name)
        .join(" / ")
        .localeCompare(b.path.map((x) => x.name).join(" / ")),
    );
  const parents = rows
    .filter((r) => r.path.length < 3)
    .map((r) => ({
      id: r.category.id,
      label: r.path.map((x) => x.name).join(" / "),
    }));
  return (
    <>
      <PageHeader
        title="Categories"
        description="Organize articles across main categories, subcategories and third-level categories."
      />
      {(saved || deleted) && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-moss/25 bg-sage p-3 text-sm text-forest"
        >
          {deleted ? "Category deleted." : "Category saved."}
        </p>
      )}
      <div className="grid items-start gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <section className={panelClass}>
          <h2 className="mb-5 text-lg font-semibold text-forest">
            Add category
          </h2>
          <CategoryForm parents={parents} />
        </section>
        <section className={panelClass}>
          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-forest">
            <FolderTree size={20} />
            Category hierarchy
          </h2>
          <div className="space-y-2">
            {rows.map(({ category: c, path }) => {
              const blocked = new Set(descendantIds(c.id, categories));
              return (
                <details
                  key={c.id}
                  className="rounded-xl border border-stone-200 bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-3 hover:bg-cream [&::-webkit-details-marker]:hidden">
                    <span
                      style={{ width: (path.length - 1) * 14 }}
                      className="shrink-0"
                    />
                    <Folder size={19} className="shrink-0 text-moss" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-forest">{c.name}</p>
                      <p className="truncate text-xs text-muted">
                        {path.length === 1
                          ? "Main category"
                          : path.length === 2
                            ? "Subcategory"
                            : "Third-level category"}{" "}
                        · {c._count.posts} articles
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-moss">
                      Edit
                    </span>
                  </summary>
                  <div className="space-y-4 border-t border-stone-200 p-4">
                    <CategoryForm
                      category={c}
                      parents={parents.filter((p) => !blocked.has(p.id))}
                    />
                    <DeleteForm
                      action={deleteCategory.bind(null, c.id)}
                      message="Delete this category? Categories with children or articles cannot be deleted."
                    />
                  </div>
                </details>
              );
            })}
            {!rows.length && (
              <p className="py-8 text-center text-muted">
                No categories yet. Create your first category.
              </p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
