# HANDOFF.md — Bid and Dig (multi-account build)

> Purpose: lets ANY Claude account/session continue exactly where the last one stopped, and lets several accounts build different parts in parallel.
> Read order: **handoff.md (this) → plan.md → index.html**. Update this file at the end of EVERY turn.

- 1.7.3: fixed rewarded +1 X-ray reward being lost (clock now holds while the ad loads; reward reopens an ended scan with 5s). Android appId = com.crezolutionstudio.bidanddig. Not yet tested on a real phone.
- 1.7.4: interstitial every 3 auction rounds (MID_EVERY, replaces the 120s timer). New rewarded ads: +25% sale bonus / loss recovery on Reveal, double daily gift, sponsor cash 3/day in HQ. Tested with mock AdMob only.
- Build ID: `1.8.1-M17`   (also written in the first comment of index.html; bump on every change)
- Handoff revision: H30
- Last updated by: account label = (fill in, e.g. A / B / C)
- Last milestone completed: M11 Scan + Reveal redesign (Bid Boss look)

## 1. Start-of-session prompt (user pastes this in a new chat/account)
> Upload `plan.md`, `handoff.md`, `index.html`. Then say: "Continue from handoff.md. I am account <X>, lane <L#>." 
> Claude must: read handoff.md, plan.md §0 rules, then work ONLY in the lane's sections. Reply format: no step explanations, final quick summary (max 5 lines). At the end present all three files (plan.md, handoff.md, index.html) every turn.

## 2. Current state
| Item | State |
|------|-------|
| index.html | build 1.7.0-M17 (new-player guided tutorial + hands-on dig + M0–M10 + Scan/Reveal redesign + slow bidding + auctioneer + full sound pass + music loop) |
| Milestones done | M0–M10 (all) |
| Known bugs | none |
| Blocked on | user playtest of the new Scan/Reveal |

## 3. NEXT TASK (exact)
No milestone left. User will playtest 1.1.0 (new Scan + Reveal) and reply; act on that feedback only.
M11 CONFIRMED by user (2026-12-18): lidar reach = 60% base, +25% Lidar Range (old Ground Radar, Lv. 10), +15% Survey Drone perk; new equipment `xray` (X-ray Battery, Lv. 5, costs 8k/90k/1.5M, 1→4 scans per unit); the inspection clock starts after the 1.7s lidar ping and pauses while X-ray is on (3.2s per scan); estimate price on lit finds still needs Geologist Report (no report = rarity only).
Ancient Chest rate CONFIRMED: `chestW[4]=0.2` on ruins, arctic, crater, cavern (was 0.1; user chose 0.2).
User decisions (keep): Rebirth at Lv. 15, +10% resale each, perks re-lock; purchases keep $100; win about 1 in 2; Lv. 15 after 5+ hours; late-game cash pile-up stays as it is.
Not verified: sound by ear (M13 sounds only tested in Node with a mock WebAudio), a real phone. `window.BD` debug handle (addCash, addXp, resetSave) is still in the build.

## 4. Parallel lanes (multi-account)
Rule: an account edits ONLY the section markers it owns. M0 (L1) must be finished first; after that L2–L5 can run in parallel against the contracts in §5.
| Lane | Owns sections (markers in index.html) | Depends on | Status |
|------|----------------------------------------|-----------|--------|
| L1 Frame | UI_FRAME, STATE_SAVE, BOOT, AUDIO, SCR_HELP, head/CSS | — | DONE (M0) |
| L2 Data | DATA_RARITY, DATA_ITEMS, DATA_SITES, DATA_RIVALS, DATA_UPGRADES, DATA_MISSIONS, ECON, UNIT_GEN | L1 contracts only | data DONE (M1); ECON + UNIT_GEN DONE (M3); `rivalStep`/`askPrice` DONE (M4) |
| L3 Auction | SCR_SITES, SCR_SCAN, SCR_BID | L1, L2 | SCR_SITES DONE (M2), SCR_SCAN DONE (M3); SCR_BID DONE (M4) |
| L4 Reveal+HQ | SCR_REVEAL, SCR_HQ | L1, L2 | DONE (M5, M6) |
| L5 Meta+Art | SCR_COLLECTION, SCR_UPGRADES, ART | L1, L2 | DONE (M7); more art shapes in M8 |
Update the Status column when a lane finishes a unit of work. Content expansion (M8) = L2 + L5 only.

## 5. Contracts (shared interfaces — PROPOSED v1; any change must be logged in §7 and announced here)
```
S (global state, saved as 'bidanddig_save_v1'):
  { v:1, cash:1000, xp:0, level:1, prestige:0,
    stats:{unitsBought:0,totalProfit:0,bestDeal:0,weeklyProfit:0},
    collection:{ itemId:count }, upgrades:{ upgradeId:level },
    missions:{ day:'YYYY-MM-DD', list:[{id,need,have,reward,claimed}] },
    daily:{ lastClaim:'YYYY-MM-DD', streak:0 },
    bestFinds:[ {itemId,value} ], settings:{ mute:false }, siteId:null }

Helpers (UI_FRAME): $(sel) ; el(tag,cls,html) ; fmt(n)->'$1,234' ; T(str) ; toast(msg) ; sfx(name)
Router:   go(screen, params)  // screen in hq|sites|scan|bid|reveal|collection|upgrades|help
Screens:  SCREENS.<name> = { show(params), hide() }   // each lane registers its own
Persist:  save() ; load() ; resetSave()
Data:     RARITY[], ITEMS[], SITES[], RIVALS[], EQUIPMENT[], PRESTIGE[]  (schemas in plan.md §6/§7)
          + lookups ITEM{} SITE{} RIVAL{} EQUIP{} RARITY_IDX{}, rarityOf(id), COMMON_POOL[], FAKES[], sitePool(siteId), CHEST_ORDER[], SETS[], MISSION_TPL[], DAILY_GIFT, niceNum(n)  (schemas in the comments above each table)
RNG:      seedRng(n) ; rng() ; rr(a,b) ; ri(a,b) (seedable; use these in UNIT_GEN/AI so units are reproducible)
Unit:     genUnit(siteId) -> (items also carry shows,cat,size; scan adds px,py)  { id, label, siteId, items:[{itemId,value,fake:false,chest:{bonus:[{itemId,value}]}|null}],
                               trueValue, openingBid, rivals:[rivalObj] }
Rivals:   makeRivals(siteId) -> [{id,name,style,wallet,valuation,out:false,bid:0}]
          rivalStep(unit,state) -> updates rivals for one tick (AI), returns {leaderId,price}
Economy:  (implemented M3) scanParams() also returns droneSeconds ; bidStep(unit) ; resaleBonus() ; eqLvl(id) ; eqVal(id) ; perkOn(id)
          nextBid(price,unit) -> number ; resaleValue(unit) -> number ; xpFor(profit,unit) -> number
          settleUnit(unit,paid) -> { resale, profit, xpGain, leveledUp, newItemIds:[] }
Scan:     scanParams() -> { seconds, beamRadius(flashlight size), showEstimate:0|1|2, radar:bool, authKit:bool, droneSeconds, lidar:0..1 (ping reach), xrays:n }  (from upgrades)
          found[] passed from scan to bid is a bit mask per item: 1 lidar blip, 2 lit by flashlight, 4 X-rayed.  ScanView = {renderStatic, drawRoom, drawShutter, layout}  (items get px,py 0..1 on the floor; Reveal reuses them)
```
Events: use `document.dispatchEvent(new CustomEvent('bd:<name>',{detail}))` for cross-screen notices (e.g. `bd:levelup`, `bd:cashchange`).

## 6. Merge protocol (when two accounts worked in parallel)
1. Each account finishes with its own `index.html` (edited only inside its lane's sections).
2. In ONE chat, upload: `plan.md`, `handoff.md`, both `index.html` files (name them `index_A.html`, `index_B.html`), and say "Merge A and B".
3. Claude copies each lane's section blocks (between its markers) into one `index.html`, checks contracts in §5, runs a syntax check, bumps Build ID, logs the merge in §7, and presents the 3 files.
4. Conflicts: if two accounts touched the same marker, the later changelog entry wins unless the user says otherwise; Claude lists the conflict in its summary.
Tip: keep lanes small and finish one unit of work per chat to make merges trivial.

## 7. Changelog (append-only; newest last; one line each)
Format: `date · account · lane · build id · what changed · next`
- 2026-12-16 · - · plan · 0.0.0-placeholder · created plan.md, handoff.md, placeholder index.html · next: M0 (L1)
- 2026-12-16 · - · L1 · 0.1.1-M0 · M0 skeleton completed + verified headless, added SCREENS.help · next: M1 (L2)
- 2026-12-16 · - · L2 · 0.2.0-M1 · M1 data tables added (new schema fields: ITEMS.chest/look/set/col/art, SITES.vmul/poolShare/chestP/chestW/ready, cat `chest`); go('help') now opens the popup only (SCREENS.help removed) · next: M2 (L3)
- 2026-12-16 · - · L3 · 0.3.0-M2 · Sites carousel done (S.siteId set on Go, go('scan',{siteId})); uses `itemIcon(id,size)` if ART defines it, else a colour-chip fallback · next: M3
- 2026-12-16 · - · L2+L3 · 0.4.0-M3 · UNIT_GEN (genUnit, makeRivals, RNG), ECON (scanParams, bidStep, nextBid, resaleValue, xpFor, settleUnit), SCR_SCAN (canvas tarp + scanner, found/estimate/radar/auth-kit/drone). Also saved the M1 site tuning (SITES vmul/poolShare/rarityW), which an earlier turn had claimed but not written · next: M4
- 2026-12-16 · - · L2+L3 · 0.5.0-M4 · rivalStep/askPrice/rivalLimit (AI: valuation×dropAt×bluff×boss, sniper late bids, timer +1.5s per bid, max 8s) + SCR_BID (current-bid card, timer bar, rival rows, Bid/custom/Pass, SOLD→reveal, Lost-to modal). Verified: 900 sim auctions clean, UI round no errors · next: M5
- 2026-12-16 · - · L4 · 0.6.0-M5 · SCR_REVEAL: `go('reveal',{unit,paid,siteId})` calls settleUnit immediately (cash/XP/stats/collection saved), holds the top-bar cash text until the result; dig cover, item+chest-bonus pop with price tags, FAKE/NEW badges, Paid/Resale/Profit, JACKPOT/OUCH, confetti, LEVEL UP, Skip, Next unit → scan, Back to HQ · next: M6
- 2026-12-16 · - · L4 · 0.7.0-M6 · SCR_HQ + globals `ensureMissions()`, `missionEvent(type,n)` (win|profit|scan|rare|chest), `giftInfo()`; weekly profit resets by `S.stats.weekKey`. Small hooks added outside lane: settleUnit (ECON) calls missionEvent; Scan Start bidding calls missionEvent('scan',1) · next: M7
- 2026-12-16 · - · L5 · 0.8.0-M7 · global `itemIcon(id,size)` + `shade(hex,p)` + `ART_SHAPES{}` (35 art keys), SCR_COLLECTION (filters by category / site / Found anywhere, `???` silhouettes), SCR_UPGRADES (buy via addCash(-cost), S.upgrades[id]=level; Prestige tab shows perks by level; gauge/permits marked 'later update') · next: M8
- 2026-12-16 · - · L2+L5 · 0.9.0-M8 · +100 items (mine 12, battlefield 17, amber 14, ruins 14, arctic 15, crater 13, cavern 15), SETS bird/mammoth/saber, `S.badges{}` + set-complete bonus in settleUnit (returns `setsDone`; Reveal banner; Collection shows Sets x/4), 28 new ART_SHAPES, sites 4–10 `ready:true` with tuned vmul/rarityW/chestP/chestW/poolShare .85/n [6,8], new site card icons · next: M9

- 2026-12-16 · - · all · 0.9.1-M9 · new: `doRebirth()`, `canAfford()`, `bidDiscount()`, `paused()`, `topHold`, `openModal(node,lock)`/`closeModal(lock)`, `SFX{}` (+noise), `RIVAL_STRENGTH`, `moneyScale`. Fixed: phone layout drawn too big and cut off (stage now position:fixed), reveal showed new cash/level before the dig, Escape on the lost-auction popup left the player stuck, weekly profit could drop the first sale of a week, scan/bid clocks ran behind help popup or in portrait · next: M10

- 2026-12-16 · - · all · 1.0.0-M10 · QA fixes: chest_ancient obtainable; swipe no longer clicks Go; reveal grid and "Time's up!" moved below unit tab; `.sc-k`/`.sc-bot` moved to global CSS; new `abbrMoney()`; mission text/progress; daily-gift pips · next: playtest feedback

- 2026-12-16 · - · L3+L4+L2 · 1.1.0-M11 · Scan redesigned like Bid Boss: semi-dark room with striped shutter, opening lidar ping (shows where finds are), flashlight shows rarity (+ estimate with Geologist Report), manual X-ray scan reveals exact name/value/fake in a circle; right panel = Inspection countdown + rival 'Inspecting...' rows. Reveal redesigned: lights on, shutter rolls up, finds pop onto the floor with price tags one by one, lowest value first (chest counts with its bonus items), 'Sold to You' banner, Paid/Resale/You made card. Upgrades re-skinned (Brighter Flashlight, Lidar Range, Survey Drone boosts lidar) + new X-ray Battery; scanParams gains lidar/xrays; help text updated · next: playtest feedback

- 2026-12-16 · - · L3+L4 · 1.1.1-M11 · removed the half-open shutter (scan, bid view, reveal); finds are fully invisible until the lidar ping, flashlight or X-ray reaches them; passing or losing a bid now opens the same Reveal (`go('reveal',{unit,paid,siteId,lostTo:rivalId|null,passed})`): rival banner 'Sold to X for $Y', '<Rival> made +$Z', no cash/XP/collection change; no sale shows 'No sale' · next: playtest feedback

- 2026-12-16 · - · L3+L5 · 1.1.2-M11 · each site now has its own themed room (table `TH` in SCR_SCAN: sky, top decoration, ground, wall + floor patterns, side props, lamp, name plaque, wall prop); used by Scan, Bid view and Reveal · next: playtest feedback

- 2026-12-16 · - · L3+L4+L5 · 1.1.3-M11 · sites are now bright open ground (no room, no darkness, no flashlight): sky + far scenery + ground + sign post + side props per site (table `TH`); lidar ping shows blue holograms of finds, the scan probe circle (was flashlight; upgrade renamed Wider Scan Probe) shows full item + rarity/estimate, X-ray unchanged; reveal drops the dark overlay (short 'Unearthing...' beat) · next: playtest feedback

- 2026-12-17 · - · L3+L2 · 1.1.4-M11 · slower auctions: consts `BID_MAX=11, BID_RESET=7, BID_SLOW=3` (ECON, above askPrice) used by rivalStep, playerBid and the SCR_BID timer bar; auctioneer bubble in the bid scene (opening, per-bid calls, idle prompts, 'Going once/twice/Third and final call' at 3.6/2.4/1.2s left, SOLD with gavel); new sfx `gavel`, `call`; SOLD pause before Reveal 2.0s (win) / 1.9s (rival win) · next: playtest feedback

- 2026-12-17 · - · L3 · 1.1.5-M11 · bid: when the player leads and all rivals are out, the auction no longer ends instantly; the clock drops to 3.6s so 'going once / twice / final call / SOLD' always plays, with player-specific wording · next: playtest feedback

- 2026-12-17 · - · L3+L2 · 1.1.6-M11 · bid: auctioneer moved from the scene into a compact card at the top of the right panel (`.bd-hc`, panel gets class `bd-col` with tighter row/button sizes); reveal: ~2.5s digging beat before the finds pop (miner avatar of the buyer, pickaxe swing, flying soil chips in the site's strata colours, shrinking mound, `dig` sfx; Skip removes it); finds start at 2.7s instead of 1.5s · next: playtest feedback

- 2026-12-17 · - · L2 · 1.1.7-M11 · more hooks: `rarityW` raised on all 10 sites (e.g. quarry 52/28/13/5/2, river 38/30/19/9/4, cavern 16/26/30/18/10); 8 new items so no early site lacks epic/legendary (quarry: fossil_crab R, giant_trilobite E, golden_geode L; river: black_pearl E, motherlode L; mine: ruby_ore E, star_sapphire L; ruins: jade_idol E); `vmul` rescaled per site so the median unit stays ≈ old median x1.15 (quarry 0.76, river 1.52, badlands 1.43, mine 5.25, battlefield 15.46, amber 23.45, ruins 75.27, arctic 111.5, crater 532.5, cavern 636.8). Sim (1500 units/site): units with >=1 rare+ item quarry 21%->59%, river 59%->78%, others 72-90% -> 91-100%; p90 now exceeds site vmax at early sites (jackpot tail) · next: playtest, watch early-site profits

- 2026-12-17 · - · L3 · 1.1.8-M11 · reveal: rarity celebrations in SCR_REVEAL (`fx`, `spot`): rare = ring burst + sparkles + 'RARE FIND!'; epic = spotlight beat 0.65s + rays + shockwaves + scene shake + banner with item name; legendary = spotlight 1.1s + flash + big gold rays + gold confetti + 'LEGENDARY!' banner, item keeps a pulsing glow; extra pause after each (0.35/0.95/1.7s); new sfx `rare`, `epic`, `legend`, `build`; Skip removes all effects · next: playtest

- 2026-12-18 · - · L3 · 1.1.9-M11 · bid: Bid/OK no longer disabled when cash is short (button gets `.poor` look); clicking it runs `noMoney()` = buzzer sfx `nomoney`, red button shake + 'Not enough cash!' label, top-bar cash chip shake, host line, wallet overlay in the scene with flying bills and 'You have X - need Y', and a rival taunt. Rival chatter: `RQ` line table per rival id (bid/outbid/out/win/lose/taunt) shown by `rsay()` as a speech bubble to the left of the rival's avatar row (max 2 at once, ~2.4s) · next: playtest

- 2026-12-18 · - · L2 · 1.1.10-M11 · user confirmed the lidar/X-ray proposal as is; Ancient Chest weight doubled (`chestW[4]` 0.1 -> 0.2 on ruins, arctic, crater, cavern) · next: playtest

- 2026-12-18 · - · all · 1.2.0-M12 · juice/polish pass (user: all screens, medium; no sound work): CSS block `M12 JUICE / POLISH` + `SECTION: FX` before BOOT. Button hover/press, card hover lift, screen fade-in (`#view.vin` in go()), animated aurora bg + vignette + dust motes (canvas `#fxc`), `refreshTop` wrapper (rolling cash count, +$/-$ popups, coin burst, XP glow + '+N XP', level-up burst, screen shake on big gains; honours `topHold`), click sparks, bid-amount pulse (`#bdA`), red vignette when bid timer < 28% (`.bd-bar i`), X-ray glow. Not playtested/syntax-checked · next: playtest

- 2026-12-18 · - · L4 · 1.2.1-M12 · SCR_REVEAL dig beat redone (user: old one looked cheap and did not show the site being dug): no miner/pickaxe/mound; the site's strata ground (3 hard bands + speckle) covers the lower 66% of the scene, rumbles 1.5s, gold cracks spread from the centre, at 1.5s it bursts into 6 clip-path shards + 34 dirt chips + gold flash + scene shake, finds pop at 2.7s (timings unchanged). Not playtested/syntax-checked · next: playtest

- 2026-12-18 · - · L4 · 1.2.2-M12 · SCR_REVEAL dig beat redone again (user rejected the ground-crack burst, chose the excavator scoop): site strata ground = 3 slabs (`.rv-sl`) over the lower 66% of the scene; an excavator (`.rv-ex`, div/SVG art, boom/stick/bucket keyframes `rvBm/rvSk/rvBk`) drives along and scoops one slab per bite (3 bites, 700ms apart from 200ms), slab shrinks away + dirt chips, finds pop at 2.7s. Not playtested/syntax-checked · next: playtest
- 2026-12-19 · - · L4 · 1.5.0-M15 · NEW screen SCR_DIG (`go('dig',{unit,paid,siteId})`) between Bid and Reveal (bid win now goes to 'dig'; lost/watch bids still go straight to 'reveal'). Every find is a dirt mound: tools Shovel(1)/Pick(2)/Brush(3), drag to clear dirt (shovel/pick bruise the core, fragile cats fossil/relic/gem take x2; brush is gentle, mostly-brushed finds get +4% polish). Hard cats (ore/meteorite/war/gem) get a rock crust: Pick + timing bar (perfect=-2 hp, good=-1, miss=crack -7%/-12%). Chests get a 3-pin lock-pick dial (clean open +5%, forced open chest x0.85 and bonus x0.75, Smash button = forced). No timer (removed 1.5.1); 'Rush the rest' button = x0.85 on unfinished finds. On finish values are scaled by condition (it.value, chest bonus, it.cond, unit.trueValue) then Reveal runs with `dug:true` (skips the excavator beat). Also: home button 'Auctions' renamed 'Find Dig Sites', site cards art taller (150px). Playtested headless (Chrome/Playwright) · next: tune timer/damage numbers after real play, add dig help text to the ? popup
- 2026-12-19 · - · L4 · 1.5.1-M15 · SCR_DIG: removed the dig countdown timer (user request): no time bar, no time-up rush, no tick sfx; the dig ends when every find is done or 'Rush the rest' is pressed. Playtested headless · next: with no clock, Shovel vs Brush is a pure risk choice; consider a swing/energy budget if digging feels too easy
- 2026-12-19 · - · L4 · 1.5.2-M15 · Rival valuations (makeRivals/rivalFactor): replaced RIVAL_STRENGTH*noise with wide under/overshoot bands and a dead zone: f=valuation/trueValue is drawn from [noise[0]*0.55, 0.8] (undershoot, 75%) or [1.2, noise[1]*1.6] (overshoot, 25%), never between 0.8 and 1.2; preferred-category bonus is applied then pushed back out of the zone. Tunables: RIVAL_DEAD, RIVAL_SPREAD, RIVAL_OVER_CHANCE. Playtested headless (distribution check) · next: playtest win rates, lower RIVAL_OVER_CHANCE if it feels too hard
- 2026-12-20 · - · L4 · 1.5.3-M15 · X-ray: at X-ray Battery level <= XRAY_TAP_MAX_LVL (0, i.e. the free base X-ray) the X-ray is a single-find tap: button arms aim mode (scanParams().xrayTap), find rings pulse, tap a lidar-detected find to reveal it (uses 1 scan, f|=7); button again cancels, tapping empty ground does nothing. Battery levels 1-3 keep the old 3.2s sweeping circle with more scans. Playtested headless · next: tune if the tap hit area (RAD+14px) feels small on phones
- 2026-12-20 1.6.0-M16: platform layer. `platform/core.js` facade + detachable modules (web, crazygames, android, analytics-console); `build/build.mjs` targets web/crazygames/playstore; `mobile/` Capacitor wrapper (AdMob, back button, Preferences). Game now uses Platform for saves, pause/mute during ads, midgame ad on Reveal exit, rewarded +1 X-ray, gameplay/happytime hooks. See docs/PLATFORMS.md. Untested with the real SDKs / real AAB.
- 2026-12-21 · - · L1 · 1.7.0-M17 · new `SECTION: TUTORIAL` (before SOUND_HOOKS): new players (no unit bought, help never dismissed, Lv. 1, `S.tutorialDone` false) skip HQ and land in a guided first dig (fixed 'Practice Pit' at the quarry: scan -> X-ray -> bid -> dig with shovel/brush/pick -> sell). Screens check `TUT.on` (no inspection clock, lot waits for the player, no ads, back button blocked); Pass/custom bid/Rush/Leave hidden; Skip tutorial button. Old saves are not affected. Playtested headless (Chromium) · next: playtest on a phone

## 8. Known issues / notes for next account
- Already in M0 (L1): `SCREENS`, `go`, `stubScreen(name,title,milestone)` (BOOT registers stubs only for screens not yet defined), `addCash`, `addXp`, `xpToNext`, `rankName`, `RANKS`, `openModal/closeModal`, `avatarSVG(o)`, `LOGO_SVG`, `showHelp`, `window.BD` debug handle. Dev: `BD.addCash(n)`, `BD.addXp(n)`, `BD.resetSave()`.
- Sites 4–10 are `ready:false`: item pools are empty/thin until M8; their `vmul`/`rarityW` are untuned. Sites 1–3 were simulated (p10–p90 unit value ≈ plan §7 ranges, slightly wide at Badlands).
- Unit value = sum of rand(min,max) × `SITES[].vmul`; `poolShare` of finds from `sitePool(siteId)`, rest from `COMMON_POOL`; rarity roll via `rarityW` limited to rarities present in the pool. Chest check: `Math.random()<chestP`, then pick by `chestW` over `CHEST_ORDER`; bonus items per `item.chest.n` with rarity boost `item.chest.boost`; `chest_decoy` is fake (n 0). UNIT_GEN (L2) implements this.
- Fakes: `look` = real item they imitate; value is a few % of it. Authenticity kit flags `fake:true` items.
- (xpToNext is now tuned, see §3.) PROPOSED (M3): `settleUnit` pays `resale - paid` in one step and does not collect fakes into the collection; level-up XP/xpFor and `xpToNext` are placeholders (first unit can already level up). Scan timer ending does not auto-open bidding; the player presses Start bidding.
- PROPOSED (M2): Go is allowed even if cash < start bid (the bid shows red on the card); change if you want it blocked.

## 9. Rules reminder (from the user)
- No step-by-step explanations; end each turn with a quick summary (max 5 lines).
- Ask before assuming missing inputs. No ads, no platform SDK. Landscape only. Single file `index.html`.
- Present all three files every turn: plan.md, handoff.md, index.html.
- 2026-12-18 · - · ART · 1.2.3-M12 · art_v2.js merged into index.html: replaces the old ART_SHAPES/itemIcon section (78 shape keys + ART_ID map covering all 170 items; shade() and LOGO_SVG kept). Verified in Node: all 170 item icons render, script syntax OK. Not playtested in a browser · next: playtest
- 2026-12-18 · - · SITES+ART · 1.2.4-M12 · site art redone: sites-screen card art is now `SCN{}` (10 hand-drawn SVG scenes, one per site, drawn by `art(s)`); in-game backdrop (`drawBackdrop`/`drawScenery`/`floorPattern`/`SIDE`/`TH`) rebuilt with shaded props (`lit()`, `glow()` helpers), 3-stop skies, per-site scenery (quarry walls+crane, river banks+stones, banded mesas, mine entrance+headframe, trench+dead trees+wire, amber forest+light rays, ruins ziggurat+arch+palms, ice peaks+aurora, crater rim+meteor streaks, crystal cavern+beams), new ground textures, better sign, vignette. New side prop `tree` (amber). Verified by rendering all 10 in Node; not playtested in a browser · next: playtest
- 2026-12-19 · - · AUDIO · 1.3.0-M13 · sound pass (user: synthesized WebAudio, one music loop, push to main). `SECTION: AUDIO` rewritten: buses (sfx `_sb`, music `_mb`) -> master -> compressor; helpers `tone/noise/chime/thump/knock/duck`; 49 `SFX{}` entries (UI hover/click/back/swipe/whoosh/page/bell/modal/notify/deny, scan lidar/blip/found/xfound/xon/timeup, auction bid/rbid/outbid/rout/pass/call/gavel, money coin/cashup/spend/buy/upgrade/xp, reveal engine/dig/uncover/pop1/pop2/chest/fake/rare/epic/legend, results win/lose/level/setdone/rebirth); X-ray hum loop `xhum(on)`; music = 16-bar 104 BPM D-minor loop (pad, bass, arp, lead + echo, light drums), lookahead scheduler `musicSync/musicTick`, ducks under big fanfares, pauses when tab hidden or muted. New top-bar music button `#tMusic` (`S.settings.music`, default true); mute silences everything. New `SECTION: SOUND_HOOKS` before BOOT wraps `go/openModal/closeModal/toast/refreshTop` (screen whoosh, popup, toast, cash/XP sounds when no other sound just played) + hover tick. Direct hooks in SCR_SCAN, SCR_BID, SCR_REVEAL, SCR_SITES (swipe), SCR_UPGRADES. Verified in Node: script syntax OK, all 49 sfx and 2 music loops run on a mock AudioContext, every `sfx('name')` in the file exists. Not heard in a browser · next: playtest (balance of music vs sfx volume is by guess: `MUS_VOL` in AUDIO)
- 2026-12-19 · - · L4 · 1.3.1-M13 · reveal dig fix (user: excavator above the ground; extra ground layer popped in at the start then vanished). SCR_REVEAL: the soil slabs `.rv-sl` are now canvas snapshots of the real backdrop (`snap()`), so no new layer appears at t=0; a darker pit (`.rv-pit`, same snapshot dimmed + strata tint) shows underneath as slabs are scooped; excavator and dirt chips use ground line `GT` = backdrop horizon (36%, river 41%) + 7% instead of a fixed 34% (do NOT name it `T`: that shadows the translate fn). Verified with headless Firefox screenshots on quarry + river, no JS errors · next: playtest
- 2026-12-19 · - · L4 · 1.3.2-M13 · reveal dig: dust on the ground. SCR_REVEAL `dust(x,yo,n,size,spread,up)` puffs (`.rv-dust`, colour = lightened site strata) at the tracks each time the excavator moves, big cloud + second wave at each scoop, settling cloud at the end; 5 drifting `.rv-haze` blobs along the ground line behind the excavator. Verified with headless Firefox screenshots, no JS errors · next: playtest
- 2026-12-19 · - · L1 · 1.4.0-M14 · UI palette (user: charcoal with warm ember tones, hot pink accent, UI only): `:root` accent vars `--yellow/--yellow2/--yellowD` are now hot pink (#ff3d9a/#e6197f/#8a0f4f; names kept so inline `var(--yellow)` follows); dark surfaces moved from indigo to warm charcoal (`--bg0 #0e0b0a`, `--panel #221c1a`, `--panel2 #342825`, `--text #fff2ec`, `--mute #b39b93`, scene frame #4d3a33, outline #1a0f0c) in the global CSS and every per-screen CSS block; `.btn` is pink gradient with white text (was dark text on yellow); `.mt-chip.on` / `.rv-it .bd` text white; button sparks, XP pop and XP glow are pink. KEPT on purpose: gold coin, legendary gold (`--r-legendary`), green cash, red buttons, orange lot tab, rarity colours, site art and canvas outlines (`OL`), and the animated background glow `#stage::before` (user chose UI only). Verified with headless Firefox screenshots of HQ, sites, upgrades, collection, scan, help; no JS errors · next: playtest
- 2026-12-19 · - · L1 · 1.4.0-M14 · UI palette changed again (user: different colours, still dark): warm charcoal + hot pink -> deep ocean teal + aqua. `:root` `--bg0 #061015`, `--panel #0f212a`, `--panel2 #1a3743`, `--text #e8fbff`, `--mute #85aeb8`, accent vars `--yellow/--yellow2/--yellowD` (names kept) = `#2ee6d6/#12b5ae/#0a5f5c`, scene frame `#2c5663`, outline `#04161b`; same swap in every per-screen CSS block. `.btn`, `.step .n`, `.mt-chip.on`, `.rv-it .bd` text is now dark teal `#032a2c` (white was unreadable on aqua); `.btn.dark/.red` get a dark text-shadow; button glow/XP glow/sparks are aqua; animated background glow `#stage::before` is now aqua + blue (was violet + amber). KEPT: gold coin, legendary gold, green cash, red buttons, orange lot tab, rarity colours, site art, item art. Verified: script syntax OK, headless screenshots of HQ, sites, upgrades, collection, help, no JS errors · next: playtest
- 2026-12-19 · - · L1 · 1.4.0-M14 · UI palette changed again (user rejected the teal; chose palette 14 'Midnight + amber', peach swapped for amber): `:root` `--bg0 #0e0b1a`, `--panel #1a1530`, `--panel2 #2a2248`, `--text #fff3ec`, `--mute #a89cc4`, accent vars `--yellow/--yellow2/--yellowD` = `#ffc933/#ffb300/#a86d00`, scene frame `#3f3566`, outline `#0a0716`; text on accent buttons/chips is dark brown `#3a2008`; `#stage::before` glow back to violet + amber. NEW class `.btn.money` (green gradient `#6df5b8→#25c77f`, dark green text, `#13814f` edge): used for every cash button: daily-gift Claim, mission Claim, Bid, custom-bid OK, upgrade Buy (unaffordable/locked/MAX stay `.btn.dark`). Rule: money buttons are green only. Verified: syntax OK, headless screenshots of HQ, upgrades, scan, bid, no JS errors · next: playtest
- 2026-12-19 · - · L4 · 1.4.0-M14 · HQ is now a digging tool room whose interior depends on rank (PROPOSED tiers, tunable in `HQ_TIERS` in SCR_HQ: Tool Shed Lv 1-3 = small wooden shed inside dark soil; Garage Workshop Lv 4-7; Field Office Lv 8-11; Dig Lab Lv 12-15; Tycoon HQ Lv 16-20 = full-size marble hall). `hqDraw(canvas,tier)` paints the room (canvas behind the HQ scene; walls, floor, tools on pegboards, benches, lab/drill rig, vault, trophy case with gold pick and shovel, lights); `hqTier(level)`. The scene tab now shows the room name; a small chip under it shows 'Lv. N · rank · next room at Lv. X'. Best Finds is now a smaller 420px shelf mounted on the back wall (frame colour per tier, icons 52px, values >= 100k abbreviated); stats stay at the bottom; `.hq-lamp` no longer used. Rebirth drops the room back to the Tool Shed (level resets). Verified: syntax OK, headless screenshots of all 5 tiers + filled shelf, no JS errors. Not playtested on a phone · next: playtest, tell me which rooms to change
- 2026-12-23 · - · L3 · 1.7.5-M17 · bigger text on the bidding screen (SCR_BID CSS only; side panel wider via `.bd-cols`, tighter spacing). Checked in headless Chromium, not on a real phone · next: playtest feedback
- 2026-12-23 · - · L1+L4 · 1.7.6-M17 · win banner text now tiered by profit/paid (JACKPOT only at 200%+); new music loop (118 BPM, C major); cash register sound `SFX.register` on `.btn.big` · next: playtest feedback
- 2026-12-23 · - · L1 · 1.7.7-M17 · music replaced with cosy lo-fi chill loop (74 BPM, F major), softer music lowpass · next: playtest feedback
- 2026-12-23 · - · L3 · 1.7.8-M17 · removed number spinner arrows from the custom bid input · next: playtest feedback
- 2026-12-23 · - · L3 · 1.7.9-M17 · inspection clock also pauses while aiming the tap X-ray; normal probe is disabled while aiming · next: playtest feedback
- 2026-12-26 · - · all · 1.8.0-M17 · won lots saved in `S.pending` until paid (resumes the dig on restart); CSS text <=14px raised one step; round top-bar buttons 52px with larger hit area; Poppins 400/600/700/800 embedded in index.html (OFL) · next: playtest on a phone
- 2026-12-26 · - · L1 · 1.8.1-M17 · help popup: Privacy Policy and Support links (hidden on CrazyGames) + 'Privacy options' consent button (Android, only when UMP says required; `PF.privacy` in core.js) · next: test links and consent on a phone
