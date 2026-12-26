# Afiya Assistant — Groq setup

The chat interface is already loaded by `index.html` through `js/chat.js`. The browser calls the separate Cloudflare Worker endpoint:

`https://afiya-chat-api.afyia.workers.dev/chat`

The Worker source is `cloudflare/afiya-chat-worker.js` and uses Groq's OpenAI-compatible Chat Completions API. The selected model is `openai/gpt-oss-20b`.

## Required Cloudflare configuration

In Cloudflare Dashboard → Workers & Pages → select the Worker serving `afiya-chat-api.afyia.workers.dev` → Settings → Variables and Secrets:

1. Add a **Secret** named `GROQ_API_KEY` with the API key generated in Groq Console.
2. Add a plain-text variable named `ALLOWED_ORIGIN` with the exact website origin:
   `https://afyia.afiya-nursing.workers.dev`
   Do not add a trailing slash.
3. Deploy the Worker source from `cloudflare/afiya-chat-worker.js` to that same Worker.

Do not put the Groq API key in `js/chat.js`, `js/data.js`, HTML, or any public repository file.

## Generate a Groq API key

1. Sign in at https://console.groq.com/keys
2. Create an API key and copy it once.
3. Add it to Cloudflare as the `GROQ_API_KEY` Secret. Do not paste it into GitHub or a chat message.

## Test

Open:

`https://afiya-chat-api.afyia.workers.dev/health`

The endpoint should return JSON with `ok: true`, `provider: "groq"`, and `configured: true`. Then open Afiya and send a short Arabic and English test question.

## Safety and privacy

- The Worker accepts only the configured website origin.
- Request size, message length, and conversation history are limited.
- The system prompt restricts the assistant to general health education; it must not diagnose, prescribe, or give individualized medication doses.
- The interface warns users not to share personal or medical identifiers.
- The chat does not read or forward Afiya profile data, health tracker records, medical reports, or Ask a Nurse spreadsheet records.
- The model does not perform web search or provide verified live medical references. Users should consult qualified clinicians for personal medical decisions.
- Groq Free Tier limits apply and can change. A rate-limit response is shown as a temporary usage-limit message.

## Important deployment note

Pushing this repository may deploy the Afiya website if Cloudflare Pages is connected to the GitHub repository. The chat Worker is a separate Cloudflare Worker and must also be deployed/updated independently unless its Git integration is configured for this repository.
