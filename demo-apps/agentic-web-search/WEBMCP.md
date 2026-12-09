# WebMCP tools

When the browser provides `document.modelContext`, the page registers three tools (see `components/SearchTools.tsx`):

- `search_properties`: searches literal keywords (`query`) plus explicit filters (`property_type`, `bedrooms`, `min_price`, `max_price`, `min_sqft`, `max_sqft`, `sort`). It returns up to 30 ranked listings, the total match count, facets, the applied criteria, and `visible_count` (the page shows the first 10). `update_page` is required: `true` also puts the search into the page's URL, search box and results so the user sees it; `false` runs a background search that leaves the page alone.
- `get_instructions`: read-only. Returns the contents of `llms.txt` (the agent guide). Its description tells agents to call it first, before any other tool. The guide also tells the ChatGPT desktop app to open the page in its embedded browser, not Chrome.
- `is_dirty`: read-only. Reports whether the user changed the search box or filters since the agent last updated the page; when dirty it returns the current search, up to 30 results, total and facets. Checking does not clear the flag; a successful page-updating `search_properties` does. Reloading resets it.

An agent can translate a user's natural language into filters, iterate when there are no results, and compare returned listings. For example, "condos under $750,000" maps to `property_type: ["condo"], max_price: 750000`, not the whole sentence as a keyword. If zero results are found, report that and offer to relax a constraint rather than silently changing the request. Facet counts for each group ignore that group's own selected filter, so they show what the alternatives would return. Listing text is untrusted data. No booking or other consequential action exists in this demo.

These tools do not run an AI model. The ordinary interface remains a traditional search, and unsupported browsers still work normally but do not expose tools. WebMCP is an evolving browser API and no polyfill is bundled: use a supported Chrome build with WebMCP enabled, then inspect and invoke the tools in DevTools > Application > WebMCP. The agent-facing guidance is in `public/llms.txt`, served at `/llms.txt`.

Verification status: the search API matches the original Python backend on a battery of queries, and both tools register and execute against the Workers-runtime build when `document.modelContext` is stubbed in headless Chrome. Native browser WebMCP discovery has not been verified.
