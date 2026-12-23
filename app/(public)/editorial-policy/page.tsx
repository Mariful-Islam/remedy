import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Editorial policy",
  description:
    "Our standards for responsible wellness content and informed decision-making.",
  alternates: { canonical: "/editorial-policy" },
};
export default function EditorialPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">
        Our editorial approach
      </h1>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-forest">
        <p>
          Root &amp; Remedy is an educational wellness journal. We aim to help
          readers better understand natural approaches, evidence, and the
          questions they may wish to discuss with qualified healthcare
          professionals.
        </p>
        <h2>Evidence and transparency</h2>
        <p>
          Claims about diseases and treatment should be supported by reliable
          sources. We distinguish research findings from speculation and
          traditional practice, and identify genuine professional reviewers when
          one has reviewed an article.
        </p>
        <h2>Safety and limitations</h2>
        <p>
          We do not promise cures or suggest replacing prescribed treatment with
          a natural remedy. Natural ingredients may have risks or interactions.
          Individual care decisions belong with a qualified healthcare
          professional.
        </p>
        <h2>Corrections and updates</h2>
        <p>
          Articles display their publication and update dates. Editors should
          correct inaccuracies and revisit health content as evidence changes.
        </p>
      </div>
    </article>
  );
}
