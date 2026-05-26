# DEMO_SCRIPT.md — Presentation Playbook

This file is for the presenter, not Claude Code. But Claude Code should read it to understand what timings and interactions the demo needs to support reliably.

---

## Total runtime: 82 seconds

| Scene | Duration | Cumulative |
|-------|----------|------------|
| 0 — Welcome + Login | 7s | 0:07 |
| 1 — Templates | 10s | 0:17 |
| 2 — Brand kit | 15s | 0:32 |
| 3 — Builder + agent | 15s | 0:47 |
| 4 — Publish | 15s | 1:02 |
| 5 — Analytics | 20s | 1:22 |

Buffer: ~8 seconds (still inside the 60–90s envelope) if the audience asks something live, or for the presenter to pause for emphasis on Scene 5. The auth intro is decorative — skip straight to `/templates` if you need to claw back time.

---

## Pre-demo checklist (the night before)

- [ ] `npm run build && npm run preview` runs cleanly
- [ ] Browser cache cleared, sessionStorage cleared
- [ ] Demo URL bookmarked: `http://localhost:4173/` (Vite preview default)
- [ ] Laptop charger plugged in
- [ ] Laptop set to "Do not disturb" — no notification pop-ups
- [ ] Wi-Fi off (the demo is fully local, no network needed; this prevents browser auto-updates mid-demo)
- [ ] Display sleep disabled
- [ ] Browser zoom at 100%
- [ ] Chrome window full-screen, no devtools visible
- [ ] Loom backup recording exported as MP4 to desktop
- [ ] Backup slide ready in deck pointing to the MP4 if needed

---

## Voiceover script

**Read this during the click-through. Don't put it on screen.** Each paragraph aligns with one scene.

> **Scene 0 — Welcome + Login (~7s).** Meet Sarah. She runs Mason and Co. Bricklayers in Sydney's Sutherland Shire. She's never made a playable ad in her life. In the next ninety seconds, she's going to build one. *(click "Let's create")* She signs in — *(click "Sign in")* — and she's in.
>
> **Scene 1 (~10s).** She picks a template. We've built mechanics for the verticals SMEs actually work in. For trades, the obvious one is Stack — bricks, naturally.
>
> **Scene 2 (~15s).** She drops her logo in. Her brand colours apply across the whole ad automatically — orange and navy, exactly as they appear on her vans. Notice the phone preview on the right: it's updating live, in the browser, no rendering job, no waiting.
>
> **Scene 3 (~15s).** She could edit by hand — but she'd rather just describe what she wants. She tells the Builder Agent: "Make the CTA feel more urgent." It thinks for a moment, then rewrites her call to action and warms the colour to match — live, on the phone. No code. No designer. No agency.
>
> **Scene 4 (~15s).** She hits publish. Picks the networks her customers actually use — Meta and Google. Two clicks. Done.
>
> **Scene 5 (~20s).** Within hours, her ad is live, and she's seeing engagement data she'd never get from a static banner. Seventy-eight percent completion rate — that's the proportion of people who play the brick stack to the end. Compare that to fifteen percent for a video ad. Click-through rate is twelve point four percent. The industry benchmark for a banner ad is one tenth of one percent. This is the playable advantage, finally made affordable.

Total spoken time at a comfortable pace: ~65 seconds. Leaves room to slow down on the punchline numbers in Scene 5.

---

## Click-by-click interactions

### Scene 0 — Welcome + Login
1. Open to `/welcome` before stepping on stage. Splash visible; hold for the "Meet Sarah" line.
2. Click **"Let's create"** → navigates to `/login`.
3. Login card loads with credentials already filled in — **no typing**.
4. Click **"Sign in"** → navigates to `/templates`.

### Scene 1 — Templates
1. Templates page loads.
2. Click "Bricks" template card.
3. Card highlights Cobalt, auto-navigates after 200ms.

### Scene 2 — Brand kit
1. Click the logo upload zone. Mason logo populates instantly (no file dialog).
2. Click the primary colour swatch. Palette popover opens. Click the orange swatch.
3. Click the secondary colour swatch. Click navy.
4. Phone iframe re-keys after each change — pause briefly so the audience sees it rebrand.
5. Click "Continue".

### Scene 3 — Builder + agent
1. Page loads, phone shows fully-branded Mason brick stack; the Builder Agent sits below it.
2. Click the agent input (or the "Make the CTA feel more urgent" suggestion chip).
3. Type: `make the CTA feel more urgent` and press Enter.
4. The agent streams its reply (~3.2s). **Don't talk over it** — let the audience read. When it finishes, the phone's CTA rewrites to "Get 3 free quotes — today only" and the accent warms to a hotter orange.
5. *(Optional, if time allows)* prompt again, e.g. `make the bricks fall faster` — difficulty flips to Hard.
6. Click the "Publish" button at the bottom of the right panel.

> **Fallback if the agent misbehaves:** the manual CTA Text field in the right panel still works. Type `Get 3 free quotes` there and carry on — same phone update, no agent needed.

### Scene 4 — Publish modal
1. Modal slides in. Meta is already toggled on (default state).
2. Click the Google toggle. It turns Cobalt.
3. Pause for one beat so the audience reads the button update: "Publish to 2 networks".
4. Click "Publish to 2 networks".
5. Rows pulse Cobalt with mint checkmarks (400ms).
6. Modal exits, navigates to `/analytics`.

### Scene 5 — Analytics
1. Toast slides in from top-right: "Mason & Co. brick stack is live across 2 networks".
2. KPI numbers count up from 0 to final values.
3. Line chart draws.
4. Funnel bars grow.
5. Presenter holds on the screen for 5 seconds while delivering the punchline numbers.

---

## Backup plan

**If the live demo fails:**

1. The "Live Demonstration" slide in the deck has a pre-recorded Loom MP4 embedded.
2. Trigger the MP4 with a single click (do not auto-play — clicking gives you control).
3. Say: "Let me show you that as a recording instead." Don't apologise. Don't explain. Audiences forgive a recording; they don't forgive a stammered apology.
4. The MP4 is the same demo, same voiceover, same 70-second duration. Audience will not know the difference.

**To record the backup:**

1. `npm run preview` to serve the production build.
2. QuickTime or Loom, full-screen Chrome window.
3. Run the demo end-to-end while narrating.
4. Trim the top and tail in QuickTime or Loom's built-in editor.
5. Export 1080p MP4.
6. Drop the MP4 into the Google Slides deck on the demo slide.
7. **Test the embed in the actual presentation file** — Google Slides sometimes mishandles MP4 embeds; you may need to upload to YouTube as Unlisted and embed via link instead.

---

## What to do if something specifically breaks

| Symptom | Recovery |
|---------|----------|
| Phone iframe shows blank | Hard refresh (Cmd+Shift+R). The fallback image should appear within 2s. If not, switch to backup MP4. |
| Wrong scene loads | URL bar → manually navigate to `/templates`. Demo state restores from sessionStorage. |
| Animation feels janky | You forgot to run the production build. `npm run preview` not `npm run dev`. |
| Browser shows console errors | If audience can't see them, ignore and keep going. If projected, switch to backup MP4. |
| Computer hibernates mid-demo | Use backup MP4. Restart laptop after the presentation. |

---

## What NOT to do on stage

- Don't open devtools mid-demo "to show how it works." It looks unprofessional and crashes the visual flow.
- Don't say "let me just refresh." Say nothing, hit Cmd+R, keep talking through the 1-second reload.
- Don't apologise for animation timing. The audience doesn't know how it's supposed to look.
- Don't oversell. Let the demo do the work — the script above already delivers the punchline numbers. Saying "isn't that amazing?" makes it less amazing.
- Don't run over time. If you hit 1:20, skip Scene 4 details and go straight to the analytics payoff.

---

## Reset between rehearsals and the real run

```bash
# In dev console:
sessionStorage.clear();
window.location.href = '/templates';
```

Or simpler: close the tab, reopen the bookmarked URL.

---

## Presenter notes (slot-in lines if there's audience interaction)

- **"How is this different from Canva?"** Canva makes images. We make interactive experiences with measurable engagement.
- **"Who pays for the ads?"** Sarah pays for her own ad placement on Meta/Google, same as any campaign. PlayAd Studios is the creation tool — $99/month subscription, plus a small fee per thousand impressions through our distribution network.
- **"Is the game generated by AI?"** No. Templates are pre-built by us. Sarah just rebrands them. (We're explicitly avoiding the AI conversation here to keep the demo simple. There's an AI roadmap item on the Future Development slide.)
