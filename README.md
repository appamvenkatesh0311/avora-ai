# AvoraAI — Voice Call Agent

**Every call answered. Every language understood.**

AvoraAI is a plug-and-play AI voice call agent for any business: no language barriers,
simple setup, high quality on every call. Built by [Appam Venkatesh](https://appam-venkatesh.netlify.app/),
Senior Full-Stack Developer (React / React Native / Node.js / TypeScript, WebRTC & real-time systems).

## What it does

- **No language barriers** — auto-detects the caller's language and replies in the same
  language, including natural code-switching (Telugu–English, Hindi–English, Tamil–English).
  If the caller switches mid-call, AvoraAI switches with them.
- **Plug and play** — a business adds services, prices, timings and FAQs once, connects a
  phone number or website widget, and the agent is live. No code for the owner;
  one embed snippet, REST API and webhooks for developers.
- **Actions, not just talk** — books/reschedules appointments, captures leads, answers from
  the business knowledge pack only (never invents prices), confirms by SMS/WhatsApp,
  and hands over to a human with a full transcript + summary when unsure.
- **Dashboard** — calls, transcripts, summaries, outcomes, leads/appointments, language split.

## Use-case packs

Clinics & hospitals · Real estate · Coaching & education · Salons & restaurants ·
E-commerce support · Sales follow-ups and lead qualification

## How it plugs in

```html
<script src="https://your-avoraai-host/widget/avora-widget.js"
        data-avora-agent="YOUR_AGENT_ID"
        data-avora-api="https://your-avoraai-host/api"></script>
```

See [`widget/avora-widget.js`](widget/avora-widget.js) for the embeddable web-voice widget,
[`examples/`](examples/) for API and webhook payloads, and
[`docs/BREAKDOWN.md`](docs/BREAKDOWN.md) for the full end-to-end breakdown and architecture.

## Architecture (production)

- Frontend: React + TypeScript (landing, dashboard, embeddable widget); React Native owner app later
- Backend: Node.js + Express + TypeScript; Socket.io/WebRTC for web voice; telephony webhooks for phone calls
- AI pipeline: streaming speech-to-text → language ID → LLM + business knowledge pack (RAG) + tools
  (book, capture lead, human handoff) → streaming text-to-speech, with barge-in handling
- Data: MySQL/MongoDB for businesses, agents, calls, transcripts, leads; Redis for sessions/cache/rate limits
- Infra: Docker, Nginx, AWS EC2, Cloudflare; per-business data isolation

## Status

Phase 1 (live demo): landing page, multilingual web voice demo with six business packs,
plug-and-play setup flow, and call dashboard.
Phase 2 (per client): real phone number via telephony provider, WhatsApp/SMS confirmations,
calendar/CRM integrations, outbound follow-ups with consent.

## Author

Appam Venkatesh — Hyderabad, India
Portfolio: https://appam-venkatesh.netlify.app/ · GitHub: https://github.com/appamvenkatesh0311
