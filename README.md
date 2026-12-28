# Saeed Shadkam — AI Help Center (TensorPass AI Connect demo)

A small, real, runnable demo built for TensorPass's shortlist ask: *build a project with
AI Connect*. It is a Persian/English help-center page for Saeed Shadkam's AI services where
the chat answers on the visitor's own AI account (via AI Wallet) and grounds its answers in
this site's structured data through a local MCP server — no provider API key, no per-answer
cost to the site.

Saeed is an AI engineer in Tehran (remote), freelance AI since March 2026:
Python, PyTorch, NLP, FastAPI. GitHub: https://github.com/karlsefny1

## Architecture

```
Visitor browser
  └─ index.html
       ├─ @tensorpass/aiconnect-elements (jsDelivr) → <aiconnect-chat variant="inline">
       │     system prompt: search FAQ before answering; reply in visitor's language
       └─ MCP client ──► POST /api/mcp ──► server.mjs (Node, @modelcontextprotocol/sdk,
                                            stateless Streamable HTTP, one server per request)
                                              └─ data.mjs: PROFILE / SERVICES / PROJECTS / FAQ
                                                   tools: search_faq, get_services,
                                                          get_projects, get_profile
```

- `index.html` — RTL Persian page with an English toggle (bilingual headings/content),
  services, featured project, and the `<aiconnect-chat>` element.
- `server.mjs` — serves the page and the MCP endpoint at `/api/mcp`.
- `data.mjs` — truthful structured dataset + FAQ search logic (Persian/English token search).
- `data.test.mjs` — tests for the FAQ search logic (`node --test`).

The server/page structure follows TensorPass's official
[`examples/web-components`](https://github.com/tensorpass/aiconnect/tree/main/examples/web-components)
(Apache-2.0). This demo's content and tool logic are original.

## Run it

Requires Node.js 18+.

```bash
npm install
npm test        # FAQ search tests
npm start       # http://localhost:7108  (MCP at http://localhost:7108/api/mcp)
```

Open http://localhost:7108. To chat, install
[AI Wallet](https://chromewebstore.google.com/detail/ai-wallet/gkmgamdkmlidbjfmheeghkcjdofdafge)
and connect an AI account (ChatGPT / Claude / Gemini / OpenRouter / API key), then ask e.g.
«سعید چه خدماتی ارائه می‌دهد؟» or "What is the Persian TTS project?" — the model calls
`search_faq` / `get_projects` on the local MCP server before answering.

Verify the MCP endpoint without a browser:

```bash
curl -s http://localhost:7108/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Site key (needed for production / free answers)

`index.html` carries a placeholder: `data-site-key="tpk_REPLACE_WITH_YOUR_SITE_KEY"`.
A real TensorPass site key is required in production — it enables free answers for visitors
without AI Wallet, Sign-in with TensorPass, Explore listing, and the Claude/ChatGPT connector.
Get one (after signing in to TensorPass) via https://plan.tensorpass.app/sites or:

```bash
npx @tensorpass/aiconnect site-key <your-domain>
```

The key is public (`tpk_...`) and also works on `http://localhost`. Replace the placeholder
with your key before deploying. No key is invented in this repo.

## How this maps to the TensorPass ask

TensorPass shortlisted Saeed and asked him to engage with the project: build with AI Connect,
open an issue/PR, or star [github.com/tensorpass/aiconnect](https://github.com/tensorpass/aiconnect),
then reply with his GitHub username and links. This repo is the "build a project" path:
a bilingual (Persian RTL + English) real-world use case — an AI-services help center whose
chat is grounded via MCP tools — rather than a toy catalog.

## License

Apache-2.0. AI Connect is by TensorPass (github.com/tensorpass/aiconnect), Apache-2.0.
