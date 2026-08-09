# Product Requirements Document
## yaad.fm — Nostalgic Lofi / Ambient Focus Radio

**Author:** Lovely Sharma
**Date:** August 2026

---

## 1. Summary

**yaad.fm** is a single-page web app that blends a nostalgic Indian-lofi/ambient music player with light productivity tools (timer, live clock) inside a moody, animated background — in the style of lofibolly.club, saloon.wtf, and nostalgiahits.in. "Yaad" (memory) is the emotional core of the brand: the site is a place people drift into to remember, focus, chill, or fall asleep, built around warm nostalgia rather than generic anime-lofi aesthetics.

**Tagline (working):** *yaad.fm — sip, drift, focus.*

**Positioning (confirmed):** yaad.fm's core identity is **Bollywood-rooted, 100% copyright-free content across three content pillars — beats (lofi/remixes), waves (ambient/nature soundscapes), and mantras (chants/meditation audio)**. Everything on the site is free, permanently — no ads, no premium tier, no paywall. This simplifies the product significantly: no account system, no payment flow, no ad-layout constraints. The entire product surface can stay focused on content quality, aesthetic, and utility (timer/clock).

**Domain:** yaad.fm — confirmed.

---

## 2. Problem Statement

Lofi/study-with-me sites are a crowded, low-differentiation category (Lofi Girl, Chilled Cow clones, Pomofocus, etc.). Most either:
- Do music well but have no productivity layer, or
- Do a timer well but have generic/no music, or
- Use copyrighted anime loops and takedown-risk audio.

There's room for a site that nails **one distinct visual/audio identity** (not another anime-girl-studying loop) and pairs it with just enough utility (timer + clock) to keep a tab open for hours.

---

## 3. Target Users

- Students / remote workers who keep a "focus tab" open for hours
- People who search "lofi hip hop radio," "study music no copyright," "pomodoro timer aesthetic"
- Diaspora/desi audience specifically drawn to Bollywood/Bhojpuri/Garba lofi remixes (per inspo)
- Streamers/YouTubers needing royalty-free background music for VODs

---

## 4. Goals & Non-Goals

**Goals**
- Median session length > 20 minutes
- Zero copyright takedown risk (100% licensed/royalty-free/original audio)
- Feels like a *place*, not a utility — strong art direction
- Fast: audio starts playing in <2s on a fresh load

**Non-Goals (v1)**
- No user accounts / login
- No music upload by users
- No mobile native app (responsive web only)
- No monetization mechanics in v1 (ads/subscriptions deferred)

---

## 5. Core Features (P0 — MVP)

### 5.1 Ambient Background
- Looping animated/video or subtly-animated illustrated background (rain on window, cafe interior, desert dusk, retro car dashboard — pick 1 signature scene for launch, not 10)
- Background should breathe with the audio (very subtle parallax or particle motion), not just be a static GIF
- Time-of-day aware variant optional (P2): background shifts tone based on the visitor's local clock (dawn/day/dusk/night palette)

### 5.2 Audio Player
Content is organized into **three pillars**, each a switchable station group — this is now the core information architecture of the site, not just flavor text:

**Beats** (Bollywood lofi/remixes)
  - **Late Night Safar** — driving/travel-at-night, moody, reflective (your original inspo)
  - **Purani Yaadein** — warm, sepia-toned Bollywood/retro lofi for "remembering" mode
  - **Adda** — lighter, chai-break/hangout energy for daytime focus

**Waves** (ambient/nature soundscapes, non-musical)
  - Rain, monsoon, train/railway ambience, ocean, forest, city traffic ("horn ok please" nod) — layerable, works standalone or under Beats/Mantras

**Mantras** (chants/meditation audio)
  - Simple mantra loops (Om, Gayatri-style chant *instrumentally inspired*, breath-work cues) — **must be either fully original recordings or explicitly licensed/public-domain sources; do not use recognizable copyrighted devotional recordings** (see §9)
  - Slower, minimal-visual station — pairs naturally with the Timer's break/meditation mode

All three pillars share one player UI; switching pillar changes the station list, background palette, and (subtly) the animation pace.
- Play/pause, next/prev, volume, shuffle, seek
- Visible "now playing" track title + simple waveform or pulse animation
- **100% no-copyright**: either commissioned/original beats, or explicitly licensed royalty-free/Creative-Commons-cleared tracks with attribution page — this needs to be a real sourcing pipeline, not a claim (see §9)
- Crossfade between tracks (no jarring cuts)
- Persist last-played station + volume across reloads (localStorage)

### 5.3 Timer
- Pomodoro mode (25/5 default, configurable work/break lengths)
- Simple countdown/stopwatch mode
- Visual + audio chime on completion (soft, in-theme — not a jarring alarm)
- Timer keeps running with tab in background; browser tab title updates with time remaining (e.g. "12:34 — Focus")

### 5.4 Live Clock
- Current time (12h/24h toggle), visitor's local timezone, auto-detected
- Optional date display
- Should sit unobtrusively into the scene (e.g. as a clock/radio-dial element in the background art) rather than a bare digital readout slapped on top

---

## 6. Differentiating Features (P1 — v1.x, pick 2–3, don't build all at once)

| Feature | Why it fits | Effort |
|---|---|---|
| **Genre "rooms"** — Bollywood Lofi / Bhojpuri / Garba-Folk / Global Lofi as switchable stations, each with its own background+palette, framed as different "yaadein" (memories) — e.g. "Monsoon Yaadein," "Dilli Nights," "Ghar Ki Yaad" | Your inspo sites show a real underserved niche (desi lofi) — this is your actual moat vs. generic lofi sites, and ties every station back to the brand's memory concept | M |
| **Ambient sound mixer** — layer rain / cafe chatter / vinyl crackle / traffic honks ("horn ok please" nod) under the music at independent volumes | High retention feature on noise.fm/study sites, cheap to build | S–M |
| **Sleep timer with fade-out** — music/video fades and stops after N minutes | Directly useful, low effort, high perceived polish | S |
| **Session stats** — local-only streak counter, total focus minutes today/week | Turns a passive listener into a returning user without needing accounts | M |
| **"Study with me" shareable link** — a link that opens the same station+timer state for a friend, no accounts needed | Viral loop, matches "listen together" pattern seen on similar sites | M |
| **New Tab / browser extension** | Converts casual visitors into daily habitual users | M |
| **Downloadable/offline PWA** | Lets people use it on flaky connections (hostel wifi, commute) — very relevant for the desi-diaspora/commuter audience | M |

---

## 7. Nice-to-Haves (P2 — later)

- Keyboard shortcuts (space = play/pause, arrows = seek, T = timer)
- Minimal to-do list widget docked to a corner
- Weather-based background variant using visitor's location
- Discord "listening along" rich presence
- Seasonal/festival takeovers (Diwali, Holi, Navratri — strong fit given Garba inspo)
- Creator credits/attribution wall for musicians (also doubles as SEO content)

---

## 8. Non-Functional Requirements

- **Performance:** first meaningful paint < 1.5s, audio autoplay-unlock handled per browser policy (needs one user gesture — design the "enter" moment around this, e.g. a tasteful "Click to begin" overlay)
- **Accessibility:** playable via keyboard, sufficient contrast for clock/timer text over busy backgrounds, captions/labels for controls
- **Mobile responsive:** background scene, player, and timer all usable one-handed on a phone
- **No monetization in scope** — confirmed free forever, no ads, no premium tier. Layout can be designed without reserving ad slots or paywall gates.
- **Analytics:** lightweight, privacy-respecting (station plays, session length) — no need for invasive tracking for a tool like this

---

## 9. Content & Licensing (critical — do not skip)

"100% copyright-free" across all three pillars needs a real pipeline per pillar, or you inherit exactly the takedown/legal risk you're trying to avoid:

**Beats (Bollywood lofi)** — highest risk pillar
- Sampling or remixing recognizable Bollywood film melodies without a sync/mechanical license is a real legal exposure in India even when relabeled "lofi" and even when given away free (free ≠ licensed)
- Safest path: commission **original compositions** from independent producers that evoke a Bollywood-retro *feel* (instrumentation, scales, tabla/sitar textures) without lifting actual melodies from copyrighted songs — this is also your strongest long-term brand moat, since original desi-lofi is genuinely rare
- If using existing melodies at all, only ones confirmed public domain (very old folk compositions, not film songs) or explicitly cleared

**Waves (ambient/nature sound)** — lowest risk pillar
- Field recordings are easiest to source cleanly: record originals, or use royalty-free nature-sound libraries with commercial-use terms in writing

**Mantras** — moderate risk, handle carefully
- Traditional mantras (Om, Gayatri Mantra text itself) are public domain as text/chant, but a *specific recording* of someone singing/chanting it is copyrighted to that performer/label
- Commission original chant recordings, or use explicitly licensed/public-domain recordings only — do not pull "meditation music" tracks from YouTube/streaming without checking terms

**Across all three**
- Keep a public attribution/credits page listing every composer/source and license type — builds trust, is good SEO, and is your paper trail if anyone questions the "free & copyright-safe" claim
- Worth a short conversation with an IP lawyer in India before Beats/Mantras go live at scale — the free-and-nonprofit framing does not remove liability

---

## 10. Suggested Roadmap

**Phase 0 — MVP (2–4 weeks solo/small team)**
Background scene + audio player (1 station, 10–15 tracks) + Pomodoro timer + live clock

**Phase 1 — v1**
2–3 genre stations, ambient sound mixer, sleep timer, session stats, PWA

**Phase 2 — v2**
Shareable sessions, browser extension/new tab, seasonal takeovers, creator credits page

---

## 11. Success Metrics

- Avg. session duration
- Returning visitor rate (7-day)
- Station/track completion rate
- Timer sessions started per visit
- (If extension shipped) daily active installs

---

## 12. Branding Notes

- **Name:** yaad.fm — confirmed, short, warm, says "audio" (.fm) without over-explaining
- **Wordmark:** lowercase, likely paired with a simple radio-dial or cassette-tape icon to reinforce nostalgia + audio in one mark
- **Voice:** wistful, warm, a little poetic — avoid corporate SaaS tone in copy ("Start your session" → something more like "Sit for a while")
- **Color palette suggestion:** sepia/amber base (ties to "yaad"/old-photo nostalgia) with one saturated accent (marigold or deep red) for CTAs and active states
- **Three-pillar nav:** Beats / Waves / Mantras should be a visible top-level switch, not buried — it's now the core structure of the whole site

