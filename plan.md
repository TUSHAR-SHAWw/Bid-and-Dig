# PLAN.md — Bid and Dig (dig-site auction game)

> RESUME PROTOCOL (read first, every new session)
> 0. Read `handoff.md` FIRST (exact state, parallel lanes, contracts, merge protocol).
> 1. Read this file fully. 2. Open `index.html` (the single deliverable). If missing, start at M0.
> 3. Find the first unchecked milestone in **§9 Milestones**. Do only that milestone (or part of it).
> 4. After each turn: tick checkboxes, update **§10 Status**, append one line to **§11 Log**.
> 5. Never rewrite the whole file; edit by section marker with str_replace (see §4).

## 0. Working rules (from the user)
- **Every turn that changes anything: update `handoff.md` (state, next task, changelog, Build ID in index.html's first comment) and present ALL THREE files with present_files, in this order: plan.md, handoff.md, index.html.**
- Multi-account/parallel work: follow handoff.md §4 lanes (edit only owned section markers) and §6 merge protocol.
- Do NOT explain each step. Work silently, then end every turn with a **quick summary (max 5 lines)**: what was done, what is next.
- If a needed input is missing, ASK before filling it in. Do not invent unconfirmed decisions; mark them PROPOSED and ask.
- Deliverable = ONE standalone HTML5 file (`index.html`): inline CSS + JS, no external assets, no CDN, no build step.
- Landscape only. Target platform: browser (2D HTML5). **No CrazyGames SDK / platform-SDK code or notes** (user decision); no ads or ad buttons at all.
- Visual target (user decision): look and layout as close to the Bid Boss screenshots as possible (see §3b). Limits: draw all art fresh in code (no traced/copied assets), own game name/logo, own text strings, item and rival names.
- Content: war relics = neutral, non-functional items only (helmets, medals, tags, canteens, letters, generic invented insignia). No real hate symbols, no weapons.

## 1. Concept (CONFIRMED by user)
- Player bids on a **dig site** against bot rivals, then digs it up (quick reveal, not a mini-game) to find fossils, ores, gems, meteorites, relics, war relics, junk, fakes.
- Same loop as Bid Boss: scan (inspect) → bid vs bots → reveal → resell → profit → level up → unlock sites/upgrades → collection.
- Many different finds: the more variety the better (target 150+ items).
- Sites are theme-based; a shared **common pool** of finds can appear at any site.
- 2D, landscape only, quick-reveal dig.
- Full Bid Boss-style meta (CONFIRMED): daily gift + streak, daily missions, goal, upgrades (equipment + prestige perks), collection, Rebirth (prestige), weekly profit. **No ads.**

## 2. Reference: Bid Boss screens to mirror structurally (not visually)
Frame: [the left rail in the screenshots = platform wrapper, NOT part of the game: do not build it]; top bar (logo, level chip + XP bar + rank title, cash, language, help, mute).
Screens: HQ · How-to-play popup · Site select carousel · Inspect · Bid · Sold/Reveal · Collection · Upgrades.
HQ has: scene panel + best-finds shelf, 4 stat tiles (units bought, total profit, best deal, collection x/N), ~~rewarded-ad cash button~~ [OMIT: no ads], daily gift + streak, 3 daily missions, next-unlock goal, weekly profit, big buttons Auctions / Upgrades / Collection, Rebirth (prestige).
Site card: name, starting bid, value range, sample item icons, rarity stars, rival avatars, Go; locked cards show level required + rank title.
Bid panel: current bid, leader, red timer bar, rival list (In the race / Out / amount), Bid-next button, custom amount + OK, Pass, ~~"expert opinion" ad hint button~~ [OMIT].
Reveal panel: SOLD banner → items listed one by one with value → Paid / Resale / Profit(or Loss) → floating "JACKPOT +$" or "OUCH $" → [no ad buttons] → Next unit / Back to HQ.
Collection: silhouettes "???", rarity-coloured borders, discovered x/N, limited-time set, ~~ad for hint~~ [OMIT].
Upgrades: Equipment (bought with cash) + Prestige perks (unlock by level).

## 3. Tech spec (PROPOSED, confirm if user objects)
- Stage: fixed design size **1200×675 (16:9)**, scaled to fit window (letterbox), landscape only; show "rotate device" overlay in portrait.
- UI = DOM/CSS (panels, buttons). Dig/scan scene = `<canvas>` (cross-section with strata, scanner light, item sprites).
- Item art = procedural inline SVG/canvas shapes from a data map (no image files). Flat vector, thick dark outline, Bid Boss-like palette (see §3b); site scenes use earthy tones (sand, clay, slate, teal, amber).
- Audio = WebAudio synthesis only (no files): ~49 sfx, X-ray hum, one looping music track (16 bars, 104 BPM). Sound button mutes everything; music button toggles music only. Both persisted.
- Save = `localStorage` key `bidanddig_save_v1` with `{v, cash, xp, level, stats, collection, upgrades, missions, daily, prestige, settings}`; always try/catch; migrate by `v`.
- **No ads of any kind** (user decision): no ad buttons, no ad stubs, no SDK.
- Language: English only for now (leave `T()` string helper so translation is possible later).
- RNG: seedable `rng()` so units are reproducible in debugging.

## 3b. Visual spec (from the screenshots; tunable, all drawn fresh)
- **Topbar** (~9% height, dark, bottom border): wordmark "BID AND DIG" (white + yellow two-tone, own logo mark), level chip (avatar, "Lv. N · Rank", thin yellow XP bar), cash pill (gold coin + green amount), language chip (yellow outline), ? button, sound button. No left rail.
- **Background/panels:** near-black navy gradient page; panels ~#1e1a33, 1–2px faint light border, 18–22px radius. Scene panel = left ~64% width with thick rounded frame; right column ~31% = stacked rounded cards.
- **Colour roles:** primary button = yellow gradient (#ffc933→#ffb300) with darker 4px bottom edge, dark bold text; money/profit = green (#3ddc97); loss/Pass/timer bar = red (#ff5266); accent = violet (#7a5cff). Rarity colours: Common grey · Uncommon green · Rare blue · Epic purple · Legendary gold.
- **Type:** rounded geometric sans (Poppins/Nunito-like; local fallback stack `Poppins,Nunito,'Segoe UI',system-ui,sans-serif`), weights 600–800, big bold numbers.
- **Scene panel:** unit-name tab pinned top-centre (red/orange label, own naming e.g. "Pit D-88"); hanging lamp + cobweb corners; ground strata instead of garage floor; bottom strip with site chip (name · value range in yellow) + two small progress dashes; item price tags = light rounded pills with bold dark numbers above each item.
- **Right column cards:** rival rows = round avatar + name + status ("In the race" / "Out" dimmed / bid amount); current leader row = yellow border; player row = dashed border; current-bid card with big yellow amount + red timer bar; big yellow Bid button, custom amount box + OK, red Pass.
- **Reveal:** big floating text, green "JACKPOT +$" or red "OUCH $" with dark outline; confetti on profit; item list rows (icon, name, value) + Paid/Resale/Profit card; yellow Next button + dark Back button.
- **Art:** flat vector, thick dark outlines (2–3px at 1200 wide), 2–3 tone fills, simple shapes; avatars = round faces with hat/hair variants; scanner = radial glow circle following pointer over a dark mask (like the flashlight); tarp/shutter replaced by a survey tarp with a pull-handle.
- **Build:** SVG for icons/avatars, DOM for panels, canvas for the scan/dig scene; no external fonts or images.

## 4. File layout inside `index.html` (use these markers for str_replace edits)
```
<!-- ===== HEAD/CSS ===== -->
/* ===== SECTION: DATA_RARITY ===== */
/* ===== SECTION: DATA_ITEMS ===== */      // ITEMS[], COMMON_POOL, FAKES
/* ===== SECTION: DATA_SITES ===== */      // SITES[]
/* ===== SECTION: DATA_RIVALS ===== */     // RIVALS[]
/* ===== SECTION: DATA_UPGRADES ===== */   // EQUIPMENT[], PRESTIGE[]
/* ===== SECTION: DATA_MISSIONS ===== */
/* ===== SECTION: STATE_SAVE ===== */      // state, load/save, migrate
/* ===== SECTION: ECON ===== */            // value/price/xp formulas
/* ===== SECTION: UNIT_GEN ===== */        // generate a dig unit for a site
/* ===== SECTION: ART ===== */             // item icons, strata, avatars
/* ===== SECTION: AUDIO ===== */
/* ===== SECTION: UI_FRAME ===== */        // stage scale, topbar, router
/* ===== SECTION: SCR_HQ ===== */
/* ===== SECTION: SCR_SITES ===== */
/* ===== SECTION: SCR_SCAN ===== */
/* ===== SECTION: SCR_BID ===== */
/* ===== SECTION: SCR_REVEAL ===== */
/* ===== SECTION: SCR_COLLECTION ===== */
/* ===== SECTION: SCR_UPGRADES ===== */
/* ===== SECTION: SCR_HELP ===== */
/* ===== SECTION: BOOT ===== */
```
Rules: data tables are plain JS constants (easy to extend by appending rows). One screen = one `show<Name>()` + `render<Name>()` pair. Router: `go('hq'|'sites'|'scan'|'bid'|'reveal'|'collection'|'upgrades')`.

## 5. Game flow (state machine)
`HQ → SITES → (pick site) → SCAN(timer) → BID → (won) REVEAL → RESULT → NEXT unit (same site) | HQ`
- If player passes / loses bid: short "Lost to <rival>" result (optionally reveal what they'd have found = hint feed), then next unit.
- Scan phase: unit shown as sealed cross-section under a survey tarp; player sweeps scanner (mouse/touch); rivals show "Scanning…"; Start bidding button ends scan early.
- Bid phase: tarp closes again; rivals bid by AI; player Bid/Custom/Pass.
- Reveal: strata layers peel/dig away, items pop one by one with price tags, then summary panel.

## 6. Systems (PROPOSED numbers are TUNABLE; keep them in ECON/DATA sections)
**Rarity tiers (CONFIRMED standard names):** Common · Uncommon · Rare · Epic · Legendary (colours: grey, green, blue, purple, gold). Collection borders use these colours.
**Item schema:** `{id, name, cat, rarity, min, max, sites:[siteId...]|'any', fake?:true, set?:'setId', art:'shapeKey'}`.
**Cat (category) list:** fossil, ore, gem, meteorite, relic, war, junk. Skeleton sets: `set` field groups bones (completing a set = cash bonus + badge).
**Unit generation:** pick N items (site-dependent, ~4–9) from site pool (≈70%) + common pool (≈30%); rarity roll weighted by site tier; each item's value = rand(min,max) × siteMult; fakes: value ≈ 5–10% of real look-alike. Unit true value = sum. Opening bid ≈ 5–12% of expected unit value.
**Inspection (M11, replaces the scanner/tarp):** semi-dark room under a striped shutter. A 1.7s lidar ping shows where finds are (reach 60% base). Flashlight (size S) lights finds and shows rarity, plus estimate price with Geologist Report (L1 range, L2 precise). Manual X-ray scan (1 per unit, 3.2s, upgradable) reveals exact name, value and fake flag of every find in its circle. Base inspect time 6s (starts after the ping, pauses during X-ray). Upgrades: Longer Scan, Brighter Flashlight, Geologist Report, Lidar Range (old radar), Authenticity Kit, X-ray Battery (new).
**Rival AI:** each rival has `{name, style, budgetMult, bluffChance, preferCat, dropAt}`; private valuation = unitTrueValue × noise(0.55–1.25) × (preferCat match bonus); drops out when price > valuation × dropAt or > wallet; bluffer sometimes bids above valuation; sniper bids late. Slow auction pace (1.1.4): lot clock starts at 11s, every new bid resets it to at least 7s, rival reaction times x3 (`BID_MAX`, `BID_RESET`, `BID_SLOW` in ECON); ends when one left or timer 0. An Auctioneer bubble in the bid scene calls the lot, each bid, 'Going once' (<=3.6s left) / 'Going twice' (<=2.4s) / 'Third and final call' (<=1.2s) and 'SOLD!' with a gavel sound.
**Increments:** next bid = current + step, step ≈ 5–10% of opening bid rounded to a nice number; custom amount allowed (≥ next bid, ≤ cash).
**Starting cash: $1,000 (CONFIRMED).**
**Profit:** profit = resale − paid. Resale = sum of item values × (1 + resaleBonus). Loss shows "ouch" text.
**XP/Level:** XP from units won, profit, discoveries; levels unlock sites + prestige perks; rank titles per level (own names).
**Daily:** daily gift with streak, 3 daily missions (win N units, make $X profit, scan N units), weekly profit stat.
**Prestige ("Rebirth"):** later milestone; resets cash/level for permanent bonus.
**Ads: NONE (user decision).** Do not build any ad button or reward. Hints/estimates come from upgrades; cash comes from daily gift + missions.

## 7. Content (PROPOSED — confirm/extend)
**Sites (10), tunable level/bid/value:**
| # | Site | Lvl | Start bid | Unit value | Theme pool |
|---|------|-----|-----------|-----------|-----------|
| 1 | Backyard Quarry | 1 | $50 | $300–1.2k | common rocks, coal, quartz, shells, shark teeth, small trilobites |
| 2 | Riverbed Gravel | 3 | $150 | $1k–4k | gold flakes, agate, arrowheads, old coins, amber chips |
| 3 | Desert Badlands | 5 | $500 | $3k–14k | dinosaur teeth/claws/bones/eggs, petrified wood, opal |
| 4 | Coal & Iron Mine | 7 | $1.5k | $9k–40k | iron, copper, silver, gold nuggets, mining relics |
| 5 | Battlefield Fields | 9 | $4k | $25k–100k | WWI/WWII relics (helmets, medals, tags, canteens, letters, field radio) |
| 6 | Amber Forest | 11 | $10k | $70k–250k | amber with insects/feathers, resin fakes, rare bones |
| 7 | Ancient Ruins | 13 | $30k | $200k–700k | coins, jewelry, pottery, statues, tablets |
| 8 | Arctic Permafrost | 15 | $80k | $500k–2M | mammoth tusk/skull, saber-tooth, frozen finds |
| 9 | Meteorite Crater | 17 | $250k | $1.5M–6M | iron/pallasite meteorites, tektites, space rocks |
| 10 | Crystal Cavern | 19 | $700k | $4M–15M | giant geodes, emerald, ruby, diamond, rare minerals |
Level requirements and rank titles = own naming (decide at M1).

**Item categories (target 150+; build incrementally, ids stable once added):**
- Common pool (any site): rock, coal chunk, quartz, shell, bottle glass, rusty nail/tool, old coin, flint arrowhead, clay shard, bone fragment, pyrite(FAKE gold), geode (small).
- Fossils: trilobite, ammonite, shark tooth, fish fossil, fern fossil, petrified wood, dino tooth, dino claw, dino egg, dino rib, dino leg bone, dino skull, mammoth tusk, saber-tooth skull, amber w/ insect, amber w/ feather.
- Ores/metals: coal, iron, copper, tin, silver, gold nugget, platinum, uranium-free "glowing ore" (fantasy-safe).
- Gems/minerals: amethyst, topaz, opal, garnet, emerald, ruby, sapphire, diamond, jade, giant geode.
- Meteorites/space: stony meteorite, iron meteorite, pallasite, tektite.
- Relics: arrowhead, pottery shard, ancient coin, bronze tool, jewelry, statue, clay tablet, gold mask.
- War relics (neutral): WWI trench helmet, canteen, mess tin, brass button, trench-art shell (inert), field compass, soldier's letter; WWII steel helmet, dog tag, service medal, field radio, binoculars, pocket watch, cap badge (generic), diary, battlefield map.
- Junk (Common tier): old boot, rusty can, plain rock, broken pottery, wire.
- Fakes: pyrite, forged fossil, resin "amber", replica medal, painted glass gem.
- **Treasure chests (CONFIRMED incl. mechanics; numbers tunable):** wooden, iron-bound, silver, golden, ancient. Each chest is a find with its own value and, on reveal, pops open to show 1–3 bonus items (rolled from the site pool at higher rarity). Can appear at any site (rarer early, more common deeper); rarity Uncommon→Legendary; radar/authenticity kit can hint "sealed container"; fake = painted decoy chest (empty/low value).
- Skeleton sets (bonus when complete): T-rex-like (skull, ribs, leg, tail, claw), mammoth, saber-tooth, ancient-bird.
Use invented/generic dinosaur names if wanted ("Rex-like"); item names are free text.

**Rivals (PROPOSED, 7):** Professor Pike (curator, loves fossils), Dusty Dan (mining boss, ores), Madame Opal (gem collector), Bluff Benny (bluffer), Sniper Sue (late bids), Colonel Crane (war relics), Rookie Rex (random). 4–5 per site, drawn from this list.

**Equipment (cash):** Longer scan · Wider scanner beam · Geologist report (price estimate L1/L2) · Ground radar (see through rock) · Authenticity kit (spot fakes) · Buyer network (+% resale) · Boss presence (rivals quit earlier).
**Prestige perks (level):** survey drone (full view first 2s) · rival budget gauge · restoration workshop (+% resale) · legal fund (refund % of losses) · site-access permits unlocking late sites (optional).

## 8. Open questions (ASK user, don't assume)
1. ~~Game title~~ DONE: **Bid and Dig**.
2. ~~Sites~~ DONE: 10 sites OK for now (can change later).
3. ~~Rarity names~~ DONE: Common/Uncommon/Rare/Epic/Legendary.
4. ~~Treasure chests~~ DONE: plan version confirmed.
6. Non-blocking, defaults used unless user says otherwise: rank titles per level, rival names, colour palette.
5. ~~Starting cash~~ DONE: $1,000. Starting level = 1 (default; tell me if different).

## 9. Milestones (do in order; each ends with a playable/openable index.html)
- [x] **M0 Skeleton**: HTML shell, CSS theme, 1200×675 stage scaling, portrait rotate overlay, topbar (no left rail), router `go()`, save stub, empty screens.
- [x] **M1 Data v1**: DATA_RARITY, ≥60 items (common pool + 3 sites, incl. chest tiers), SITES (all 10 rows), RIVALS, EQUIPMENT/PRESTIGE tables, rank titles.
- [x] **M2 Sites screen**: carousel cards, level locks, Go → starts a unit; HQ→Sites→back works.
- [x] **M3 Unit gen + Scan**: UNIT_GEN, canvas cross-section with strata + tarp, scanner sweep, hover ID, scan timer, rivals "Scanning…", Start bidding.
- [x] **M4 Bid**: rival AI, bid/custom/pass, timer bar, rival list states, win/lose flow.
- [x] **M5 Reveal + result**: dig animation, treasure-chest opening (bonus items), item pop + price tags, summary panel (Paid/Resale/Profit), jackpot/ouch text, XP + level up, Next unit/Back to HQ, cash saved.
- [x] **M6 HQ**: scene + best-finds shelf, 4 stat tiles, daily gift + streak, 3 missions, goal text, weekly profit.
- [x] **M7 Upgrades + Collection**: buy equipment (effects wired into scan/bid/resale), prestige perks by level, collection grid with silhouettes, tabs by category/site + "Found anywhere", discovered count.
- [x] **M8 Content to 150+**: remaining sites' items, treasure chests (all tiers), fakes + authenticity check, skeleton sets + bonus, all item art shapes.
- [x] **M9 Polish**: WebAudio sounds, how-to-play popup, rebirth/prestige, balance pass (see §6 tunables), touch support, bug sweep.
- [x] **M10 Final QA + export**: full playthrough test, balance check, file-size check.

Acceptance for every milestone: game opens with no console errors; save/load works; no feature from a later milestone required.

## 10. Status (update every turn)
- Current milestone: **M11 done (Scan + Reveal redesign). Waiting for user playtest.**
- File: `index.html` — build 1.4.0-M14, standalone (no network requests): 10 sites, 162 items (152 real + 10 fakes), 4 sets, Rebirth, perks, upgrades, collection, sound, touch
- Last turn summary: M10 QA. All 10 sites played by clicking; save/reload, M8 save, damaged save, blocked storage all pass; no console errors. Fixed: Ancient Chest never appeared (now weight 0.1 on ruins, arctic, crater, cavern: PROPOSED, confirm), drag across a site card started a dig, price tags and "Time's up!" hidden behind the unit label, HQ/dig labels unstyled until first scan, streak dots under the button, mission typo and raw profit numbers. Not verified: sound by ear, a real phone.
- Blockers / waiting on user: playtest feedback; confirm Ancient Chest rate. User decided: leave late-game cash pile-up as it is.

## 11. Log (append one line per turn: date · milestone · what changed · next)
- 2026-12-16 · plan · plan.md created · next: M0
- 2026-12-16 · plan · title=Bid and Dig, cash $1,000, treasure chests added, SDK removed · next: M0
- 2026-12-16 · plan · rarity=Common/Uncommon/Rare/Epic/Legendary, all ads removed, chests+sites+full meta confirmed · next: M0
- 2026-12-16 · plan · added §3b visual spec, stage 1200×675, left rail removed (platform wrapper) · next: M0
- 2026-12-16 · plan · added handoff.md (lanes, contracts, merge protocol), placeholder index.html, 3-file present rule · next: M0
- 2026-12-16 · M0 · skeleton completed + verified, go('help') added, build 0.1.1-M0 · next: M1 (L2)
- 2026-12-16 · M1 · data tables filled (62 items, sites, rivals, equipment, perks, missions), go('help') fixed, build 0.2.0-M1 · next: M2 (L3)
- 2026-12-16 · M2 · Sites carousel screen done, build 0.3.0-M2 · next: M3
- 2026-12-16 · M3 · UNIT_GEN + ECON (scanParams, nextBid, resaleValue, xpFor, settleUnit) + Scan screen done; M1 site tuning (vmul/poolShare/rarityW) actually saved now · build 0.4.0-M3 · next: M4
- 2026-12-16 · M4 · SCR_BID + rivalStep/askPrice verified (docs synced; index.html already 0.5.0-M4) · build 0.5.0-M4 · next: M5
- 2026-12-16 · M5 · SCR_REVEAL done (settleUnit at start, top-bar cash held until result, skip button) · build 0.6.0-M5 · next: M6
- 2026-12-16 · M6 · SCR_HQ done + ensureMissions/missionEvent/giftInfo; hooks added in settleUnit and Scan Start bidding · build 0.7.0-M6 · next: M7
- 2026-12-16 · M7 · itemIcon (ART_SHAPES, 35 keys) + SCR_UPGRADES + SCR_COLLECTION · build 0.8.0-M7 · next: M8
- 2026-12-16 · M8 · +100 items (sites 4–10, fakes, sets bird/mammoth/saber), 28 new art shapes, site tuning, set bonus in settleUnit · build 0.9.0-M8 · next: M9
- 2026-12-16 · M9 · Rebirth, gauge/permits, $100 purchase floor, sound, help text, touch/phone scaling fix, bug sweep, balance pass · build 0.9.1-M9 · next: M10
- 2026-12-16 · M10 · final QA, 7 bug fixes, export · build 1.0.0-M10 · next: user playtest
- 2026-12-16 · M11 · Scan + Reveal redesigned like Bid Boss (lidar ping, flashlight rarity/estimate, manual X-ray circle, shutter + lights-on reveal, one-by-one low to high), upgrades re-skinned + X-ray Battery · build 1.1.0-M11 · next: user playtest
- 2026-12-16 · M11b · shutter removed; finds invisible until lidar/flashlight/X-ray; pass or lost bid shows the full Reveal for the rival (no payout for the player) · build 1.1.1-M11 · next: user playtest
- 2026-12-16 · M11c · themed room per site (10 themes: quarry yard, river bank, desert mesa, mine shaft, battlefield, amber forest, ruins, arctic, crater, crystal cavern) · build 1.1.2-M11 · next: user playtest
- 2026-12-16 · M11d · open-ground sites (no dark room); lidar = holograms, probe = rarity/estimate, X-ray = exact identity · build 1.1.3-M11 · next: user playtest
- 2026-12-17 · M11 · Hook tuning: rarity weights raised on every site + epic/legendary items added to quarry/river/mine/ruins, vmul rescaled to keep median unit value (see handoff H20) · build 1.1.7-M11
- 2026-12-17 · M11 · Rare/epic/legendary reveal animations + sfx (handoff H21) · build 1.1.8-M11
- 2026-12-18 · M11 · No-money bid animation + rival speech bubbles (handoff H22) · build 1.1.9-M11
- 2026-12-18 · M11 · lidar/X-ray proposal confirmed; Ancient Chest weight 0.1 -> 0.2 on ruins, arctic, crater, cavern (handoff H23) · build 1.1.10-M11
- 2026-12-18 · M12 · juice/polish pass: hover/press, transitions, animated bg, particles, cash/XP popups, shake (handoff H24) · build 1.2.2-M12
- 2026-12-18 · M12 · Reveal dig beat redone as cracking ground that bursts into shards (handoff H25) · build 1.2.2-M12
- 2026-12-18 · M12 · Reveal dig beat changed to an excavator scoop (handoff H26) · build 1.2.2-M12
- 2026-12-18 · ART · art_v2.js merged into index.html (78 item shapes + ART_ID map, all 170 items) · build 1.2.3-M12
- 2026-12-18 · ART · site art redone: 10 card scenes (SCN) + rebuilt in-game backdrops (lit/glow helpers, per-site scenery, ground textures, sign) · build 1.2.4-M12
- 2026-12-19 · AUDIO · sound pass: full sfx set for every screen/event, music loop + music toggle, hover/screen/popup/cash sounds via SOUND_HOOKS · build 1.3.0-M13
- 2026-12-19 · REVEAL · dig animation: soil cut from the real ground (no extra layer), excavator stands on the real ground line, dark pit under the scooped slabs · build 1.3.1-M13
- 2026-12-19 · REVEAL · dust puffs and ground haze during the dig · build 1.3.2-M13
- 2026-12-19 · UI · new palette: warm charcoal surfaces + hot pink accent (UI only; art, coins, rarity colours, background glow unchanged) · build 1.4.0-M14
- 2026-12-19 · UI · palette changed to deep ocean teal surfaces + aqua accent, dark theme kept (UI only; art, coins, rarity colours unchanged) · build 1.4.0-M14
- 2026-12-19 · UI · palette = midnight indigo surfaces + amber accent (dark theme); all money buttons (Claim, Bid, OK, Buy) are green via `.btn.money` · build 1.4.0-M14
- 2026-12-19 · HQ · HQ redesigned as a tool room that grows with rank: 5 room tiers (Tool Shed, Garage Workshop, Field Office, Dig Lab, Tycoon HQ) drawn on canvas; Best Finds shelf on the back wall · build 1.4.0-M14

- 2026-12-21 · 1.7.0-M17 · guided first-dig tutorial; new players land straight in it (details in handoff.md §7).
- 2026-12-22 · 1.7.1-M17 · How to play popup (from HQ/sites/collection/upgrades) has 'Replay tutorial'; replay is practice only (no cash/XP/stats/collection/mission changes).
- 2026-12-22 · 1.7.2-M17 · tutorial now starts on Find Dig Sites (highlights Backyard Quarry Go, other sites disabled, HQ button hidden), then scan/bid/dig/sell.
