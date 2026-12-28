# AvoraAI API & Webhooks (examples)

## Start / continue a call turn

```bash
curl -X POST https://your-avoraai-host/api/calls/new/turns \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{"agentId":"YOUR_AGENT_ID","text":"Clinic timings enti? Repu evening appointment kavali","language":"te-en"}'
```

Response:

```json
{
  "callId": "call_123",
  "language": "te-en",
  "reply": "Clinic timings morning 9 nunchi night 9 varaku andi. Repu evening appointment book cheyadaniki mee peru cheppandi?",
  "outcome": "booking_in_progress"
}
```

## Webhooks

AvoraAI POSTs these events to the business webhook URL:

- `call.completed` — transcript, summary, language, outcome, duration
- `lead.captured` — name, phone, requirement, source pack
- `appointment.booked` — service, date/time, caller details
- `handoff.requested` — reason, transcript, summary for the human team

```json
{
  "event": "appointment.booked",
  "agentId": "YOUR_AGENT_ID",
  "callId": "call_123",
  "language": "te-en",
  "appointment": { "service": "Dental checkup", "date": "2026-12-29", "time": "18:00" },
  "caller": { "name": "Example Caller", "phone": "+91-XXXXXXXXXX" }
}
```
