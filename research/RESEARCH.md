# Chef Mode — First-Principles Research (v2)

**What to build, who it's for, and why it wins.**
Prepared for Dara Yu (CEO) & Gavin Pola (CTO) · August 2026
*v2: rebuilt after a full square-zero pass — 13 synthetic customer personas, a three-investor red team, and an eight-path strategy scan. v1's thesis survived in parts; this document says plainly which parts died and why. The decision trail is in [DECISIONS.md](./DECISIONS.md).*

---

## 0. The answer, up front

**Build Chef Mode: the cooking academy for ages 8–13. Baking-first missions, a real belt system with live ceremony, and one graduation every kid is chasing — cooking their family a full dinner, solo.**

**Tagline: Earn the kitchen.**

- **The problem:** 96% of parents call cooking an essential life skill; 33% ever cook with their kids weekly. Home ec survives in ~25% of US high schools. Tweens average 5½ hours of screens a day while 56% of them watch food content — 46% have tried cooking something they saw. An entire generation watches cooking five feet from a kitchen nobody will let them run.
- **The product:** A two-tier academy. **Membership ($19/mo · $149/yr):** a weekend mission ticket at your rank (baking and assembly first — no knives, no weeknight stakes), a step-by-step Cook Mode, AI feedback on the bake you photograph, embroidered rank patches shipped when you pass exams, and a monthly live **Service** where Dara celebrates the week's rank-ups. **Academy cohorts ($299 / 8 weeks):** twelve kids, a live instructor (Dara first), live rank exams, a showcase finale — the dojo.
- **The spine:** the kitchen brigade — Commis → Line Cook → Sous Chef → Chef de Cuisine → Executive Chef. Rank exams are real cooking, judged "not yet" rather than failed, and the two most coveted unlocks are physical: **the real chef's knife ships only when you pass the knife-skills exam**, and the **Line Cook belt is earned by cooking your family a full dinner solo** — the pride moment as a milestone every kid trains toward, not a weekly obligation that collides with soccer.
- **Why baking first:** weekend-timed (no weeknight collision), shelf-stable ingredients (one normal grocery run — the perishables graveyard actually avoided, not displaced onto the parent), low stakes (a failed cake is a story; a failed dinner is a crisis at 6:45 on a Tuesday), the most shareable food genre kids know, squarely on Dara's CIA Baking & Pastry credential — and uniquely AI-gradeable, which is Gavin's moat to build.
- **Why it retains:** martial arts doesn't retain families for years because of belts — it retains because of the **dojo**: scheduled live instruction, a peer cohort, public ceremony, and a parent who gets to drop off and leave. Chef Mode ships the whole stack, not the metaphor.
- **The sequence:** revenue in weeks, not quarters. V0 is three Dara-taught cohorts sold on Zoom + Stripe to her warm audience — re-enrollment above 60% is the thesis test that precedes serious code.
- **The ceiling:** Kumon ($1B+), School of Rock (nine-figure exit), Outschool ($200M ARR with no owned curriculum or brand) — structured skill instruction for kids is a proven giant category, and cooking has no category king at any age. The age-up arc is built in: the kids who watched Dara win MasterChef Junior in 2013 are now 18–26, in first apartments, and 71% of them say they want to learn to cook.

---

## 1. Method

Two passes, per Tony Fadell's *Build*:

**Pass 1 (v1):** painkiller-vs-vitamin screening of Dara's raw vision, three research sweeps (founders, competitive landscape, market data), first product thesis: "a kid cooks one family dinner a week."

**Pass 2 (square zero):** question everything, including our own concept. We ran:
- a **six-parent synthetic panel** (personas spanning $58K–$400K HHI, suburban/rural/urban, picky eaters, gamer kids, teens) reacting to four concept shapes, with a deliberate hidden-workload probe;
- a **seven-voice user/channel/expert panel** (kids 9, 12, 13; a grandparent gift-buyer; a pediatric dietitian; an after-school director; a churned Raddish subscriber);
- a **three-investor red team** (consumer-subscription specialist, kids-brand operator, contrarian partner) instructed to kill the pitch;
- an **eight-path strategy scan** rescoring the concept against every credible alternative (co-op family product, baking-first, live academy, Gen Z adult, B2B, media-first, AI sous-chef, hybrids).

Synthetic research is not customer discovery — it's a cheap way to find the objections real customers will have, before spending months finding them expensively. Everything below that survived did so against active attack; the five Build principles (painkiller not vitamin; story before product; whole-journey design; V1 disrupts one thing; opinion-driven, data-checked with pre-registered kill criteria) remain the decision lens.

---

## 2. The founders — and why this is unfair founder-market fit

### Dara Yu — CEO
- Runner-up on **MasterChef Junior Season 1** (2013) at age 12; came up through LA kids' cooking camps before that.
- Winner of **MasterChef Season 12 "Back to Win"** (2022) — the **youngest champion in US history**, and the only person ever to go from MasterChef Junior to winning the adult show ([Wikipedia](https://en.wikipedia.org/wiki/MasterChef_(American_TV_series)_season_12)).
- **Culinary Institute of America, Baking & Pastry Arts, high honors** — the credential is pastry, and v2's baking-first curriculum finally makes it load-bearing. Kitchen experience: A.O.C., The Tasting Kitchen, Bouchon Bakery, Dominique Ansel ([CIA bio](https://www.ciachef.edu/cia-bios/dara-yu/)).
- **Already a working culinary educator:** instructor at The Gourmandise School (Santa Monica), founder of a CIA scholarship for young chefs, Food For Yu consulting brand, heritage pop-ups (Congee & Crullers, from her grandmother's recipes). She teaches paying students every week — V0 is her existing practice, productized.
- ~61K Instagram. Honest read from the red team: that is credibility, not distribution. The media flywheel is a job to do, not an asset in hand.

### Gavin Pola — CTO
- **MasterChef Junior Season 1 contestant** (2013, age 10) — the same season. They met there.
- UCLA Mathematical Economics '24; founded Gryphon Ventures; **Applied AI & GTM at Mill** — the food-tech company from Nest co-founder Matt Rogers. The AI bake-feedback engine (§7) is his core build and the company's technical moat.

### Why the pairing is the strategy
Every asset is load-bearing in v2: Dara's pastry credential is the curriculum; her teaching practice is the delivery; her championship is the brand; Gavin's AI is the margin engine; their shared origin is the story: **two kids met at twelve as competitors on a cooking show for children. She became the youngest MasterChef champion in history and a professional culinary educator; he became an AI builder at a Nest founder's food-tech company. Now they're building the academy they wish had existed — where the generation that watches cooking all day finally learns to cook, taught by the person every kid already watched win.**

---

## 3. The problem, quantified

*(Load-bearing numbers, all sourced in §14; vintage flags noted.)*

**Parents believe it and can't transmit it.** 96% of US parents say it's important their children learn to cook; only 33% cook with their kids weekly (survey is 2013-vintage — our oldest number, flagged; the institutional collapse since only widens the gap it describes). The #1 stated reason to cook with kids: teaching a life skill.

**The institution that did this is gone.** Home ec / FCS enrollment fell ~38% in a decade; only ~25% of US high schools still offer a course. Downstream: ~15% of adolescents can't prepare a meal without help; 28% of US adults say they can't cook.

**Screen-time pain is at policy level.** Tweens 8–12 average 5h33m/day of entertainment screens; 86% of parents of kids ≤12 call managing it a day-to-day priority (Pew, Oct 2025).

**The kids are already obsessed — as spectators.** 56% of Gen Alpha watch food content; 46% have tried cooking something they saw. Nick DiGiovanni: 27M subscribers. Feastables: ~$250M revenue. The supply side of kid food culture is 100% watching, 0% curriculum.

**The health evidence is real but must be claimed honestly** (our dietitian persona's line, adopted as policy): kids are demonstrably **more willing to try foods they cook themselves** — cooking involvement improves vegetable acceptance, reduces food neophobia, and builds cooking self-efficacy in RCTs; adolescent cooking skill predicts diet quality ten years later. We never claim "eat better," we never let plate scores touch what anyone eats (technique, effort, presentation only), and food-safety certification is built into rank exams.

---

## 4. What we tested — and what died

This section is the heart of the square-zero pass. Four v1 claims were killed by the panels and red team; naming them is what makes the rest of the document trustworthy.

### Died #1: "The kid cooks dinner = the parent gets relief."
The hidden-workload probe was brutal: with shopping, weeknight supervision, and cleanup counted, the weekly-family-dinner product was **net relief for one of six parent households**. Worse, "relief" marketing sets a promise month 2 contradicts — converting quiet churn into resentful churn. *Replacement:* Chef Mode is honestly a **premium enrichment activity whose trajectory is independence**. Supervision provably decays by design; every mission states the parent's actual job ("your job tonight: 5 minutes — oven in, oven out"); and the night off arrives as a **graduation** (the Line Cook dinner exam), not a week-one promise.

### Died #2: The weekly family dinner as the core unit.
Dinner is the highest-stakes slot in the home: a failed mission ruins the family's actual meal at 6:45 PM with hungry siblings, and a fixed weeknight ritual loses to soccer season, December, and summer. The panel's calendar-collision objection was near-universal. *Replacement:* **weekend missions** (baking/assembly first), flexible scheduling, vacation freezes, summer programming — and the family dinner preserved as the belt exam every kid trains toward. Same pride, none of the weekly stakes.

### Died #3: The knife in the signup kit.
The operator-investor called a blade shipped to 8-year-olds at signup "uninsurable-grade liability with zero retention function"; the grandmother persona's first question was "a real knife? for a nine-year-old?" *Replacement:* **the knife is earned** — it ships when the kid passes the supervised knife-skills exam, with documented progression. This is simultaneously safer, insurable, more giftable, and a better story: the product's deepest hook for kids is *forbidden competence gated by earned trust*, and the earned knife is that hook made physical.

### Died #4: Belts without a dojo.
The strategist's sharpest cut: martial arts retains families 2–4 years because of scheduled live instruction, a peer cohort, public ceremony, and a parent who drops off and leaves. v1 copied the belts and skipped the dojo — "ranks without ceremony are a progress bar, and progress bars don't retain ten-year-olds past week six." *Replacement:* the live layer is core, not garnish — monthly live Services in the membership, live cohorts and live exams in the Academy tier.

### Survived, against attack:
- **The mission/rank/exam engine.** The solo rank exam was the single most respected mechanic across every kid persona (9, 12, and 13 alike): "a solo practical exam is a flex."
- **The brigade.** Cool at 8–10 as belts-and-badges; cool at 11–13 *as credential* (real French terms read as insider knowledge — "Commis" gets an instant gloss, never a dumbing-down).
- **Physical patches** — provided they look like vintage French workwear, not scouting-for-children.
- **The churned-Raddish-subscriber fit** — the strongest single datapoint in the panels. Why she quit Raddish: it was on *her* plate, it never progressed, it never touched a real outcome. The academy fixes all three, and she said so.
- **The name.** "Chef Mode" tested older and better than anything with "family" or "kids" in it.

---

## 5. The customer

### The user
- **Core: ages 8–11** ("Mateo") — peak belts-and-badges age, Minecraft progression fluency, forbidden-competence hunger. The mission drop with a 60-second trailer is his beg-your-mom mechanism.
- **Second register: ages 11–13** ("Zoe") — baking-TikTok native, allergic to anything kid-coded, follows creators not apps. She joins through Dara's content, stays for credentials ("Certified: Viennoiserie II" on a clean card = flex), and demands the brand law below.
- **Consciously conceded: 13+ boys** ("Jayden") — hardest cold acquisition in kids' consumer; reachable later via the adult track. But his standard is the design bar: *nothing in the product should be impossible for a 13-year-old to admit to.*

### The brand law (from the kid panel, adopted verbatim)
Never "kids," "junior," "little" anywhere user-facing. No mascots, cartoon chef hats, confetti, XP jingles, or pre-written share captions. Credential aesthetics, not game aesthetics. One visual register serving 8–13 must err older — younger kids adopt older aesthetics, never the reverse. Kill line: *would a 12-year-old let a friend see this open on her phone?*

### The buyer
Millennial parent, 33–45, HHI $100K+, already paying for enrichment (~$731/child/yr average; $85–155/mo for sports or music). Segments that convert and retain: the **enrichment investor** (Priya — wants real skill, hates gamification: give her the printed mission cards and the skill ladder she can narrate), the **foodie parent of a gamer kid** (Dave — converts instantly; retained only if the kid checks the app unprompted, so the mission-drop loop must have real teeth), the **tween's parent** (Tanya — converts via her daughter, who arrives through Dara's TikTok). The **single-parent capable-kid household** (Marcus) converts at the annual price with pantry-honest recipes. **Excluded from paid targeting:** scratch-cooking budget-constrained households (no willingness to pay, credible-sounding negative reviews) and any marketing that promises a screen-time cure.

### The second buyer: grandparents
"She was on MasterChef — I watched that show" is gift rocket fuel. Requirements from the Linda persona, adopted: a physical **Gift-a-Year box** ($199, prepaid, *never* auto-renews), progressive knife system spelled out in a parent-readable pamphlet, three-minute checkout, printable gift card for missed birthdays. Her objection-flip line goes on the box: *"KiwiCo crafts end up in the trash. This one, the family eats."*

---

## 6. Competitive landscape: the graveyard, named honestly

The red team's rule, adopted: don't say "the category cleared" — show the graveyard and name the one variable no corpse tested.

- **Shipping food died:** Chef'd (dead 2018), Yumble (dead twice), Foodstirs ($17.7M raised, dead ~2022). And the subtler version: a weekly *dinner* curriculum quietly re-imports the perishables problem as parent shopping labor. Baking-first genuinely escapes it — flour, butter, sugar, eggs, one normal grocery run.
- **Boxes plateaued:** Raddish — the category leader — bootstrapped a decade to ~$9M and sold quietly (2025). KiwiCo killed its own cooking crate. ATK shut its box and retreated to books/licensing. A box arrives whether or not the kid cooked; it neither rewards nor compounds.
- **Storefronts shrank:** Young Chefs Academy ~100+ units → 26; Little Kitchen Academy raised ~$15M and is closing sites. After-school-only utilization can't carry rent. (Sticky Fingers — asset-light, in-school, 330+ schools — is the in-person model that works, and our eventual B2B channel echoes it.)
- **Pure content converts nothing:** Nomster Chef (dead), MasterClass (inspiration, not skill), ChefClub (billions of views monetized as merchandise), 27M-subscriber creators. Watching isn't a progression system.
- **The untested variable:** structured **live instruction + earned credential + real-world output** for cooking. That's not white space by accident — it's the shape that requires a credentialed teacher-founder to start, which is the one asset this team has and the graveyard didn't. Benchmarks for the shape: Kumon ($1B+), School of Rock (nine-figure exit on live academy + progression for a creative skill), Outschool ($200M ARR on live kids' classes with no owned curriculum), youth sports/music at $85–155/mo — the largest, most durable spend categories in the enrichment wallet are all *live + progressive + ceremonial*.

---

## 7. The product

### Membership — $19/mo or $149/yr (per family, siblings included)
The weekly loop, weekend-timed:
1. **The drop.** A new mission ticket lands with a 60-second trailer (MrBeast-thumbnail energy for the 8–10 register, moody technique-film energy for 11–13). Three tickets open at your rank; pick one. Pantry-honest: every ticket shows *"~$9 of ingredients, any supermarket"* and the parent's exact job (*"5 min: oven in, oven out"*).
2. **Cook Mode.** One step at a time, big type, technique video at the exact step it's needed, timers, safety gates matched to parent-set ceilings.
3. **The money shot.** Every mission ends in a photograph-able result — the lamination pull, the crumb shot, the mirror glaze. The kid photographs it; the **AI reviews the bake** (crumb structure, browning, lamination layers — baking is precise, visual, and repeatable, which makes it uniquely machine-gradeable) and returns Dara-calibrated feedback plus a beautiful exportable result card. No in-app social feed; parent-executed sharing; COPPA-clean by architecture.
4. **Progression.** Skills bank toward rank exams. Exams are readiness-gated — the app doesn't offer one until telemetry says the kid will pass; the only grades are *pass* and *not yet*; patches ship on passing. **The knife exam ships the knife. The Line Cook exam is dinner for the family, cooked solo.**
5. **The Service.** Monthly live ceremony — Dara (later, instructors) celebrates rank-ups by name, demos next month's signature technique, answers kid questions. Ceremony is the retention event; kids attend because their name might be called.

### Academy — $299 per 8-week cohort
Twelve kids, one live instructor, weekly sessions, live rank exams, a showcase finale families attend. Dara teaches the first cohorts; the codified curriculum + AI feedback then leverage Dara-trained instructors (the Outschool lesson: live kids' classes clear the market at $15–25/session; ours carry an owned curriculum and a credential). The Academy is simultaneously the premium tier, the retention dojo, and the recurring test of the company's scaling question.

### The parent product (a designed second user, not just a payer)
Weekly two-line brief, prep-ahead flags, "the one moment to praise tonight," supervision-decay tracker ("Maya has done the last 3 bakes with zero help"), safety ceilings, spend transparency, vacation freeze.

---

## 8. The sin, still Pride — now with ceremony

The seven-sins answer survives v2 unchanged in substance and stronger in mechanism: the product monetizes **pride** — the kid's pride of earned, dangerous, real competence; the parent's pride broadcast (result cards, patch ceremonies, the graduation dinner); now amplified by the only sin-delivery mechanism older than software: **public ceremony**. Pride remains the one sin that compounds with genuine skill, which is why the engagement loop and the customer's real interest point the same direction — the structural difference between Duolingo and a slot machine.

---

## 9. Market

- **Wallet (TAM context):** ~$25–30B/yr US kids-enrichment spend (33.3M families with children; ~$731/child/yr average; youth sports alone ~$40B by industry count). The academy's real comparison set — music lessons, martial arts, Kumon, youth sports — is the *largest and stickiest* part of that wallet.
- **SAM:** ~8M US households with a food-engaged kid 6–14 and enrichment budget (25M in-band households × 71% extracurricular-active × ~46% food-engaged) × $150–300/yr blended ≈ **$1.2–2.4B/yr** — before the adult track. (Honest flag, kept from v1: no analyst publishes this category; the SAM is derived arithmetic, sanity-checked against the $2.8B NA cooking-class market and $1–4B kids-box market.)
- **SOM (yr 5):** 1–3% of SAM ≈ **$25–70M ARR** — e.g., 60–150K memberships plus 10–25K annual Academy seats. Floor/ceiling brackets: Raddish $9M (box, no software, no live) · KiwiCo ~$100M (kit ceiling) · Outschool $200M ARR (live, no curriculum) · Kumon $1B+ (what owning credentialed skill instruction looks like).
- **The venture kicker:** the age-up arc. MasterChef Junior S1 aired in 2013 — its audience is now 18–26; 71% of adult Gen Z say they want to learn to cook; adults are self-paying (no buyer/user split) and fully digital. Same engine, aged-up belts.

---

## 10. Business model

| | Membership | Academy | Gift-a-Year |
|---|---|---|---|
| Price | $19/mo · $149/yr | $299 / 8 weeks | $199 one-time, never auto-renews |
| Contains | Weekly missions, Cook Mode, AI bake review, patches, monthly live Service | 12-kid live cohort, live exams, showcase | Annual membership + starter box (apron, patch board, pamphlet — **no knife**) |
| COGS shape | Software + ~$3 patches on achievement | Instructor hours (Dara → trained instructors) | ~$30 box |
| Role | Retention engine, volume | Dojo, premium, validation vehicle | Q4 acquisition engine |

Economics honesty (from the red team, kept): kids-D2C paid CAC is likely underwater at sector LTVs, so **the media flywheel is a survival requirement, not a growth garnish** — Dara produces mission-derived short-form 3×/week from day one; every mission is designed to generate clippable content; zero paid spend until an organic CAC proxy exists. COPPA is architected day one (~$30–75K year-one legal/compliance, budgeted); insurance quotes precede the next investor meeting; Dara full-time at close is a stated condition of raising. **Never:** ads, kid-targeted purchases, perishables, auto-renewing gifts.

---

## 11. Why now

1. **Peak chef-as-hero culture for this age group** — The Bear, a decade of MasterChef Junior residue, 27M-subscriber kid-chef creators, Feastables at $250M — all spectator, none participatory.
2. **Screen-time backlash became policy** — 86% of parents actively managing it; phone bans spreading; parents shopping for structured off-screen identity.
3. **Home ec is extinct** and 2025's federal cuts (FoodCorps −40%) gutted the nonprofit fallback — when institutions return to food education, they'll license, and the consumer brand that owns the category gets the call.
4. **AI just made the moat buildable** — photo-based technique feedback calibrated by a champion educator was a moonshot in 2019 and is a two-person build in 2026. Baking's visual precision makes it the one culinary domain where AI grading works *today*.
5. **The founder window is open** — Dara at peak credibility with a working educator practice and no scaled product; her original audience aging into the expansion market on schedule.

---

## 12. Risks and kill criteria (pre-registered)

| Risk | Honest statement | Test / kill criterion |
|---|---|---|
| Demand is imaginary | Synthetic panels aren't customers | **V0 gate:** 3 cohorts sold out to non-friends at $299 within 6 weeks of announcement, or stop |
| The thesis is re-enrollment | A cohort that doesn't re-book is a camp, not an academy | **>60% cohort re-enrollment** into the next session; below 40% = kill |
| Membership retains like the sector (4-month lifetimes) | The graveyard's physics may apply to us | ≥60% week-8 mission completion; **≥70% month-4 logo retention** on the first 100–200 non-friend families; sector-standard decay = stop and pivot to Academy-only |
| Dara doesn't scale | If NPS collapses under instructor #2, it's a lifestyle business | Instructor #2 cohort NPS within 10 points of Dara's by month 9 — this gates all hiring |
| Parent workload boomerang | Even weekend missions can become mom's chore | Track % of missions completed with ≤10 min parent involvement; it must rise monthly |
| Safety incident | One ER visit outweighs everything | Knife gated behind examined skill; heat gated by parent ceilings; insurance quoted before fundraising; food-safety curriculum in every exam |
| Key-person brand risk | Dara is the face | Ranks/patches/missions are the brand kids bond with; instructors pluralize the face from V2; the curriculum is the company |
| COPPA | Under-13 data + photos | Parent-executed sharing only; verifiable consent flow; compliance architecture before launch, not after |

---

## 13. Roadmap

- **V0 (weeks 0–10, no code):** Three Dara-taught baking cohorts, ages 8–13, sold to her audience on Zoom + Stripe. Patch #1 shipped, showcase finale held, re-enrollment measured. This validates price, curriculum, and the ceremony effect for roughly the cost of a laptop.
- **V1 (months 3–9):** Membership app — mission tickets, Cook Mode, ranks, AI bake review v1, monthly live Service, parent surface, Gift-a-Year for Q4. Media flywheel running 3×/week throughout.
- **V2 (months 9–18):** Instructor #2 + the NPS gate; savory tracks unlock at upper ranks (**the Line Cook dinner exam ships here** — the family-dinner pride moment, earned); B2B curriculum pilots (after-school sites, free, co-designed, ingredient-stipended — the equity program done quietly and honestly before any press release).
- **V3 (18+ months):** Instructor marketplace leverage, school/ESA licensing (evidence-rated — run the 60-family neophobia study with a university partner, ~$20K), and the **adult Gen Z track**: same engine, aged-up belts, the audience that watched her win now cooking their first dinner-party menu.

---

## 14. Source appendix

**Founders:** [MCJ S1](https://en.wikipedia.org/wiki/MasterChef_Junior_(American_TV_series)_season_1) · [MasterChef S12](https://en.wikipedia.org/wiki/MasterChef_(American_TV_series)_season_12) · [CIA bio](https://www.ciachef.edu/cia-bios/dara-yu/) · [LAmag Q&A](https://lamag.com/tv/qa-dara-yu-the-youngest-and-first-angeleno-masterchef-winner/) · [Food For Yu](https://www.foodforyu.com/) · [CIA scholarship](https://ciachef.academicworks.com/opportunities/11519) · [Congee & Crullers](https://ca.style.yahoo.com/masterchef-star-pops-congee-crullers-190003207.html) · [Mill / Matt Rogers](https://techcrunch.com/2023/01/17/nest-co-founder-matt-rogers-new-startup-is-trash)

**Demand & pain:** [96%/33% survey](https://www.prnewswire.com/news-releases/nationwide-survey-reveals-family-cooking-activities-influence-healthy-eating-215654301.html) (2013 — flagged) · [Pew screen time 2025](https://www.pewresearch.org/internet/2025/10/08/how-parents-manage-screen-time-for-kids/) · [Common Sense tween census](https://www.commonsensemedia.org/press-releases/the-common-sense-census-media-use-by-tweens-and-teens-new-research-finds-youtube-videos-beat-out-tv-and) · [NPR home-ec decline](https://www.npr.org/sections/thesalt/2018/06/14/618329461/despite-a-revamped-focus-on-real-life-skills-home-ec-classes-fade-away) · [Salon 2024](https://www.salon.com/2024/02/04/we-need-home-economics-now-more-than-ever/) · [Adolescent cooking ability](https://www.sciencedirect.com/science/article/abs/pii/S1499404615006594) · [10-yr longitudinal](https://pmc.ncbi.nlm.nih.gov/articles/PMC6086120/) · [Veg-acceptance RCT](https://academic.oup.com/cdn/article/4/4/nzaa028/5775304) · [Appetite lab study](https://www.sciencedirect.com/science/article/abs/pii/S0195666314001573) · [CDC obesity](https://www.cdc.gov/nchs/data/hestat/hestat112.htm) · [Gen Alpha food content](https://foodinstitute.com/focus/cooking-up-a-storm-gen-alpha-kids-have-become-tiny-tastemakers/) · [Gen Z cooking videos](https://thespoon.tech/when-it-to-cooking-videos-gen-zers-love-tiktok-millennials-embrace-youtube/) · [Gen Z wants to learn](https://dfaingredients.com/trends/gen-z-eating-habits/) (vendor survey — flagged)

**Market sizing:** [Census families](https://fred.stlouisfed.org/series/TTLFMCU) · [childstats age brackets](https://www.childstats.gov/americaschildren23/demo.asp) · [LendingTree enrichment spend](https://www.lendingtree.com/credit-cards/study/kids-extracurriculars/) · [Aspen youth sports](https://projectplay.org/news/2025/2/24/project-play-survey-family-spending-on-youth-sports-rises-46-over-five-years) · [Duolingo FY2025](https://investors.duolingo.com/news-releases/news-release-details/duolingo-surpasses-50-million-daily-active-users-grows-dau-36) · [Music lesson pricing](https://www.creativesoulmusic.com/blog/comprehensive-guide-to-understanding-music-lesson-costs-in-2024-1) · [UK food-ed gap](https://www.sustainweb.org/news/feb26-hungry-for-change-report-2026/)

**Competitors & benchmarks:** [Raddish](https://www.raddishkids.com/) · [KiwiCo Yummy Crate discontinued](https://boxes.hellosubscription.com/subscription-box/yummy-crate-by-kiwico/) · [ATK Young Chefs' Club](https://www.prnewswire.com/news-releases/americas-test-kitchen-empowers-kids-with-its-new-young-chefs-club-300911398.html) → [Little Passports licensing](https://www.littlepassports.com/subscription/kitchen-adventures/) · [Foodstirs](https://www.looper.com/1428277/sarah-michelle-gellar-whatever-happened-to-her/) · [Yumble](https://www.looper.com/1477930/whatever-happened-yumble-after-shark-tank/) · [Chef'd](https://www.grocerydive.com/news/grocery--chefd-gets-chopped-meal-kit-company-shuts-down/533850/) · [Young Chefs Academy FDD](https://sharpsheets.io/blog/young-chefs-academy-franchise-fdd-profits-costs/) · [Little Kitchen Academy closures](https://communityimpact.com/austin/north-northwest-austin/business/2024/07/09/little-kitchen-academy-closes-austin-location/) · [Sticky Fingers](https://stickyfingerscooking.com/) · [Charlie Cart](https://charliecart.org/portable-kitchen-teaching/) · [FoodCorps cuts](https://foodcorps.org/blog-americorps-changes/) · [Outschool](https://research.contrary.com/company/outschool) · [ChefClub](https://tracxn.com/d/companies/chefclub/__ZU8SgfgN109fSslzv3Lenlwqju5AF6I29Y2x6nzD5fc) · [Toca Boca 1B downloads](https://www.forbes.com/sites/dbloom/2024/11/20/toca-boca-tops-1-billion-downloads-of-its-games/) · [Duolingo retention mechanics](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) · [Nick DiGiovanni](https://sites.prh.com/knifedrop)

*Method note: the persona panels, red team, and strategy scan in §1 are synthetic (simulated) research runs — cheap objection-discovery, not customer evidence. V0's sold-out-cohort gate exists precisely because none of this counts until strangers pay.*
