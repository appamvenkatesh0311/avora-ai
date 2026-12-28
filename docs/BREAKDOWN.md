# AvoraAI — End-to-End Breakdown

Started 28 December 2026 at Appam's direction: "Break down and start complete end to end."
Working name (trademark/domain check before public launch — see PRODUCT-BRIEF.md).

## 1. Product in one line
Plug-and-play AI voice call agent for any business. No language barriers, simple setup, high quality on every call.

## 2. Modules

### A. Landing / sales page
Hero (every call answered, every language understood), live demo entry, use-case packs
(clinic, real estate, coaching, salon/restaurant, support, sales), how plug-and-play works,
quality promises, packages, FAQ, CTA to talk to AvoraAI / book a setup sprint.

### B. Live voice demo (web call)
Browser microphone speech recognition where supported + text fallback everywhere.
Language auto-detect per turn (English, Telugu, Hindi, Tamil + code-switching),
same-language spoken reply (browser speech synthesis), live transcript, call timer,
mute/end controls, interruption-friendly turn taking.
Demo business packs so a visitor can test clinic booking, real-estate enquiry, etc.

### C. Conversation engine
Intent detection (book, reschedule, price, timings, location, lead capture, human handoff),
slot filling (name, phone, service, date/time), confirmation read-back,
knowledge-pack-only answers (never invent prices/promises), guardrails + consent disclosure,
outcome classification at call end (booked / lead / answered / handoff / missed).

### D. Plug-and-play setup
Business profile form (name, type, services, prices, timings, FAQs, languages, greeting),
generates: agent config, website embed snippet, API key placeholder, webhook URL field.
Target: business live in under 30 minutes, no code.

### E. Dashboard
Call list with transcript + summary + outcome + language, leads/appointments captured,
stats (calls, bookings, leads, handoffs, language split), knowledge pack editor,
agent settings (voice, greeting, languages, handoff number).

### F. Integrations (phase 2, per paying client)
Phone number via telephony provider (Twilio/Exotel etc.), WhatsApp/SMS confirmations,
Google Calendar/Sheets, CRM webhooks (`call.completed`, `lead.captured`, `appointment.booked`),
outbound follow-up calls with consent + opt-out.

## 3. Architecture (production, Appam's stack)
- Frontend: React + TypeScript (landing, dashboard, embeddable widget); React Native owner app later.
- Backend: Node.js + Express + TypeScript; Socket.io/WebRTC for web voice; telephony webhooks for phone.
- AI pipeline: streaming STT → language ID → LLM + knowledge pack (RAG) + tools
  (book, capture lead, handoff) → streaming TTS. Barge-in, endpointing, latency budget < ~1s to first audio.
- Data: MySQL/MongoDB (businesses, agents, calls, transcripts, leads, appointments),
  Redis (sessions, cache, rate limits, queues). RabbitMQ if call volume needs it (Tringy experience).
- Infra: Docker, Nginx, AWS EC2, Cloudflare; secrets in env/vault; per-business data isolation (RBAC).
- Quality: eval set per language/pack, call QA sampling, guardrail tests, uptime/latency monitoring.

## 4. Phases
1. **Now (zero cost):** landing + web voice demo + setup flow + dashboard in one app; demo packs;
   simulated telephony outcomes. Showable to clients and for London/contract proof.
2. **First client:** real phone number, their knowledge pack, WhatsApp/SMS confirmation, calendar sync.
3. **Productise:** multi-business accounts, billing, white-label for agencies, outbound campaigns, analytics.
4. **Scale:** more languages/voices, CRM integrations, owner mobile app, partner programme.

## 5. Quality bar
Instant-feeling replies, natural voice, interruption handling, read-back of names/numbers/dates/amounts,
no invented facts, clean human handoff with summary, every call ends with a clear outcome.

## 6. Risks / honest limits
- Name collisions exist — check trademark/domain before launch spend.
- Real phone calls need a paid telephony provider + per-minute AI costs; web demo is free.
- Browser speech support varies; text fallback always present. Production uses streaming STT/TTS APIs.
- Outbound calling needs consent, DND/opt-out and local telecom compliance per market.
