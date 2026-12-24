import { prisma } from "@/lib/db";
import { categoryPath, descendantIds } from "@/lib/content";
import { PageHeader } from "@/components/admin/page-header";
import { CategoryForm } from "@/components/admin/category-form";
import { DeleteForm } from "@/components/admin/delete-form";
import { deleteCategory } from "./actions";
import { panelClass } from "@/components/ui/styles";
import { ChevronDown, Folder, FolderTree } from "lucide-react";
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
  function renderBranch(category: (typeof categories)[number], depth: number) {
    const blocked = new Set(descendantIds(category.id, categories));
    const children = categories.filter(child => child.parentId === category.id);
    return <div key={category.id}>
      <details className="group rounded-xl hover:bg-white open:bg-white">
        <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
          <Folder size={18} className="shrink-0 text-moss" />
          <span className="min-w-0 flex-1">
            <span className="block break-words font-semibold text-forest">{category.name}</span>
            <span className="block text-xs text-muted">{["Main category", "Subcategory", "Third-level category"][depth]} · {category._count.posts} articles</span>
          </span>
          <span className="text-sm font-semibold text-moss">Edit</span>
          <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="popover-enter space-y-4 border-t border-stone-200 p-4">
          <CategoryForm category={category} parents={parents.filter(parent => !blocked.has(parent.id))} />
          <DeleteForm action={deleteCategory.bind(null, category.id)} message="Delete this category? Categories with children or articles cannot be deleted." />
        </div>
      </details>
      {!!children.length && <div className="ml-4 border-l border-stone-200 pl-2">{children.map(child => renderBranch(child, depth + 1))}</div>}
    </div>;
  }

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
            {categories.filter(category => category.parentId === null).map(category => (
              <section key={category.id} className="rounded-2xl border border-stone-200 bg-cream p-2">
                {renderBranch(category, 0)}
              </section>
            ))}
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
