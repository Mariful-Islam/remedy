import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name + " | A more informed approach to wellness",
    template: "%s | " + SITE.name,
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#163d30",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-cream font-sans text-ink antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
