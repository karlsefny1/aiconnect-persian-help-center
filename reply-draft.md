# DRAFT — do not send without Saeed's approval

To: hello@tensorpass.app
Subject: Re: Your TensorPass application is shortlisted

Hi Ilan,

Thank you for shortlisting me. I built a project with AI Connect:

**Saeed Shadkam — AI Help Center** — a Persian (RTL) / English help-center page for my AI
services. The chat uses `@tensorpass/aiconnect-elements` and answers on the visitor's own AI
account, grounded in my services, projects and FAQ through a local MCP server
(`search_faq`, `get_services`, `get_projects`, `get_profile`, built with
`@modelcontextprotocol/sdk`). The system prompt instructs the model to search the FAQ before
answering and to reply in the visitor's language, so Persian questions get Persian answers
from real data instead of guesses.

- GitHub username: karlsefny1 (https://github.com/karlsefny1)
- Demo repo: [PLACEHOLDER — paste GitHub repo link after pushing]
- Also starred: https://github.com/tensorpass/aiconnect [confirm before sending]

Run it with `npm install && npm start`, then open http://localhost:7108.
One note: the page carries a placeholder site key — I'll add a real `tpk_` key when deploying
it on my own domain, since free answers for visitors without AI Wallet need it.

Happy to walk through the code or adapt it — e.g. a Persian-language example for the
AI Connect examples folder, if that's useful for the roadmap.

Best,
Saeed Shadkam
AI Engineer, Tehran (remote) · Python / PyTorch / NLP / FastAPI
