import { translator } from "@/lib/preferences";
import { absoluteUrl } from "@/lib/site";
import { ShareActions } from "./share-actions";

export async function SharePage({ path, title }: { path: string; title: string }) {
  const t = await translator();
  const url = absoluteUrl(path);
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    [t("Facebook", "ফেসবুক"), "https://www.facebook.com/sharer/sharer.php?u=" + encoded],
    [t("WhatsApp", "হোয়াটসঅ্যাপ"), "https://wa.me/?text=" + encodeURIComponent(title + " " + url)],
    [t("Email", "ইমেইল"), "mailto:?subject=" + text + "&body=" + encoded],
  ];
  const label = t("Share this page", "এই পৃষ্ঠা শেয়ার করুন");

  return (
    <nav aria-label={label} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
      <span className="font-semibold text-forest">{label}</span>
      {links.map(([name, href]) => (
        <a key={name} href={href} className="underline underline-offset-4 hover:text-forest">{name}</a>
      ))}
      <ShareActions key={url} url={url} title={title} labels={{
        share: t("More sharing options", "শেয়ারের আরও উপায়"),
        copy: t("Copy link", "লিংক কপি করুন"),
        copied: t("Link copied", "লিংক কপি হয়েছে"),
        failed: t("Select and copy the link below.", "নিচের লিংকটি নির্বাচন করে কপি করুন।"),
      }} />
    </nav>
  );
}
