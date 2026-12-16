# NotionNext Blog Guardrails (`JeromeBlog` / `jerome824.vercel.app`)

These invariants apply whenever modifying the NotionNext blog repository (`D:\ProgramData\Notionnext-website`).

## Identity & Notion Data Precedence
- **Vercel project**: `jeromeblog` (`https://jerome824.vercel.app/`), backed by database `NOTION_PAGE_ID=24788a0257148048ac3cd865023e5b6e`.
- **Site title override**: Keep `lib/db/SiteDataApi.js` prioritizing `NOTION_CONFIG?.TITLE` over `collection.name` so `CONFIG-TABLE` `TITLE=JeromeBlog` consistently drives `<title>`, `Logo`, `Hero`, `SideBar`, and `Footer`.
- **Theme, brand lockup & toggles**: Preserve editorial `matery` theme (`#FAF7F2` / `#461D6E` / `#FDB927` light, `#0E0D12` / `#16141C` / `#C49BF2` / `#EAB949` dark), reactive `JL v6` SVG in `themes/matery/components/Logo.js` (`w-8 h-8`, `#552583`/`#B87B00` on light scrolled bar and `#C49BF2`/`#FDB927` on transparent/dark bars) + `Permanent Marker` / `Oswald` wordmark, `LangSwitcher.js` unified `CN` / `EN` label, `blog.config.js` `?v=3` adaptive favicons (`public/favicon.{svg,ico,png}` + PWA icons), `WIDGET_PET=false`, `ENABLE_RSS=false`, and `COMMENT_HIDE_SINGLE_TAB=true`. Keep cross-site `Footer` `Portfolio ↗` pointed at `https://jeromelau.vercel.app/`.
- **Zero-reload homepage horizontal shelf**: Keep `pages/index.js` passing `allHomePosts = cleanPostSummaries(allPublishedPosts)` to `themes/matery/components/BlogPostListPage.js` (`HorizontalPostShelf`, 2-row desktop / 1-row mobile 60fps draggable scrollbar) with `disableAos` enabled on `BlogPostCard` inside the horizontal track so off-screen horizontal cards never remain trapped at `opacity: 0`. Keep `PaginationSimple.js` intact for paginated/category/tag sub-routes.

## API Security, CORS & Vercel Quota Protection
- **No wildcard CORS**: `/api/posts` and `/api/notion-comments` must enforce `isAllowedPostsOrigin` (`lib/api/postsSecurity.js`) returning `403` on disallowed `Origin` headers. Whenever the personal site or blog changes its Vercel project name or custom domain, immediately update `EXACT_ALLOWED_ORIGINS` and `PREVIEW_ORIGIN_RE` (currently includes `.vercel.app` origins plus `jeromelau.loc.cc`, `www.jeromelau.loc.cc`, and `blog.jeromelau.loc.cc`).
- **CDN cache discipline**: Keep `normalizePostsLimit` snapping `/api/posts` queries to `6` or `200` with `Cache-Control` / `CDN-Cache-Control` (`s-maxage=600, stale-while-revalidate=3600`); keep `GET /api/notion-comments` cached (`s-maxage=120`) and `POST` explicitly `Cache-Control: private, no-store`.

## Contacts, ShareBar & Built-in NotionComments
- Keep `lib/plugins/mailEncrypt.js` (`resolveContactEmail`) supporting both plaintext and encoded emails.
- Keep `ShareButtons.js` and `conf/post.config.js` limited to Font Awesome-verified platforms (10 buttons including Discord inline copy + checkmark feedback; never re-add missing SVG icons like `csdn`/`juejin`).
- Keep `pages/api/notion-comments.js` gracefully degrading on missing `NOTION_TOKEN` (`GET` returns `200 []` with `X-Comments-Configured: false`; `POST` returns `503`) and enforcing `NOTION_COMMENT_REQUIRE_APPROVAL=true`. Never commit `NOTION_TOKEN` or real secrets to git.

## Visual Design System
- Follow `DESIGN.md` (v1.0) as the visual source of truth alongside `personal_website/DESIGN.md`. Use `brand-*` semantic colors from `tailwind.config.js` and CSS variables in `themes/matery/style.js` rather than hardcoding `#461D6E`, `#FDB927`, `#989284`, or `hexo-black-gray` inside `themes/matery` components; keep `lib/utils/font.js` `mono` mapped to `JetBrains Mono` and `conf/themeColorPalette.js` `BG_DARK` at `#0E0D12`.
