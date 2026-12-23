import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";
const prisma = new PrismaClient();

const rootTopics = [
  [
    "Natural wellness",
    "natural-wellness",
    "Explore natural approaches to wellbeing with curiosity and caution.",
  ],
  [
    "Recovery & care",
    "recovery-care",
    "Educational articles about informed care and recovery conversations.",
  ],
  [
    "Everyday wellbeing",
    "everyday-wellbeing",
    "Explore everyday routines and questions related to wellbeing.",
  ],
  [
    "Mind & rest",
    "mind-rest",
    "Reading about rest, reflection and thoughtful daily habits.",
  ],
  [
    "Food & nutrition",
    "food-nutrition",
    "Learn how to ask careful questions about food and nutrition information.",
  ],
  [
    "Health literacy",
    "health-literacy",
    "Recognize misleading claims and learn to evaluate health information.",
  ],
] as const;
const demoArticles = [
  {
    title: "How to read wellness claims with confidence",
    slug: "read-wellness-claims",
    category: "health-literacy",
    excerpt:
      "A straightforward editorial guide to assessing the claims you encounter in wellness articles, product descriptions and social media.",
    html: "<h2>Start with the source</h2><p>When you encounter a claim, ask who published it and whether the author provides enough information for you to understand where it came from.</p><h2>Look for context</h2><p>Separate a personal experience from evidence that could apply more broadly. A useful article should explain its limitations rather than make universal promises.</p><h2>Keep good questions close</h2><ul><li>What does this claim actually say?</li><li>Is the original source accessible?</li><li>What uncertainty is acknowledged?</li></ul><p>Use these questions as a starting point for a conversation with a qualified healthcare professional when the topic concerns your own care.</p>",
    keyword: "Health literacy",
    cover: "/images/wellness-hero.webp",
    alt: "Botanicals and a ceramic cup of tea",
  },
  {
    title: "Create a useful list of questions for your care team",
    slug: "questions-for-your-care-team",
    category: "recovery-care",
    excerpt:
      "Organize the questions that matter to you before discussing your wellbeing with your healthcare professionals.",
    html: "<h2>Write down what you want to understand</h2><p>A short, organized list can help you focus on the topics you want to discuss during your appointment.</p><h2>Make room for follow-up</h2><p>Consider leaving space to record answers and questions you think of during the conversation. Ask where you can find further information about the topics you discussed.</p><h2>Keep the conversation open</h2><p>Share the information you have been reading and ask how it relates to your individual circumstances. This article is a communication guide, not a treatment plan.</p>",
    keyword: "Informed care",
    cover: null,
    alt: null,
  },
  {
    title: "Build your own thoughtful wellness reading list",
    slug: "thoughtful-wellness-reading-list",
    category: "natural-wellness",
    excerpt:
      "A practical way to collect useful articles, review notes, and keep track of the information you want to revisit.",
    html: "<h2>Choose topics that matter to you</h2><p>Start with a few broad themes, then organize your reading into questions and interests. A simple notebook or bookmarks folder can work well.</p><h2>Keep track of what is known</h2><p>For each piece, note the publication date, author and links to any original sources. If a claim is not well supported, note the uncertainty instead of treating it as a fact.</p><h2>Review thoughtfully</h2><p>Revisit your saved material over time. When a question involves health decisions, discuss it with your care team rather than treating an article as individual advice.</p>",
    keyword: "Wellness education",
    cover: null,
    alt: null,
  },
];

async function main() {
  const username = (process.env.ADMIN_USERNAME || "saad").trim().toLowerCase();
  const password = process.env.ADMIN_INITIAL_PASSWORD || "";
  const existing = await prisma.admin.findUnique({ where: { username } });
  if (!existing || process.env.RESET_ADMIN_PASSWORD === "true") {
    if (password.length < 8)
      throw new Error(
        "Set ADMIN_INITIAL_PASSWORD in .env (minimum 8 characters).",
      );
    const passwordHash = hashPassword(password);
    if (existing) {
      await prisma.$transaction([
        prisma.admin.update({
          where: { id: existing.id },
          data: { passwordHash },
        }),
        prisma.session.deleteMany({ where: { adminId: existing.id } }),
      ]);
    } else await prisma.admin.create({ data: { username, passwordHash } });
  }
  console.log("Admin account ready:", username);
  for (const [name, slug, description] of rootTopics)
    await prisma.category.upsert({
      where: { slug },
      create: { name, slug, description },
      update: {},
    });
  const wellness = await prisma.category.findUniqueOrThrow({
    where: { slug: "natural-wellness" },
  });
  const botanicals = await prisma.category.upsert({
    where: { slug: "botanicals" },
    create: {
      name: "Botanicals",
      slug: "botanicals",
      description: "Questions about plant-based wellness information.",
      parentId: wellness.id,
    },
    update: {},
  });
  await prisma.category.upsert({
    where: { slug: "herbal-literacy" },
    create: {
      name: "Herbal literacy",
      slug: "herbal-literacy",
      description: "Learn to evaluate information about herbs.",
      parentId: botanicals.id,
    },
    update: {},
  });
  const recovery = await prisma.category.findUniqueOrThrow({
    where: { slug: "recovery-care" },
  });
  const conditions = await prisma.category.upsert({
    where: { slug: "health-conditions" },
    create: {
      name: "Health conditions",
      slug: "health-conditions",
      description:
        "Educational reading about health conditions and informed care.",
      parentId: recovery.id,
    },
    update: {},
  });
  for (const [name, slug] of [
    ["Digestive health", "digestive-health"],
    ["Skin health", "skin-health"],
    ["Respiratory health", "respiratory-health"],
  ]) {
    await prisma.category.upsert({
      where: { slug },
      create: {
        name,
        slug,
        parentId: conditions.id,
        description:
          "Explore responsible health information and questions for your care team.",
      },
      update: {},
    });
  }
  if (process.env.SEED_DEMO_CONTENT === "true") {
    for (const [i, article] of demoArticles.entries()) {
      const category = await prisma.category.findUniqueOrThrow({
        where: { slug: article.category },
      });
      const tagSlug = article.keyword.toLowerCase().replace(/ /g, "-");
      const keyword = await prisma.keyword.upsert({
        where: { slug: tagSlug },
        create: { slug: tagSlug, name: article.keyword },
        update: {},
      });
      await prisma.post.upsert({
        where: { slug: article.slug },
        update: {},
        create: {
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          contentHtml: article.html,
          metaTitle: article.title,
          metaDescription: article.excerpt,
          status: "PUBLISHED",
          featured: true,
          authorName: "Editorial team",
          categoryId: category.id,
          coverImage: article.cover,
          coverAlt: article.alt,
          publishedAt: new Date(Date.now() - i * 86400000),
          keywords: { connect: { id: keyword.id } },
        },
      });
    }
  }
  console.log("Seed complete.");
}
main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
