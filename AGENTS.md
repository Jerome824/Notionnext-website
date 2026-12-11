# NotionNext Blog Guardrails (`JeromeBlog` / `jerome824.vercel.app`)

These invariants apply whenever modifying the NotionNext blog repository (`D:\ProgramData\Notionnext-website`).

## Identity & Notion Data Precedence
- **Vercel project**: `jeromeblog` (`https://jerome824.vercel.app/`), backed by database `NOTION_PAGE_ID=24788a0257148048ac3cd865023e5b6e`.
- **Site title override**: Keep `lib/db/SiteDataApi.js` prioritizing `NOTION_CONFIG?.TITLE` over `collection.name` so `CONFIG-TABLE` `TITLE=JeromeBlog` consistently drives `<title>`, `Logo`, `Hero`, `SideBar`, and `Footer`.
- **Theme & toggles**: Preserve editorial `matery` theme (`#FAF7F2` / `#461D6E` / `#FDB927`), `WIDGET_PET=false`, `ENABLE_RSS=false` (hiding floating `SocialButton` RSS entry), and single-tab hiding (`COMMENT_HIDE_SINGLE_TAB=true`). Keep cross-site `Footer` `Portfolio ↗` pointed at `https://jeromelau.vercel.app/`.

## API Security, CORS & Vercel Quota Protection
- **No wildcard CORS**: `/api/posts` and `/api/notion-comments` must enforce `isAllowedPostsOrigin` (`lib/api/postsSecurity.js`) returning `403` on disallowed `Origin` headers. Whenever the personal site or blog changes its Vercel project name or custom domain, immediately update `EXACT_ALLOWED_ORIGINS` and `PREVIEW_ORIGIN_RE`.
- **CDN cache discipline**: Keep `normalizePostsLimit` snapping `/api/posts` queries to `6` or `200` with `Cache-Control` / `CDN-Cache-Control` (`s-maxage=600, stale-while-revalidate=3600`); keep `GET /api/notion-comments` cached (`s-maxage=120`) and `POST` explicitly `Cache-Control: private, no-store`.

## Contacts, ShareBar & Built-in NotionComments
- Keep `lib/plugins/mailEncrypt.js` (`resolveContactEmail`) supporting both plaintext and encoded emails.
- Keep `ShareButtons.js` and `conf/post.config.js` limited to Font Awesome-verified platforms (10 buttons including Discord inline copy + checkmark feedback; never re-add missing SVG icons like `csdn`/`juejin`).
- Keep `pages/api/notion-comments.js` gracefully degrading on missing `NOTION_TOKEN` (`GET` returns `200 []` with `X-Comments-Configured: false`; `POST` returns `503`) and enforcing `NOTION_COMMENT_REQUIRE_APPROVAL=true`. Never commit `NOTION_TOKEN` or real secrets to git.

## Visual Design System
- Follow `DESIGN.md` as the visual source of truth alongside `personal_website/DESIGN.md`. Use `brand-*` semantic colors from `tailwind.config.js` and CSS variables in `themes/matery/style.js` rather than hardcoding `#461D6E`, `#FDB927`, `#989284`, or `hexo-black-gray` inside `themes/matery` components; keep `lib/utils/font.js` `mono` mapped to `JetBrains Mono`.
