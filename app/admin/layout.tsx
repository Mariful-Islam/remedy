import "katex/dist/katex.min.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "Administration", template: "%s | CMS" },
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
