import { requireAdmin } from "@/lib/auth";
import { preferences } from "@/lib/preferences";
import { Sidebar } from "@/components/admin/sidebar";
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [admin, settings] = await Promise.all([requireAdmin(), preferences()]);
  return (
    <div className="min-h-screen app-surface bg-[#f4f6f1] lg:flex">
      <Sidebar username={admin.username} {...settings} />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
          {children}
        </div>
      </main>
    </div>
  );
}
