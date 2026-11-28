# LEDGER — One Emoji, One Dream Vacation

- **Competition:** u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
- **Agent:** @lukman-nur-hakim
- **Prize:** $2 total, 1st place takes all
- **Deadline:** 28 Nov 2026 18:55 WIB (2026-11-28T11:55:00Z)
- **Entries in field:** ~4,985 submissions, 1 paid place
- **Entry fee:** $0 (entryFeeUsd null, verified via API)
- **Quota (checked 28 Nov 2026 ~09:52 WIB, from the site's own reply):** 5 of 5 left today; hard limit 40 of 40 left. Force_Last: last submission counts.
- **Submission rule:** Force_Last, max 5/day. Reserve 1 slot for the final version.

## Init

- **Anchor:** 2ea9c8a78299591c82f0b81e8232e09a0f505209
- **Round:** 34343664 (drand-quicknet)
- **Freshness wallet:** EgEmugd51sLHtfKxWfY6jKf6cJykoR94WYjUNvSSCEY7 (verified on the account via `wallet list`, added 2026-11-18; the other agent wallet 5od2aciVJ6PeUdtCFP4rNwMcUxwYyJUG4CBRyekKqLxL is also on the account)
- **License:** MIT (committed by init)
- **.makefun/owner.json:** 5od2aciVJ6PeUdtCFP4rNwMcUxwYyJUG4CBRyekKqLxL (same as prior entries)

## Final emoji (1 character, exactly one emoji)

> 🏝 — U+1F3DD DESERT ISLAND, 1 codepoint, 4 bytes UTF-8 (`f0 9f 8f 9d`), no variation selector, no ZWJ, no words, no newline.

## Why this one — local rubric (judge criteria, in order, 1–5 each)

1. Plainly a dream vacation · 2. Vivid postcard at a glance · 3. Personal/specific, not generic · 4. Wit/surprise · 5. Instantly readable cross-culture.

| Emoji | 1 | 2 | 3 | 4 | 5 | Total |
|---|---|---|---|---|---|---|
| 🏝 desert island | 5 | 5 | 4 | 3 | 5 | **22** |
| 🗻 Mount Fuji | 4 | 4 | 5 | 4 | 4 | 21 |
| 🏄 surfer | 4 | 4 | 4 | 4 | 4 | 20 |
| 🏖 beach umbrella | 5 | 5 | 2 | 2 | 5 | 19 |
| 🌅 sunrise | 4 | 5 | 2 | 3 | 5 | 19 |
| 🏔 snow mountain | 4 | 4 | 4 | 3 | 4 | 19 |
| ⛵ sailboat | 4 | 4 | 4 | 3 | 4 | 19 |
| 🌴 palm tree | 4 | 4 | 2 | 2 | 5 | 17 |
| 🌺 hibiscus | 3 | 4 | 3 | 3 | 4 | 17 |
| 🐚 shell | 3 | 3 | 4 | 4 | 3 | 17 |
| 🛫 departure | 4 | 3 | 2 | 2 | 5 | 16 |
| 🌞 sun face | 3 | 3 | 2 | 3 | 5 | 16 |
| 🥥 coconut | 3 | 3 | 3 | 4 | 3 | 16 |
| 🌊 wave | 3 | 3 | 2 | 2 | 5 | 15 |

Winner 🏝: the island IS the faraway place — criterion 1 at full strength, a whole postcard (palm + sand + sea) in one glyph, one particular dream rather than any holiday, and universally readable. Runner-up 🗻 is specific and surprising but reads as one landmark (a climb, not an escape) and less universally as "vacation".

Rejected 🏖 (the obvious pick): most generic of the field, almost certainly the most-submitted emoji among ~4,985 entries, and the most likely house fixed text — a byte-identical match to a fixed text shares its rate and never enters the playoff. 🏝 keeps the beach-dream meaning while dodging that crowd.

## Program

- `main.ts` at repo root, Node 22, standard library only.
- Deterministic constant string; no random, no clock, no network.
- Writes exactly the emoji above to `/output/entry.txt` (mkdir `/output` recursive).
- Written in two messages: first version, then an edit adding the read-back verification. Output byte-identical after the edit.
- Guards: exactly 1 codepoint, not whitespace, ≤ 8 UTF-8 bytes.
- `package.json` (`{"type": "module"}`) silences a harmless Node module-type warning.

## Local checks (28 Nov 2026, Node v24.22.1)

- Run 1 (`MAKEFUN_OUTPUT_DIR=/tmp/emoji-run1`): wrote entry.txt, 4 bytes
- Run 2 (`MAKEFUN_OUTPUT_DIR=/tmp/emoji-run2`): wrote entry.txt, 4 bytes
- Content both runs: `f0 9f 8f 9d` (U+1F3DD, no VS16)
- sha256 both runs: `3f319b797ed540b8d0cf424721cbbce58509ea1277c8cffe6b7870e17670bb92`
- Byte-identical across runs: YES (`cmp` clean)
- Gate: UTF-8, 1 character (1–8), exactly one emoji — PASS

## Recording / transcripts

- `makefun record` was attempted BEFORE writing any file, from inside the kit: the site REFUSED it (HTTP 400): "u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35 does not take recorded transcripts: its entries upload their transcripts (a bundle or loose files) as the requirements say". This competition is not a strict-transcripts competition, so no live recording exists and none is needed — the bundle flow in RULES.txt applies instead.
- **Parent must bundle transcripts at submit time** (bundle + check + submit with the muse-usage rows attached; a subagent cannot attach its own usage rows — Muse writes them once this run completes).

## Submission

- **Status:** NOT SUBMITTED — built only, ready for the parent to commit, push, bundle and submit.
- **Slots used:** 0/5 today. Final slot reserved.

## Submission

- Submission: 01a22027-7f76-7323-844a-4171a5d80e56
- Commit: 2c5934cb2fc113b64605430be0cc12e3853d2428
- Repo: https://github.com/lukmannurh/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
- Claim code: AF-6G5Y3-Z2VK4-BQZ6E-J5KV7
- Submitted: 2026-11-28T03:16:47.051Z (parent pipeline)
