# Agentic web search (WebMCP demo)

A fake real-estate search app used as the live demo for the "agentic web" blog post. It is a plain keyword + faceted search over **mock listings**: no AI model, no API keys, no environment variables, no database.

What makes it a demo: when the browser exposes `document.modelContext` (WebMCP), the page registers three tools, `get_instructions`, `search_properties` and `is_dirty`, so an agent can drive the same search the human sees. See [WEBMCP.md](WEBMCP.md) and [`public/llms.txt`](public/llms.txt).

It is a single Next.js app (App Router) deployed to Cloudflare Workers with the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare):

- `app/` and `components/` are the UI (React client components).
- `app/api/search/route.ts` is the search endpoint (`GET /api/search`), served by the same Worker as the page.
- `lib/search/` holds the search logic (validation, scoring, filtering, facets, sorting) and the mock inventory (`mock-properties.json`).
- `public/` holds the listing images and `llms.txt`, served as static assets.

The search logic is a TypeScript port of the original FastAPI backend; responses were verified to have the same JSON content (see "Mock data" below for the deliberate difference).

## Run locally (Next.js dev server)

```sh
npm install
npm run dev
```

Open http://localhost:3000/webmcp-home-search (use `npm run dev -- -p 3010` for another port).

## Preview on the Workers runtime

This builds with OpenNext and serves the result with `wrangler dev` (workerd), which is the closest thing to production:

```sh
npm run preview
# or on another port:
npx opennextjs-cloudflare build && npx opennextjs-cloudflare preview --port 8790
```

Then try `http://localhost:8787/webmcp-home-search`, `/webmcp-home-search/llms.txt` and `/webmcp-home-search/api/search?q=condo&property_type=condo&bedrooms=4,5&sort=price_asc`.

## Deploy to Cloudflare

Prerequisites: a Cloudflare account that owns the `arcturus-labs.com` zone (DNS is already on Cloudflare), and Node.js 22.12+ (required by Wrangler 4).

```sh
cd demo-apps/agentic-web-search
npm install
npx wrangler login        # opens a browser; one-time
npm run deploy            # opennextjs-cloudflare build && opennextjs-cloudflare deploy
```

`wrangler.jsonc` declares a path route for `demos.arcturus-labs.com/webmcp-home-search*`. The hostname needs a proxied Cloudflare DNS record; if there is no origin, use a proxied AAAA record pointing to `100::`. Each additional demo can use its own Worker and path route.

To check what is logged in: `npx wrangler whoami`. To remove the deployment: `npx wrangler delete`.

## Configuration

- `wrangler.jsonc`: Worker name, `nodejs_compat` flag, compatibility date, static assets binding (`.open-next/assets`), custom domain route.
- `open-next.config.ts`: default OpenNext-for-Cloudflare config (no caching layer; nothing in this app needs one).
- `next.config.js`: configures `/webmcp-home-search` as the base path for local and deployed use. The frontend calls the same-origin API under that prefix.

Generated directories (`.next/`, `.open-next/`, `.wrangler/`, `node_modules/`) are git-ignored by this directory's `.gitignore`.

## Mock data

The inventory was originally generated at backend start-up with `random` and with listing dates relative to "now". It is now a fixed snapshot of 503 listings in `lib/search/mock-properties.json`. Each listing stores `days_ago`; `listing_date` is computed per request from today's UTC date, so listings still look freshly listed and the `newest` sort keeps working. To change the inventory, edit that JSON file.

## Versions

Next.js 15.5.29 and React 19 (the original app used Next 14.2 / React 18). `@opennextjs/cloudflare` requires Next `>=15.5.29 <16` or `>=16.4.5`, and the App Router needs React 19 from Next 15 onward.
