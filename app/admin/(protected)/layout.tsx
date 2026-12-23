import { requireAdmin } from "@/lib/auth";
import { Sidebar } from "@/components/admin/sidebar";
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-screen bg-[#f4f6f1] lg:flex">
      <Sidebar username={admin.username} />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
          {children}
        </div>
      </main>
    </div>
  );
}
