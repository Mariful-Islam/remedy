# Root & Remedy — Next.js health & wellness CMS

A component-based, mobile-responsive blogging application built with **Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, Prisma 6 and PostgreSQL**. Uses Lucide React, React Icons, TipTap, Mermaid, KaTeX. Own UI styling is Tailwind-only; KaTeX includes its required library stylesheet.

## Quick start

Requirements: Node.js 20.19+ (LTS recommended), npm, PostgreSQL 16+ and a persistent writable directory for uploaded images. No proprietary hosting is required.

1. Extract the archive and open the project directory.
2. Install pinned dependencies:

   ```bash
   npm ci
   cp .env.example .env
   ```

3. Edit `.env`:
   - Set `DATABASE_URL` to your PostgreSQL database connection string. Encode special characters in the database password when putting it in a URL.
   - Set `NEXT_PUBLIC_SITE_URL` to your actual site origin, without a path (e.g. `https://yourdomain.com`). For local testing use `http://localhost:3000`.
   - Set `ADMIN_USERNAME="saad"`.
   - Set `ADMIN_INITIAL_PASSWORD` to the exact initial password you requested in the conversation. The project intentionally does **not** contain a plaintext admin password or a forced default password.
   - Keep `RESET_ADMIN_PASSWORD="false"` for normal operation.
   - `SEED_DEMO_CONTENT="true"` inserts three example editorial articles and a sample category tree. Set it to false for a clean article library.
   - `UPLOAD_DIR` specifies your persistent upload directory. On a VPS, prefer an absolute path outside the release directory.

   If needed, use the included local database service:

   ```bash
   # Set a strong POSTGRES_PASSWORD and corresponding DATABASE_URL in .env first
   docker compose up -d postgres
   ```

   Or create the PostgreSQL user/database through your hosting provider or aaPanel and use that connection information.

4. Apply the committed initial migration and seed the database:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. Run locally:

   ```bash
   npm run dev
   ```

   - Public site: http://localhost:3000/
   - Admin panel: http://localhost:3000/admin
   - Sign in with username `saad` and the password you supplied in `.env`.

   The seed hashes the initial password using scrypt and a random salt, then stores the hash in PostgreSQL. After first initialization, remove ADMIN_INITIAL_PASSWORD from .env. For a deliberate password reset, set it to a new strong password and set RESET_ADMIN_PASSWORD=true temporarily, run db:seed, then clear the password and reset the flag. Existing sessions are revoked. Do not commit .env.

## Production deployment (VPS / aaPanel)

1. Install Node.js LTS and PostgreSQL, create a dedicated unprivileged database user and database, and configure .env securely.
2. Use HTTPS and set NEXT_PUBLIC_SITE_URL to the HTTPS origin **before building**. Ensure the reverse proxy preserves the expected host/origin; set the upload request size limit (e.g. Nginx `client_max_body_size 10M;`).
3. Run:

   ```bash
   npm ci
   npm run db:migrate
   npm run db:seed  # first installation only; seed is idempotent
   npm run typecheck
   npm run build
   npm start
   ```

   Under PM2, you can start the production server:

   ```bash
   pm2 start npm --name root-and-remedy -- start
   pm2 save
   ```

   Configure your domain's reverse proxy to port 3000 and enable HTTPS. Limit database access to trusted hosts, and restrict upload directory permissions to the application user. Apply regular dependency/security updates. Back up the PostgreSQL database and upload directory together.

## Vercel with Prisma Postgres

Connect the Prisma Postgres database to the Vercel project and enable the integration variables for the deployment environment you use. When `DATABASE_URL` is unset, the app checks `DATABASE_URL_POOLED`, `DATABASE_URL_POSTGRES_URL`, and `DATABASE_URL_PRISMA_DATABASE_URL` in that order. Redeploy after changing environment variables.

For `npm run db:migrate`, set `DATABASE_URL` to the direct PostgreSQL connection string (`DATABASE_URL_POSTGRES_URL` in the integration). The Prisma schema and seed command use `DATABASE_URL` directly.

## CMS capabilities

- Create, edit, delete, publish or retain drafts; featured articles; author, real reviewer and references.
- Categories have up to 3 levels, validated server-side against cycles and depth violations, including on move; categories in use cannot be deleted.
- Searchable keyword multi-select; existing or new keywords, dedicated management page.
- Cover image upload (JPEG, PNG, WebP, 8MB max), optimized to WebP, or URL; alt text required on cover images.
- Advanced TipTap editor with undo/redo, headings, bold/italic/underline/strike, inline code/code blocks, font family/size, colors and highlights, text alignment, bullet/numbered/task lists, quote, links, images, rules, subscript/superscript, table insertion and row/column/header/merge controls. Mermaid block supports flowcharts and Mermaid's other diagram syntax; LaTeX blocks render via KaTeX. Both preserve source and live previews.
- HTML clipboard styles supported through schema-based paste and normalized common font markup: text styling, basic block styles, rich lists, links and HTML tables. It cannot reproduce every proprietary Word/Google Docs layout, CSS class, floating object, or unsupported equation/image format pixel-for-pixel. Use Mermaid or LaTeX blocks for editable technical diagrams/math. Images from local files can be uploaded via the image button.
- Server-side sanitization on save and display. Editor JSON preserves editable document structure; HTML powers server-rendered public article content.
- Database-backed admin sessions, hashed random session tokens, HTTP-only cookies, authentication checks on mutations, login attempt throttling and server-side validation. Install a TLS certificate for production; rotate the supplied initial password. Use a reverse proxy that overwrites forwarded IP headers for reliable throttling. For a large deployment, add edge-level rate limiting and object storage.

## Technical SEO

Server-rendered public pages, readable slugs, canonical URLs, page-specific metadata, Open Graph/Twitter cards, BlogPosting and BreadcrumbList JSON-LD, dynamic XML sitemap, robots rules, RSS, published-only queries, search result noindex, admin noindex metadata, image alt fields, hierarchical category links, keyword archives, related articles, date and source attribution. SEO fields are editable in the CMS with a live search preview. No ranking or rich-result eligibility is guaranteed.

Health content requires particular editorial care. The example articles are educational, not disease-treatment guidance. Before publishing, use evidence-based sources, appropriate qualified review, genuine attribution and reasonable limitations. Avoid unsupported cure claims or advice to stop prescribed treatment. The application does not fact-check drafts automatically.

## Folder structure

```text
app/
  (public)/              Public routes & article, category, keyword pages
  admin/
    login/               Sign-in and server action
    (protected)/         Authenticated dashboard and CRUD routes/actions
  api/admin/upload/      Authenticated validated image upload
  media/[filename]/      Optimized public image delivery
  feed.xml/              RSS
  robots.ts
  sitemap.ts
components/
  admin/                 Forms, navigation, keyword search, dashboard UI
  editor/                TipTap, toolbar, clipboard support, custom rich blocks
  public/                Header, footer, hero, article cards and article renderer
  ui/                    Reusable inputs, selects, buttons, logo and styling tokens
lib/                     Database, auth, validation, content querying, SEO utilities
prisma/
  schema.prisma          PostgreSQL models
  migrations/            Committed deployable migration
  seed.ts                Admin and optional editorial seed content
public/images/           Original generated editorial photography
```

## Operational notes

- Upload storage is local persistent filesystem, suitable for a single Node.js VPS. For horizontally scaled hosting, replace the upload adapter with shared object storage and a CDN.
- Changing a published slug does not automatically create a redirect. Keep published slugs stable, or add a redirect at your proxy when changing one.
- No third-party analytics, advertising trackers, medical claim verification or fake reviewer identities are included.
- The site name, colors, initial educational examples and botanical photography are chosen as a starting brand identity; customize `lib/site.ts`, logo, UI copy and Tailwind theme as needed.

## Verification commands

```bash
npm run typecheck
npm test
npm run build
```

The included tests cover URL normalization, rich-content sanitization and password hashing. Before launch, test the site's interactive editor in the actual browsers your users use, particularly clipboard fidelity from Word and Google Docs, Mermaid diagram previews, and touch/table editing.
