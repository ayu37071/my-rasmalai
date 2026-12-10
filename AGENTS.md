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

## Project rules

- All editable wording (letter, promises, improvements) lives in `src/content/letter.ts` and scrapbook photos in `src/content/photos.ts`; pages only render it — keeps personal content easy to customise without touching layout code.
- The playful NO button's landing spot is chosen by the pure `pickDodgePosition` in `src/lib/dodge.ts` (covered by `src/test/dodge.test.ts`) — it must never cover the YES button or leave the viewport.
- The site is fully static: no backend, database, auth or paid APIs — it must stay free-static-hosting friendly.
- Page-to-page navigation goes through `usePageLeave` (preloads the next page, plays the leave animation, shows `PageVeil`) — keep transitions consistent and instant to load.
- Animations must stay compositor-friendly (transform/opacity only; no animated width/height/background-position/blur on large areas) and every new animated class must be listed in the reduced-motion block in `src/styles.css`.
- GitHub Pages uses native TanStack prerender with `nitro: false` in `github-pages` mode; export preserves and validates the three distinct `dist/client` HTML pages and original assets before emitting static-only `dist`, because Pages cannot run a server or hydrate a duplicated homepage as another route. The normal Lovable preview stays at `/`.
- Portable photo byte sources are kept in `scripts/photo-bytes.mjs` and emitted by the Vite client build; this avoids requiring private CDN access or credentials in GitHub Actions while retaining original photo pointers for preview.
