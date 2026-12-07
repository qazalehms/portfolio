<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project Architecture

- **Bilingual RTL/LTR switching:** `LanguageProvider` (`src/lib/i18n.tsx`) manages `en` (LTR) and `fa` (RTL) state hydrated client-side in `useEffect` to prevent SSR mismatches, syncing `document.documentElement.dir` and `lang` while all copy lives as typed bilingual objects in `src/data/`.
- **Self-contained static media for GitHub export:** Portfolio project images (`public/portfolio/`) and downloadable EN/FA resume PDFs (`public/cv/`) are stored locally under `public/` so the exported GitHub ZIP builds and deploys identically on any static host without external asset pointers.
- **Decorative interactions:** Keep typing and cursor effects in isolated client-effect components with cleanup, reduced-motion support, and stable text dimensions to avoid SSR mismatches and layout shifts.
- **Project image previews:** Project detail pages share a compact cover preview and the design-system dialog for cover/gallery enlargement; viewport-bounded images and dialog focus management keep previews usable on phones and keyboards.
- **Project versions:** Keep related designs in an optional typed `versions` list on their parent project and render them before project navigation, so each version has its own cover, gallery and live link without creating duplicate projects.
- **Numeric plus direction:** Normalize and isolate signed numeric labels with the shared Unicode helper when rendering bilingual copy, so RTL paragraphs cannot reverse the intended plus placement.
- **Persistent navigation layout:** Keep header navigation expanded with wrapping links on narrow screens, so all sections remain reachable while the shared sticky header stays visible.
- **GitHub Pages static build:** `bun run build:github-pages` sets `GITHUB_PAGES=true`, which makes `vite.config.ts` drop Nitro, prerender every route and build under the repository sub-path; without the flag the build stays the normal Lovable one, so the preview keeps working from `/`. Output is `dist/client`.
- **Base-aware paths:** Every root-relative public file or plain `<a>` link goes through `withBase()` from `src/lib/base-path.ts`, and the router basepath/trailing-slash mode derive from the same module, because the site runs at `/` in Lovable and under a sub-path on GitHub Pages.
- **Prerender list:** A new page or project slug must be added to `GITHUB_PAGES_ROUTES` in `vite.config.ts` (enforced by `src/test/github-pages.test.ts`), since link crawling is off and unlisted pages would only work through the `404.html` fallback.
- **404 fallback is the app shell:** `scripts/github-pages-postbuild.ts` renders `404.html` as the content-free shell rather than copying `index.html`, because hydrating the home page's HTML on another URL mismatches.
