# Chef Mode — 5 PM Briefing

*Prepared for Gavin's meeting · Tuesday, August 18, 2026 · everything below was built, tested, and shipped today.*

---

## The company, in four sentences

**Chef Mode is Dara Yu's cooking school, in your kitchen.** Kids 8–13 earn real ranks — a skill spine authored by the youngest MasterChef champion in US history — through failable, human-verified exams and un-buyable physical unlocks: pass the knife exam and a real chef's knife ships to your door in a box only the kid may open. Weekday Prep drills feed weekend cooking missions graded at the family table, and the graduation every kid trains toward is cooking the whole family dinner, solo. **Tagline: Earn the kitchen.**

## The four deliverables

| Deliverable | Where |
|---|---|
| **Research** (final synthesis, all sources, kill criteria) | `research/RESEARCH.md` |
| **Decision log** (every pivot and panel, timestamped) | `research/DECISIONS.md` |
| **Pre-seed deck** (14 slides) | `deck/index.html` |
| **Product mockup** (5 views + Cook Mode + register toggle) | `app/index.html` |
| **Landing page** (chefmode.com) | `site/index.html` |
| **The Dara memo** (the actual next step — your note to her) | `research/DARA-MEMO.md` |
| **Season One curriculum strawman** (proves "one standard, every kitchen") | `research/SEASON-ONE.md` |

All on the PR: `gavinpola/pixel-agents#1`. The three pages share one design system ("The Pass": painter's tape, thermal tickets, embroidered patches, day/night service) and passed an adversarial design review plus a five-persona conversion test on the final copy.

## How we got here (the honest version — this is the meeting's best story)

Three concepts were built and torn down **today**, each by adversarial synthetic panels:

1. **"Kid cooks weekly family dinner"** — killed: parent panels showed the "relief" promise was a hidden 90-minute chore (net relief for 1 of 6 households), the weeknight deadline loses to soccer and December, and a knife in the signup box is uninsurable.
2. **"Baking academy"** — sharpened it: baking-first is right (weekend-timed, shelf-stable, safe, Dara's actual CIA pastry credential) but belts don't retain without the dojo — live ceremony, cohort, failable exams.
3. **"Sage, the AI tutor"** (the Primer frame) — red-teamed and demoted: there's no observation loop at a stove, and the AI is the least defensible layer. It survives as the engine — *"Sage never invents a cooking step"* is now the parent-facing safety wedge, with AI always the third thing mentioned.

**Final:** the cooking school with the first real credential for cooking, gamified under one law — **nothing is earned in the app**. Every point, patch, and unlock certifies a dish that fed a real family.

## The accessibility pillar (added late morning, per your note)

**One standard, every kitchen.** Families tell Sage about their kitchen **once** — staples, cuisine, equipment, budget, reading level — and the curriculum morphs around it: **Zero-Shop missions** cookable tonight from what's already stocked (rice, beans, and masa are a curriculum; nobody buys salmon to learn to sear), skill milestones instantiated onto the family's own food (knife skills on scallions or plátanos — same exam bar), read-aloud visual-first Cook Mode for any reader, and no-oven/hot-plate tracks all the way to Line Cook. The spine and exams stay universal — that's what keeps the credential real — and it's the accessibility story no content library can copy. (Never a weekly fridge inventory — that was the hidden-chore trap the red team killed.)

## Numbers for the room

- **Problem:** 96% of parents call cooking essential; 33% ever cook with kids weekly. Home ec survives in ~25% of high schools. 56% of Gen Alpha watch food content; 46% have tried cooking from it. Tweens: 5h33m/day of screens.
- **Market:** ~$25–30B US kids-enrichment wallet → ~$1.2–2.4B SAM (derived, flagged honestly) → $25–70M ARR at 1–3% in year 5, before schools or the adult track (MasterChef Junior's 2013 audience is now 18–26; 71% of adult Gen Z want to learn to cook).
- **Model:** $19/mo · $149/yr membership (first mission free — pay when the plate lands) · $299 Academy season (live cohort, in-session exams) · $199 Gift-a-Year, never auto-renews. Unit reality: exams are rank-gated (2–3/kid/yr, ~15 min grading each); patches ~$4 vs $228/yr.
- **Retention thesis:** the dojo, not the metaphor — belt-ceremony schools retain +22%; Duolingo's forgiveness mechanic cut churn ~21% (ours: pre-loaded Family Passes on a weekly logbook, no daily streak, no guilt).
- **Kill gates (pre-registered):** V0 = 3 Dara-taught cohorts on Zoom + Stripe — sold out to non-friends at $299 or stop; >60% re-enrollment or it's a camp, not a school; ≥70% month-4 retention on the first 100–200 app families or we keep the school and kill the app.

## Added this afternoon

- **The Dara memo** — drafted in your voice, from you to her: the idea as honestly arrived at, why her, what exists, the honest risks, and a deliberately small ask (co-run three V0 cohorts this fall inside her existing teaching practice; one two-hour working session as the immediate step). Edit before sending — it's your relationship, not mine.
- **Season One strawman** — 12 weeks, Commis induction to the Knife Exam, with every week shown in four versions (default / Chinese-American home / Mexican-American home / Zero-Shop) to prove the "one standard, every kitchen" architecture concretely. Written to be torn apart by Dara.
- **Unit economics** added to the research (§12): membership ~75% gross margin, Academy ~58% — the investor panel's one open gap, closed.

## Decisions only you and Dara can make (flagged, not assumed)

1. **The raise amount** — the deck says $1.5M / 18 months as a placeholder. Set the real number before it circulates.
2. **Full-time commitments** — the deck now says "both founders full-time at close." That's a commitment the red team called binary for fundability. Decide it for real.
3. **The trial offer** — "first mission free, pay when the plate lands" is my call from the conversion test (it flipped the highest-value persona). Confirm or revert.
4. **Name clearance** — "Chef Mode" kid-tested best and has no dominant conflict, but run real trademark counsel before printing anything. ("Sage" stays an in-product feature name.)
5. **Dara** — everything here assumes her as CEO, curriculum author, and face. She hasn't seen any of it. The V0 plan (three cohorts through her existing teaching practice) is designed so her first commitment is small and revenue-positive.

## One-liners that tested best

- "The knife is real. That's the point."
- "A generation watches cooking, five feet from a kitchen nobody lets them run."
- "The recipes are human. Sage just knows your kid."
- "Ranks handed out by software are stickers; ours are graded the way belts are."
- "We're a trumpet, not an alarm clock."
- "We measure dinners cooked, not app opens."
