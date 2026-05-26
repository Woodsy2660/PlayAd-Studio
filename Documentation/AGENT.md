# AGENT.md — Scripted Builder Agent (Scene 3)

The Builder Agent looks like a real AI assistant: type a request in plain English, it "thinks", streams back a thoughtful reply, then the phone preview updates to match. **Under the hood it is pure local JavaScript** — keyword matching, a small library of pre-written responses, and scheduled `setTimeout`s that mimic token streaming. No network, no API key, no Anthropic call.

This is deliberate. For a 75-second live demo, scripted beats real:

- **Zero network risk** — no outage, rate limit, or Wi-Fi gamble in the room.
- **Deterministic** — every rehearsal is identical to the real run; you know exactly what it says and how long it takes (~3.2s).
- **Controllable latency** — first word at 240ms feels responsive; a real model's 0.8–2s first-token lag would drag.
- **Defensible** — if asked: "the production version uses Claude via a serverless proxy; we scripted this one path for demo reliability."

> This is **not** the old API-calling agent that CLAUDE.md retired. It carries none of that risk. See the "Out of scope" note in `CLAUDE.md`.

---

## Placement

The agent is a persistent drawer at the **bottom of the Builder's centre column**, beneath the phone preview (the phone scales to `0.7` to make room). The three existing panes — Layers (left), Canvas (centre), Properties (right) — are untouched. The manual CTA/difficulty controls in the Properties panel remain fully functional as a fallback.

---

## The four scripts + fallback

Defined in `src/data/agentScripts.js`. Each script = keyword **triggers**, a **response** string, and **mutations** (existing `UPDATE_CREATIVE` / `UPDATE_BRAND` actions dispatched when the reply finishes).

| Script | Triggers | Response gist | Mutations (visible in phone?) |
|--------|----------|---------------|-------------------------------|
| `urgency` *(primary demo prompt)* | urgent, urgency, now, today, limited, hurry | adds a time-limited hook + warms the accent | `ctaText` → "Get 3 free quotes — today only", `primaryColor` → `#FF4500` — **both flow live to the phone** |
| `speed` | faster, speed, quick, fast, harder, challenge | raises difficulty band | `difficulty` → `hard` (visible in Properties) |
| `on-brand` | tradies, trade, construction, industrial, vest, hi-vis | hi-vis accent + level icon | `primaryColor` → `#FF7A00` (live), `showLevelIcon` → `true` (state only) |
| `confetti` | confetti, celebration, win, victory, complete, celebrate | celebratory micro-interaction | `celebrationEnabled` → `true` (state only) |
| **fallback** | *(no trigger matched)* | graceful "tell me more…" that hints at capabilities | none |

`matchScript(text)` lowercases the input and returns the first script whose triggers appear as substrings, else the fallback. One-tap suggestion chips (`SUGGESTIONS`) submit the headline prompts when the conversation is empty.

---

## Streaming (`src/hooks/useStreamedResponse.js`)

Reveals the response one word at a time:

- **First-word delay:** 240ms (the "thinking" beat).
- **Inter-word delay:** randomised 30–80ms (even pacing reads as fake; varied reads as natural).
- **Punctuation pause:** +120ms after `. , — ? : ; !` — the move that makes it feel thoughtful.
- **Mutations fire on completion**, not during — the audience reads, *then* watches the phone change.
- **`cancel()`** clears in-flight timers so a new prompt mid-stream doesn't interleave.
- **`prefers-reduced-motion`:** the full response renders instantly, no streaming.

A ~75-word reply lands in ~3.0–3.4s.

---

## State (`src/context/DemoContext.jsx`)

```js
agent: {
  messages: [],        // Array<{ id, role: 'user'|'agent', text, complete }>
  isStreaming: false,
}
```

Two reducer actions: `AGENT_SUBMIT` (adds the user message + an empty agent message; caller mints both ids) and `AGENT_STREAM_UPDATE` (writes the final text + flips `complete`). The draft input stays local to `AgentPanel` — never in context. On a mid-demo refresh, rehydration forces `isStreaming: false` and marks any message complete, so the input never gets stuck disabled.

---

## Files

| File | Role |
|------|------|
| `src/data/agentScripts.js` | scripts, fallback, suggestions, `matchScript` |
| `src/hooks/useStreamedResponse.js` | word-by-word reveal, cancel, reduced-motion |
| `src/components/agent/AgentPanel.jsx` | drawer UI: header, message list, input |
| `src/components/agent/AgentMessage.jsx` | one bubble (+ blinking cursor) |
| `src/context/DemoContext.jsx` | `agent` slice + 2 actions |
| `src/screens/Builder.jsx` | mounts `<AgentPanel />` below the phone |

---

## After the presentation — going real

To swap the scripted agent for a live model: replace `matchScript` + `useStreamedResponse` with a call to a **serverless proxy** (so the API key never ships to the browser) that streams from Claude, and keep the same contract — append a user message, stream into the agent message, then dispatch `UPDATE_CREATIVE` / `UPDATE_BRAND` from the model's tool output. The `AgentPanel` UI and the reducer actions do not need to change. Do not do this before the demo — the whole point of the scripted version is presentation reliability.
