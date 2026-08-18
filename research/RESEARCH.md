# Chef Mode — First-Principles Research

**What to build, who it's for, and why it wins.**
Prepared for Dara Yu (CEO) & Gavin Pola (CTO) · August 18, 2026
*Final synthesis of a full working day: three concept iterations, seven adversarial panels (13 customer personas, a kid/gift/expert panel, a three-investor red team, an eight-path strategy scan, a positioning test, a red team on our own pivot, and a gamification-science deep-dive), and three research sweeps. The full decision trail — including every idea we killed — is in [DECISIONS.md](./DECISIONS.md).*

---

## 0. The answer, up front

**Chef Mode: Dara Yu's cooking school, in your kitchen.**

Kids 8–13 earn their way through a real rank system — a skill spine authored by the youngest MasterChef champion in US history — by cooking real food for the people they love. Ranks are failable, human-verified, and un-buyable. The tools are real and earned: **pass the knife-skills exam, and a real chef's knife ships to your door in a box only the kid may open.** The endgame every kid is chasing: cook your family a full dinner, solo.

- **The problem is a teacher gap, not a content gap.** Cooking was always learned one way — standing next to someone who knows you. That chain (grandparent → parent → kid; chef → commis) is broken: home ec survives in ~25% of US high schools, parents are time-poor and often untaught, and grandparents are far away. Meanwhile kids drown in cooking *content*: 56% of Gen Alpha watch food media and 46% have tried cooking something they saw. Watching isn't cooking.
- **The one thing V1 disrupts:** the standards layer. Nobody has ever built a real credential for cooking — belts with a dojo. Martial arts, Scouts, swim levels, and Kumon retain families for *years* on exactly this structure (coarse earned rank + physical wearable credential + public ceremony + failable exams), and no digital product has replicated it for the kitchen. Everything else in V1 is deliberately boring.
- **Gamified in a good way.** One design axiom governs every mechanic: **nothing is earned in the app.** Every point, patch, and unlock certifies something that happened at a real stove and fed a real family. That single rule keeps the game honest (the overjustification research condemns controlling rewards, not celebration of real competence), keeps regulators comfortable (no guilt loops, no urgency, no child-facing purchases), and keeps the fun (loud celebration, collections, unlocks, boss-fight capstones — all pointed at genuine skill).
- **One standard, every kitchen.** At onboarding, families tell Sage about their kitchen once — staples, cuisine, equipment, budget, reading level — and the curriculum morphs around it: Zero-Shop missions from what's already stocked, skill milestones instantiated onto the family's own food culture, read-aloud visual-first steps, no-oven tracks. The skill spine and exam bar stay universal — that's what keeps the credential real — but the dishes are local. Accessibility is the mechanic, not a checklist.
- **Sage, the guide inside the app,** personalizes everything under the hood — which mission fits this kid's skills, allergies, family food culture, and pace — and **never invents a cooking step**: every instruction traces to Dara's verified curriculum; allergen rules are deterministic filters, never model judgment. The AI is plumbing, mentioned third. (We tested making it the identity. It lost. §4.)
- **Business:** $19/mo or $149/yr membership · $299/season Academy tier (live cohorts, human-graded exams, ceremonies — the dojo and the margin) · $199 Gift-a-Year that never auto-renews (the grandparent engine). V0 is three Dara-taught cohorts sold on Zoom + Stripe — revenue and truth in weeks, before serious code.
- **Ceiling:** Kumon ($1B+), School of Rock (nine-figure exit), Outschool ($200M ARR with no owned curriculum) — not Raddish ($9M). And an age-up arc on schedule: the kids who watched Dara on MasterChef Junior in 2013 are now 18–26, in first apartments, wanting to learn.

---

## 1. Method

Tony Fadell's *Build* was the standing lens: painkillers not vitamins; the story before the product; the whole journey is the product; **V1 disrupts exactly one thing**; opinion-driven decisions with pre-registered kill criteria. We applied it three times to our own work in one day:

- **Round 1:** three research sweeps (founders, competitive landscape, market data) → first thesis ("a kid cooks one family dinner a week").
- **Round 2 (square zero):** six-parent panel with a hidden-workload probe, seven-voice kid/gift/expert panel, three-investor red team, eight-path strategy scan → four claims killed, concept rebuilt.
- **Round 3 (pressure-testing our own pivot):** when the Primer/AI-tutor reframe arrived, we red-teamed *it* with the same knives, plus a positioning test and a gamification-science deep-dive → the AI demoted to engine, the game restored to the game.

Synthetic panels are not customers — they're a cheap way to find the objections real customers will have. Nothing here counts until strangers pay (§13's V0 gate exists for exactly that reason).

---

## 2. The founders — and why this is unfair founder-market fit

### Dara Yu — CEO
- Runner-up on **MasterChef Junior Season 1** (2013) at age 12, having come up through LA kids' cooking camps; winner of **MasterChef Season 12 "Back to Win"** (2022) — the **youngest champion in US history** and the only person ever to go from the junior show to winning the adult one.
- **Culinary Institute of America, Baking & Pastry Arts, high honors**; kitchen experience at A.O.C., The Tasting Kitchen, Bouchon Bakery, Dominique Ansel.
- **A working culinary educator today:** instructor at The Gourmandise School (Santa Monica), founder of a CIA scholarship for young chefs, Food For Yu consulting, heritage pop-ups from her grandmother's recipes (Congee & Crullers). The V0 cohorts are her existing practice, productized.
- ~61K Instagram — credibility, not yet distribution. The media flywheel is a job to do, not an asset in hand (§12).

### Gavin Pola — CTO
- **MasterChef Junior Season 1 contestant** (2013, age 10) — the same season; they met there.
- UCLA Mathematical Economics '24; founded Gryphon Ventures; **Applied AI & GTM at Mill**, the food-tech company from Nest co-founder Matt Rogers. Sage's curriculum-locked personalization engine is his build.

### The story (Fadell: story before product)
Two kids met at twelve as competitors on a cooking show for children. One became the youngest MasterChef champion in history and a professional culinary educator; the other became an AI product builder at a Nest founder's company. They're building the school they each wish had existed — where the generation that watches cooking all day finally learns to cook, taught to a standard set by the person every kid watched win. The unfair advantage was never a thesis document: one founder has actually taught kids to cook for years, and both were once the kid at the stove.

---

## 3. The problem, quantified

*(All sources in §15; vintage flags noted.)*

- **Parents believe it and can't transmit it:** 96% of US parents say it's important their children learn to cook; only 33% cook with their kids weekly (2013-vintage survey — our oldest number, flagged; the institutional collapse since has only widened the gap it describes).
- **The institution is gone:** home ec / FCS enrollment fell ~38% in a decade; ~25% of US high schools still offer it. Downstream: ~15% of adolescents can't prepare a meal without help; 28% of US adults say they can't cook.
- **Screen-time pain is at policy level:** tweens 8–12 average 5h33m/day of entertainment screens; 86% of parents of kids ≤12 call managing it a day-to-day priority (Pew, Oct 2025).
- **The kids are already obsessed — as spectators:** 56% of Gen Alpha watch food content; 46% have tried cooking something they saw; Nick DiGiovanni has 27M subscribers; Feastables did ~$250M. The supply side of kid food culture is 100% watching.
- **The health evidence, claimed honestly** (our dietitian panel's discipline, adopted): kids are demonstrably **more willing to try foods they cook themselves** — cooking involvement improves vegetable acceptance and reduces food neophobia in RCTs, and adolescent cooking skill predicts diet quality ten years later. We never claim "eat better"; taste-panel verdicts never touch what anyone eats (technique, effort, presentation only); food-safety certification is built into rank exams.

---

## 4. The idea ledger — what we killed today, and why

The concept survived three rounds of our own attack. What died in each is as load-bearing as what lived:

| Iteration | The claim | How it died |
|---|---|---|
| v1 "kid cooks weekly family dinner" | "Kid cooks dinner = parent gets a night off" | The hidden-workload probe: with shopping, weeknight supervision, and cleanup counted, it was net relief for **1 of 6** parent households. Selling "relief" guarantees resentful month-2 churn. Independence is the *trajectory*, and the night off is a **graduation**, not a week-one promise |
| v1 | Weekly family dinner as the core unit | Dinner is the highest-stakes slot in the home — a failed mission ruins the actual meal at 6:45 PM — and a fixed weeknight loses to soccer, December, and summer. Weekend missions; dinner becomes the capstone exam |
| v1 | Real knife in the signup kit | "Uninsurable-grade liability with zero retention function" (operator red team); the grandmother persona's first question was "a real knife? for a nine-year-old?" Inverted into the product's signature: **the knife is earned at the exam** |
| v2 "the academy" | Belts retain families | Only with the dojo: scheduled live instruction, peer cohort, public ceremony (+22% retention when schools moved promotions to ceremony events), failable tests. Belts without ceremony are a progress bar |
| v3 "Sage the AI teacher" | The AI tutor as company identity | Red-teamed and rejected: it's a **mechanism sold as a promise** (Nest sold "saves energy," not "learns"); there's **no observation loop at a stove** (the AI can't see the pan, taste the food, or watch the grip — adaptivity without observation is a recommendation engine in a tutor costume); the LLM layer is the *least* defensible moat (platform assistants will cook-coach free); and our own testing showed AI must be the third thing mentioned to survive a parent conversation — if it must be hidden to sell, it isn't the identity. **Kept as engine:** personalization plumbing, and "Sage never invents a cooking step" as the safety wedge |
| v3 | "Composes missions from your fridge" | Who inventories the fridge? The parent. The hidden-chore lie, re-imported in AI clothing. Demoted to pantry-honest recipe design ("~$9, any supermarket") |
| v3 | Austere credentialism (no streaks, no game feel) | Half right: daily streaks on a weekly activity are structurally dishonest, and guilt-loops aimed at children are over the FTC line. But the evidence says commitment-cadence + **pre-loaded forgiveness** is the most powerful honest retention tool known (7+-day-streak users retain ~2.4×; streak *freezes* cut churn ~21%), and celebration of real competence *enhances* intrinsic motivation. The fix was re-basing to the weekly unit, not deletion (§7) |

---

## 5. The customer

**The user.** Core: ages 8–11 ("Mateo") — peak belts-and-badges age, progression-fluent, hungry for *forbidden competence gated by earned trust* (the real knife, the solo exam, the flame). Second register: 11–13 ("Zoe") — creator-native, allergic to anything kid-coded, joins through Dara's content, stays for credentials. Consciously conceded: 13+ boys, reachable later via the age-up track — but their standard is the design bar: *nothing in the product may be impossible for a 13-year-old to admit to.*

**The brand law** (kid panel, unanimous, adopted verbatim): never "kids/junior/little" user-facing; no mascots, cartoon chef hats, confetti-spam, or pre-written captions; credential aesthetics over game aesthetics wherever they conflict; when one register must serve all, err older — younger kids adopt older aesthetics, never the reverse. Kill test: *would a 12-year-old let a friend see this open on her phone?*

**The buyer.** Millennial parent, 33–45, HHI $100K+, already paying ~$731/child/yr for enrichment (youth sports ~$85/mo, music ~$155/mo). Segments that convert *and* retain: the enrichment investor (wants real skill, hates manipulation — gets printable mission cards and a plain-language skills ledger), the foodie parent of a gamer kid (converts instantly; retained only if the kid returns unprompted — that's what the Prep loop and seasons are for), the tween's parent (converts via the kid, who arrives through Dara's content). Excluded from paid targeting: scratch-cooking budget-constrained households (no willingness to pay, credible-sounding negative reviews) and anyone sold a screen-time *cure*.

**The second buyer: grandparents.** "She was on MasterChef — I watched that show" is gift rocket fuel. Requirements adopted from the gift-buyer persona: physical Gift-a-Year box, $199 prepaid, **never auto-renews**, progressive-tools safety pamphlet written for the parent, three-minute checkout, printable card for missed birthdays. Her objection-flip goes on the box: *"Craft-kit crates end up in the trash. This one feeds the family."*

---

## 6. The graveyard, named honestly — and the untested variable

- **Shipping food died:** Chef'd (2018), Yumble (twice), Foodstirs ($17.7M raised). Weekly *dinner* curricula quietly re-import the problem as parent shopping labor; weekend missions with pantry-honest design escape it.
- **Boxes plateaued:** Raddish — the category leader — bootstrapped a decade to ~$9M and quietly sold (2025); KiwiCo killed its own cooking crate; ATK shut its box and retreated to books. A box arrives whether or not the kid cooked: it neither rewards nor compounds.
- **Storefronts shrank:** Young Chefs Academy ~100+ → 26 units; Little Kitchen Academy raising and closing sites. After-school-only utilization can't carry rent.
- **Pure content converts nothing:** Nomster Chef (dead), MasterClass (inspiration ≠ skill), ChefClub (views monetized as merchandise), 27M-subscriber creators. Watching isn't a progression system.
- **The variable no corpse tested:** an **authored standard with failable, human-verified exams, physical credentials, and ceremony** — the structure that retains families for years offline (martial arts, Scouts, Kumon $1B+, School of Rock's nine-figure exit, youth sports/music at $85–155/mo) has never been built for cooking, at any age. It requires a credentialed teacher-founder to author it — the one asset this team has and the graveyard didn't.

---

## 7. The product

### The weekly rhythm
- **Prep (weekdays, 5–10 min, screen):** knife-skill drills, palate quizzes, technique videos with checks, mission planning. Prep gates *readiness* — it never earns progression. This is the honest daily thread that keeps the habit alive between stoves (the retention engine round 2 nearly deleted).
- **The Mission (weekend, kitchen, 30–60 min):** one order ticket at the kid's rank, chosen from three. Pantry-honest ("~$9, feeds 4, any supermarket"); the parent's exact job stated up front ("5 min: oven in, oven out"). Cook Mode: one step at a time, big greasy-finger buttons, technique video at the exact step it's needed, hands-free "next" and read-aloud, safety gates matched to parent-set ceilings.
- **The Pass (2 min, table):** the family taste panel gives structured verdicts (favorite element + one "next time"); the app generates a beautiful Result Card the *parent* shares to the family group chat. The audience is people who love the kid; the applause is for real food.

### The progression spine (the V1 disruption)
- **Heat** — the only progression currency, earned exclusively by real dishes cooked (diminishing on lazy repeats; "perfect re-cooks" count as mastery polish).
- **The Repertoire** — every dish gets a card: bronze on first cook, silver on a smooth unassisted re-cook, gold when you cook it from memory or teach it to someone. Bounded sets ("the 12 Knife-Skills dishes") for honest completionism. Beside it: a **technique tree** that lights as evidenced, and an **ingredient passport** (dietary breadth smuggled inside collection).
- **The Service Record** — a logbook page per cooked week (photo, dish, verdict). Milestones at 4 and 12 weeks; **two Family Passes pre-loaded per season** (the streak-freeze insight: forgiveness must already be in the pocket); a missed week is a gap in a logbook, never a broken counter; the headline number — weeks of service — only goes up.
- **Ranks & exams** — Commis → Line Cook → Sous Chef → Chef de Cuisine → Executive Chef. Exams are scheduled events, live-proctored, **failable**: the result is *pass* or **"Not Yet"** with a named gap and a two-mission plan to close it (most chefs pass Sous on the second attempt — that's what makes the first attempt mean something). Patches ship on passing; the **patch ceremony happens at the family dinner table**, with a 30-second commissioning script the parent reads. Burned dishes log honestly and can earn Battle Scars ("The Great Salt Incident") — a logbook that only records success is a lie.
- **Earned tools — the signature.** Tools unlock by demonstrated skill and are un-buyable through the child's interface: a peeler early (fast first win), **the chef's knife at the knife-skills exam — shipped in a presentation box only the kid may open, first cut after the commissioning script** — a thermometer, cast iron at the upper ranks. The Earned Blade is simultaneously loot (age 9), credential (age 12), rite of passage (parent), capability (educator), and an unfakeable marketing artifact (every unboxing is a testimonial).
- **The capstone:** the Line Cook exam is *cooking the family a full dinner, solo* — the v1 pride moment, preserved as the graduation every kid trains toward.

### Two skins, one spine
The kid picks the register (a theme choice, never an age label): **Adventure** — missions are quests, the exam is the Knife Trial, the tech tree is a map, the capstone is a boss fight ("feed four humans"); **Pro Kitchen** — tickets, a chef's logbook, brigade language, tighter tactile juice. Rank names, patch designs, and exam standards are identical across skins — a Sous patch means the same thing everywhere. The deep insight from the panels: the 12-year-old wasn't rejecting games, she was rejecting *being visibly managed by one*; the 9-year-old wasn't demanding XP, he was demanding drama and loot. Professional kitchen culture supplies the drama (The Bear made brigade aesthetics the least-cringe register available to a middle-schooler); the patch-and-knife pipeline supplies the loot.

### Family mechanics
Siblings are separate cooks in one **Household Brigade** (ranks age-normed at the exam level, like belt curricula); a senior sibling running sous on a junior's mission earns Mentor credit — teaching golds the card. At upper ranks the *parent takes a station under the kid's menu* for holiday services. The parent surface shows the shopping list, their (shrinking) supervision role, a plain-language skills ledger ("Maya now handles raw chicken safely"), ceremony scripts, and one north-star number: **dinners your kid has cooked this year**. All notifications go to the parent, and only logistics and celebration — the child's app never nags, and copy never deputizes the parent as guilt-proxy.

---

## 8. Gamified in a good way — the five principles

1. **Nothing is earned in the app.** If a mechanic can be fed without cooking, it's a bug.
2. **The score keeps the kid; the skill keeps the adult they become.** Mechanics are scaffolding that must always point at competence that outlives the subscription.
3. **Celebrate loudly, never nag.** Unlimited juice at the moment of real achievement — the stamp-thunk, the card-flip shine, the full-screen technique unlock, and above all the *physical* juice (patch envelope, knife box, embroidered apron: the highest-fidelity game juice that exists, and no competitor's app can render it). Zero manufactured urgency, guilt, or fear of loss. A trumpet, not an alarm clock.
4. **Failable is what makes it valuable.** A game you can't lose is a toy; a rank you can't fail is a sticker.
5. **The family is the game board.** The audience is the dinner table, the leaderboard is the fridge door, the endgame boss is dinner for four. No comparative leaderboards, ever — food shame between children with unequal kitchens is a dark pattern.

Evidence behind the design: streak *psychology* re-based to the weekly unit with pre-loaded forgiveness (Duolingo: 7+-day-streak users retain ~2.4×; freezes cut at-risk churn ~21% — and the freeze works because it's granted *before* the miss); rewards that inform enhance intrinsic motivation while rewards that control undermine it, with children more vulnerable than adults (Deci–Koestner–Ryan meta-analysis, 128 experiments) — which is why Heat certifies dishes and quizzes gate readiness without paying; ceremony data from martial arts (+22% retention when promotions became public events); the FTC's children's dark-pattern line (Epic/Fortnite, $520M) drawn as a hard product boundary: no urgency timers, no lives, no purchasable progress, no mystery boxes, no child-facing monetization surface at all.

---

## 9. Sage, under the hood — one standard, every kitchen

The teacher-gap diagnosis is the company's north star; the AI is its plumbing. **Sage** — the guide inside Chef Mode — personalizes over a locked curriculum: which three tickets to offer this kid (skills, allergies, family food culture, equipment, pace), when the exam is offered (readiness-gated so "Not Yet" is rare and never cold), how coaching is phrased (dry sous-chef warmth: "Nice. Now, gently." — "chef" as an earned honorific; never baby-talk, never guilt, never pretending to be a person).

### The Kitchen Profile: the curriculum comes to your kitchen

Accessibility is not a compliance checklist here — it's the curriculum's core mechanic, and it's how a grandmother always taught: with what's in *her* kitchen. At onboarding, parent and kid tell Sage about their kitchen **once** — staple foods, the family's cuisine, equipment, allergies, budget ceiling, the kid's reading level. Never a weekly fridge inventory (that's the hidden-chore trap the red team killed); a ten-minute setup that then shapes everything:

- **Economic:** missions default to what the household already stocks; **Zero-Shop missions** ("cook tonight from what's here") are a first-class category; every ticket respects the family's budget ceiling and prints its real cost. A kid in a rice-beans-and-masa household gets a curriculum built from rice, beans, and masa — never asked to buy salmon and miso to learn to sear.
- **Cultural:** **the skill spine is universal; the dishes are local.** Dara authors skills and exam standards; the dish layer instantiates each technique onto the household's actual food. The knife milestone can be evidenced on scallions, cilantro, or plátanos; "the crackle" learned on fried rice, arroz, or pan con tomate. Same rank, same exam bar, your family's food — the systemic answer to the after-school director's critique ("if the mission list is salmon-and-asparagus coded, my kids check out"), not a content-diversity patch. The credential never localizes; only the dishes do — that's what keeps the patch real everywhere.
- **Reading & age:** Cook Mode is read-aloud by default when wanted, visual-first, one step at a time in big type; Sage adapts sentence complexity to the reader. A struggling reader can earn the same rank as anyone.
- **Equipment:** no-oven, hot-plate, and microwave tracks — a full path to Line Cook exists for a kitchen with two burners and no stand mixer. (This also becomes the after-school/site SKU's backbone in V2.)
- **The life layer, light-touch:** every ticket carries its cost math, every dish its one-paragraph story (where it comes from, who made it first in your family), and Prep drills include food-literacy minutes — budgeting, planning, where food comes from — in Dara's original "culinary literacy" register. Woven in, never a second curriculum; the V1 razor holds.

**The safety architecture, as a consumer sentence: "Sage never invents a cooking step."** Every instruction, temperature, and time renders verbatim from Dara's chef-authored, food-safety-verified spine; allergen exclusions are deterministic filters, never model judgment; safety-critical steps use a slower, verbatim register and call the adult without shame. The AI's generative freedom is confined to selection, sequencing, pacing, and encouragement. *The recipes are human. The AI just knows your kid.* (This is also the durable wedge against free platform assistants: a hallucinated allergen substitution is a bad day for a general-purpose assistant and an extinction event for us — so we architected it out.)

**Positioning rule, tested:** AI is the third thing mentioned, always — (1) what the child does (cooks real food with real tools), (2) the human standard (Dara's curriculum, real exams), (3) "guided by a patient voice at the stove." Banned words: AI companion, AI friend, chatbot, smart, magical, engaging, edtech. Heritage-recipe capture ("record Grandma's dish before it's gone" — it enters the family's cookbook beside the kid's mastered dishes) is an acquisition hook and an emotional truth, not a "memory moat" slide.

---

## 10. The sin

Gavin's theory: every consumer product runs on one of the seven deadly sins. Ours is **Pride**, twice over — the kid's pride of earned, dangerous, real competence, and the parent's pride broadcast (the Result Card, the patch ceremony, the graduation dinner) — amplified by the oldest pride-delivery mechanism there is: public ceremony. Pride is the one sin that compounds with genuine skill, so the engagement loop and the customer's real interest point the same direction. That alignment is the structural difference between Duolingo and a slot machine, and it's why this can be both viral and wholesome.

---

## 11. Market

- **The wallet:** ~$25–30B/yr US kids-enrichment spend (33.3M families with children × ~$731/child/yr; youth sports alone ~$40B). Our true comparison set — martial arts, music, Kumon, Scouts — is the *stickiest* part of that wallet.
- **SAM:** ~8M US households with a food-engaged kid 6–14 and enrichment budget (25M in-band households × 71% extracurricular-active × ~46% food-engaged) × $150–300/yr blended ≈ **$1.2–2.4B/yr**, before the Academy tier or the adult track. (Flag, kept honest: no analyst publishes this category; this SAM is derived arithmetic, sanity-checked against the $2.8B NA cooking-class market and the $1–4B kids-subscription-box market.)
- **SOM (yr 5):** 1–3% ≈ **$25–70M ARR** (e.g., 60–150K memberships + 10–25K Academy seasons). Brackets: Raddish $9M (floor: box, no software, no dojo) · KiwiCo ~$100M (kit ceiling) · Outschool $200M ARR (live, no curriculum) · Kumon $1B+ (owned credentialed instruction).
- **The venture kicker:** the age-up arc. MasterChef Junior S1's audience is now 18–26; 71% of adult Gen Z say they want to learn to cook; adults are self-paying and fully digital. Same spine, aged-up ranks, the teacher they grew up watching.

---

## 12. Business model & GTM

| | Membership | Academy | Gift-a-Year |
|---|---|---|---|
| Price | $19/mo · $149/yr | $299 / 12-week season | $199 one-time, never auto-renews |
| Contains | Prep + missions + Cook Mode + ranks + patches + monthly live Service | 12-kid live cohort, human-graded exams, ceremony finale | Annual membership + starter box (apron, patch board, safety pamphlet — **no knife**) |
| Role | Volume + retention engine | The dojo, the margin, the credential's integrity | Q4 acquisition engine |

**Unit reality (directional, at modest scale):** membership at $228/yr carries ≈ $12 patches (2–3/yr, ~$4 shipped), ≈ $22 human exam-grading (2–3 exams × 15 min at $30/hr loaded), ≈ $6 amortized live Service (one-to-many), ≈ $8 inference/hosting, ≈ $10 support — **≈ $58 COGS, ~75% gross margin.** Academy at $299/season: ≈ $75 instructor (12 sessions ÷ 12 kids at $75/session), ≈ $30 grading, ≈ $20 ceremony/materials — **≈ $125 COGS, ~58% margin.** The human layer is affordable precisely because exams are rank-gated events, not weekly services.

Human exam-grading is deliberately in the paid tier: ranks verified by Dara's graders are a credential; ranks handed out by software are stickers. Tools (knife, cast iron) are parent-purchased at cost + margin but **only unlockable by rank** — revenue that strengthens the integrity instead of eroding it.

**GTM honesty (red team, adopted):** kids-D2C paid CAC is likely underwater at sector LTVs, so the media flywheel is a survival requirement — Dara produces mission-derived short-form 3×/week from day one; every mission is designed to generate a clippable money shot; zero paid spend until an organic CAC proxy exists. Every Earned Blade unboxing is a testimonial. COPPA architected day one (~$30–75K year-one compliance, budgeted); insurance quoted before the next investor meeting; Dara full-time at close is a stated condition of raising. **Never:** ads, child-facing purchases, perishables, auto-renewing gifts, leaderboards.

---

## 13. Risks and kill criteria (pre-registered)

| Risk | Honest statement | Test / kill |
|---|---|---|
| Demand is imaginary | Synthetic panels aren't customers | **V0 gate:** 3 Dara-taught cohorts sold out to non-friends at $299 within 6 weeks, or stop |
| The thesis is re-enrollment | A cohort that doesn't re-book is a camp, not a school | **>60% cohort re-enrollment**; below 40% = kill |
| Membership retains like the sector | Kids-subs converge to ~4-month lifetimes; the graveyard's physics may apply | ≥60% week-8 mission completion; **≥70% month-4 logo retention** on the first 100–200 non-friend families; sector-standard decay = stop, keep the Academy, kill the app |
| Dara doesn't scale | If NPS collapses under instructor #2, it's a lifestyle business | Instructor #2 cohort NPS within 10 points of Dara's by month 9; gates all hiring |
| Parent workload boomerang | Weekend missions can still become mom's chore | % of missions completed with ≤10 min parent involvement must rise monthly |
| Safety incident | One ER visit outweighs everything | Tools gated behind examined skill; heat behind parent ceilings; verbatim safety steps; insurance before fundraising; food-safety in every exam |
| The credential inflates | Grade-inflation would quietly kill the whole moat | Exam pass rates published internally; "Not Yet" rate must stay meaningfully non-zero; graders audited against Dara's rubric |
| COPPA / child data | Under-13 data + photos + (later) voice | Parent-executed sharing only; verifiable consent; compliance architecture before launch |
| Key-person risk | Dara is the face | The ranks, patches, and standard are the brand kids bond with; instructors pluralize the face from V2; the curriculum is the company |

---

## 14. Roadmap

- **V0 (weeks 0–10, no code):** three Dara-taught cohorts (Zoom + Stripe + printed mission cards), patch #1 shipped, showcase finale, re-enrollment measured. Validates price, curriculum, and the ceremony effect for the cost of a laptop.
- **V1 (months 3–9):** the membership app — Prep drills, mission tickets, Cook Mode, Heat/Repertoire/Service Record, ranks with human-graded exams, patch fulfillment, monthly live Service, parent surface, Gift-a-Year for Q4. Sage v1 = mission selection over the locked curriculum graph + read-aloud. Media flywheel running throughout.
- **V2 (months 9–18):** instructor #2 and the NPS gate; savory upper ranks (**the Line Cook family-dinner exam ships here**); seasons at full cadence; B2B pilots in after-school sites (free, co-designed, ingredient-stipended — the equity program done quietly before any press release).
- **V3 (18+ months):** instructor leverage at Academy scale, school/ESA licensing (evidence-rated — run the 60-family food-neophobia study with a university partner, ~$20K), heritage-recipe capture, and the **adult track**: same spine, aged-up ranks, the audience that watched her win now cooking their first dinner party.

---

## 15. Source appendix

**Founders:** [MCJ S1](https://en.wikipedia.org/wiki/MasterChef_Junior_(American_TV_series)_season_1) · [MasterChef S12](https://en.wikipedia.org/wiki/MasterChef_(American_TV_series)_season_12) · [CIA bio](https://www.ciachef.edu/cia-bios/dara-yu/) · [LAmag Q&A](https://lamag.com/tv/qa-dara-yu-the-youngest-and-first-angeleno-masterchef-winner/) · [Food For Yu](https://www.foodforyu.com/) · [CIA scholarship](https://ciachef.academicworks.com/opportunities/11519) · [Congee & Crullers](https://ca.style.yahoo.com/masterchef-star-pops-congee-crullers-190003207.html) · [Mill / Matt Rogers](https://techcrunch.com/2023/01/17/nest-co-founder-matt-rogers-new-startup-is-trash)

**Demand & pain:** [96%/33% survey](https://www.prnewswire.com/news-releases/nationwide-survey-reveals-family-cooking-activities-influence-healthy-eating-215654301.html) (2013 — flagged) · [Pew screen time 2025](https://www.pewresearch.org/internet/2025/10/08/how-parents-manage-screen-time-for-kids/) · [Common Sense tween census](https://www.commonsensemedia.org/press-releases/the-common-sense-census-media-use-by-tweens-and-teens-new-research-finds-youtube-videos-beat-out-tv-and) · [NPR home-ec decline](https://www.npr.org/sections/thesalt/2018/06/14/618329461/despite-a-revamped-focus-on-real-life-skills-home-ec-classes-fade-away) · [Salon 2024](https://www.salon.com/2024/02/04/we-need-home-economics-now-more-than-ever/) · [Adolescent cooking ability](https://www.sciencedirect.com/science/article/abs/pii/S1499404615006594) · [10-yr longitudinal](https://pmc.ncbi.nlm.nih.gov/articles/PMC6086120/) · [Veg-acceptance RCT](https://academic.oup.com/cdn/article/4/4/nzaa028/5775304) · [Appetite lab study](https://www.sciencedirect.com/science/article/abs/pii/S0195666314001573) · [CDC obesity](https://www.cdc.gov/nchs/data/hestat/hestat112.htm) · [Gen Alpha food content](https://foodinstitute.com/focus/cooking-up-a-storm-gen-alpha-kids-have-become-tiny-tastemakers/) · [Gen Z cooking videos](https://thespoon.tech/when-it-to-cooking-videos-gen-zers-love-tiktok-millennials-embrace-youtube/) · [Gen Z wants to learn](https://dfaingredients.com/trends/gen-z-eating-habits/) (vendor — flagged)

**Market sizing:** [Census families](https://fred.stlouisfed.org/series/TTLFMCU) · [childstats brackets](https://www.childstats.gov/americaschildren23/demo.asp) · [LendingTree enrichment spend](https://www.lendingtree.com/credit-cards/study/kids-extracurriculars/) · [Aspen youth sports](https://projectplay.org/news/2025/2/24/project-play-survey-family-spending-on-youth-sports-rises-46-over-five-years) · [Duolingo FY2025](https://investors.duolingo.com/news-releases/news-release-details/duolingo-surpasses-50-million-daily-active-users-grows-dau-36) · [Music lesson pricing](https://www.creativesoulmusic.com/blog/comprehensive-guide-to-understanding-music-lesson-costs-in-2024-1) · [UK food-ed gap](https://www.sustainweb.org/news/feb26-hungry-for-change-report-2026/)

**Competitors & benchmarks:** [Raddish](https://www.raddishkids.com/) · [KiwiCo Yummy Crate discontinued](https://boxes.hellosubscription.com/subscription-box/yummy-crate-by-kiwico/) · [ATK Young Chefs' Club](https://www.prnewswire.com/news-releases/americas-test-kitchen-empowers-kids-with-its-new-young-chefs-club-300911398.html) → [Little Passports licensing](https://www.littlepassports.com/subscription/kitchen-adventures/) · [Foodstirs](https://www.looper.com/1428277/sarah-michelle-gellar-whatever-happened-to-her/) · [Yumble](https://www.looper.com/1477930/whatever-happened-yumble-after-shark-tank/) · [Chef'd](https://www.grocerydive.com/news/grocery--chefd-gets-chopped-meal-kit-company-shuts-down/533850/) · [Young Chefs Academy FDD](https://sharpsheets.io/blog/young-chefs-academy-franchise-fdd-profits-costs/) · [Little Kitchen Academy closures](https://communityimpact.com/austin/north-northwest-austin/business/2024/07/09/little-kitchen-academy-closes-austin-location/) · [Sticky Fingers](https://stickyfingerscooking.com/) · [Charlie Cart](https://charliecart.org/portable-kitchen-teaching/) · [FoodCorps cuts](https://foodcorps.org/blog-americorps-changes/) · [Outschool](https://research.contrary.com/company/outschool) · [ChefClub](https://tracxn.com/d/companies/chefclub/__ZU8SgfgN109fSslzv3Lenlwqju5AF6I29Y2x6nzD5fc) · [Toca Boca](https://www.forbes.com/sites/dbloom/2024/11/20/toca-boca-tops-1-billion-downloads-of-its-games/) · [Nick DiGiovanni](https://sites.prh.com/knifedrop)

**Gamification & motivation science:** [Duolingo gaming principles / DAU](https://www.deconstructoroffun.com/blog/2025/4/14/duolingo-how-the-15b-app-uses-gaming-principles-to-supercharge-dau-growth) · [Streak mechanics](https://duolingo.deconstructoroffun.com/mechanics/streaks) · [Retention strategy](https://www.trypropel.ai/resources/blogs/duolingo-customer-retention-strategy) · [Notification-manipulation critique](https://webdesignerdepot.com/the-art-of-duolingo-notifications-the-subtle-manipulation-of-language-learners/) · [Engagement-vs-learning critique](https://gadallon.substack.com/p/duolingos-scaling-journey-education) · [Deci–Koestner–Ryan meta-analysis](https://journals.sagepub.com/doi/10.3102/00346543071001001) · [Overjustification effect](https://en.wikipedia.org/wiki/Overjustification_effect) · [Belt-progression retention](https://nestmanagement.co.uk/why-a-structured-belt-progression-system-improves-student-retention/) · [Ceremony retention data](https://blackbeltcrm.com/martial-arts-student-retention-belt-progression) · [FTC children's dark patterns](https://www.fenwick.com/insights/publications/ftcs-aggressive-enforcement-of-childrens-privacy-and-dark-patterns-a-cautionary-tale-and-simple-steps-companies-can-take-to-reduce-risk) · [Epic/Fortnite settlement](https://www.warner.senate.gov/public/index.cfm/2022/12/statement-of-u-s-sen-mark-r-warner-on-ftc-settlement-with-fortnite-creator-over-use-of-dark-patterns) · [SDT & gamification](http://donaldclarkplanb.blogspot.com/2022/10/ryan-and-rigby-gamification-and-self-determination-theory.html)

*Method note: every panel cited above is synthetic — simulated adversarial research, useful for finding objections cheaply, worth nothing as demand evidence. That's what V0 is for.*
