# AvoraAI — Voice Call Agent

**Working name:** AvoraAI (announced by Appam, 28 December 2026)
**One line:** A plug-and-play AI voice call agent for any business — no language barriers, simple to set up, high quality on every call.

**Tagline options**
1. Every call answered. Every language understood.
2. Plug in. Start talking. In any language.
3. Your business, answering in every language.

## The promise

- **No language barriers:** auto-detects the caller's language and replies in the same language, including natural code-switching (Telugu–English, Hindi–English, Tamil–English). If the caller switches mid-call, AvoraAI switches with them.
- **Plug and play:** a business adds its details, services, prices, timings and FAQs once, connects a phone number or website widget, and the agent is live. No code for the business owner; one embed snippet / API key / webhook for developers.
- **High quality for any work:** natural voice, fast replies, handles interruptions, confirms details before booking, never invents prices or promises, and hands over to a human cleanly when unsure.

## Who it serves (same module, different packs)

- Clinics & hospitals — appointments, reminders, rescheduling, report-ready calls
- Real estate — lead qualification, site-visit booking, follow-ups
- Coaching & education — enquiry calls, demo-class booking, fee FAQs
- Salons, restaurants, services — bookings, orders, timings, offers
- E-commerce & support — order status, returns, first-line support
- Sales teams — outbound follow-ups, qualification, meeting booking (with consent)

## Core module (MVP)

1. **Inbound + outbound calls** on a business number; website "Talk to us" voice widget for demo.
2. **Multilingual conversation** — language auto-detect, same-language reply, code-switch handling.
3. **Knowledge pack** — business uploads/pastes services, prices, FAQs, policies; answers only from that pack (RAG), says "I'll connect you to the team" instead of guessing.
4. **Actions, not just talk** — book/reschedule/cancel appointments, capture leads, take orders/requests, send confirmation by SMS/WhatsApp/email.
5. **Human handoff** — transfer or callback request with full transcript + summary, so nobody repeats themselves.
6. **Dashboard** — call list, recordings (with consent notice), transcripts, summaries, outcomes, language split, missed-call recovery.
7. **Integrations** — webhooks + REST API first; Google Calendar/Sheets, CRM and WhatsApp next.

## Quality bar

- First response feels instant; no long silences, no robotic reading.
- Barge-in: caller can interrupt naturally.
- Confirms names, numbers, dates and amounts by repeating them back.
- Guardrails: no invented prices, medical/legal/financial advice limits, consent + recording disclosure, opt-out honoured on outbound.
- Every call ends with a clear outcome: booked, lead captured, question answered, or human handoff.

## How it plugs in

- **For businesses:** sign up → fill business pack → connect number → go live. Target: under 30 minutes.
- **For developers:** `<script>` widget for web voice, REST API to start calls, webhooks for outcomes (`call.completed`, `lead.captured`, `appointment.booked`).
- **For agencies/partners:** white-label pack per client, one dashboard for all clients.

## Build plan (Appam's stack, zero-cost first)

- Frontend: React + TypeScript dashboard and widget; React Native later for owner app.
- Backend: Node.js + Express + TypeScript, Socket.io/WebRTC for web voice, telephony provider for phone calls when a client pays.
- Data: MySQL/MongoDB for calls/leads, Redis for sessions/cache/rate limits.
- AI layer: streaming speech-to-text → LLM with business knowledge pack + tools → streaming text-to-speech, with language detection per turn.
- Demo first (web voice, no phone number cost), paid phone deployment per client after.

## Demo script (2 minutes)

1. Caller speaks Telugu: asks clinic timings → answered in Telugu.
2. Switches to English mid-call: books appointment → confirmed, SMS sent.
3. Asks something outside the knowledge pack → clean human handoff with summary.
4. Dashboard shows transcript, summary, language split, outcome.

## Sellable packages (proposed, to confirm)

- **Starter setup sprint:** one use case (e.g. appointments), knowledge pack, web widget + number setup, dashboard, handover.
- **Growth:** multiple packs/languages, CRM/WhatsApp integration, outbound follow-ups.
- **Partner/agency:** white-label, multi-client dashboard, revenue share or per-client fee.

## Name check (28 Dec 2026)

"Avora / Avora AI" is already used by several companies (including a YC-backed US dental AI, a Brazilian Avora AI, an Indian Avora Intelligence, and avoraai.app / avoraai.co domains). Keep **AvoraAI as the working name** for now, but before public launch or any spending, check trademark + domain, or differentiate (e.g. AvoraAI by Appam, or a close variant) so clients find *this* AvoraAI.

## Next step choices

A. Build the landing page + web voice demo (showable to clients, zero cost).
B. Build the working MVP module (dashboard + widget + knowledge pack).
C. Make the launch video/post first (Instagram + LinkedIn, Appam's face/voice rules apply).
