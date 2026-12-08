# Build agent tools

These scripts drive the planner's own maths to design and test builds for any class. The agent definition is `.claude/agents/d4-build-agent.md`. The synergy maps it reads are in `docs/synergies/`.

```bash
export NODE_PATH=/opt/npm-tools/node_modules
node tools/agent/run.js tools/agent/specs/<key>.json   # search, writes out/<key>.json
node tools/agent/save.js <key>                         # docs/builds/<key>.md and the planner library entry
node tools/agent/run.js --eval script.js               # run any script in the planner (LAB, LX, AGENT loaded)
```

- `lab.js`: damage lines, Effective Life, the gear search (item, four affixes and a temper for each slot), skill tree helpers and the Pit check.
- `labx.js`: the glyph, mercenary and charm searches.
- `pipeline.js`: `AGENT.build(spec)`. This is the whole search, ending in a report of damage, defence, caps, the Pit ladder, rotation facts, gear, glyphs, boards and charms.
- `save.js`: turns a result into planner notes, a chase list and a library entry.
- `specs/`: build ideas. Each file is one search, and the agent definition explains the format.
- `out/`: raw results.

A full search takes several minutes on two cores, because it tries every item in every slot.

## Changes, 23 Nov 2026
- Shield skills (Shield Bash, Shield Charge, Blessed Shield, Clash) deal no damage without a shield; a two-handed weapon can no longer win a shield build.
- Bastion of Sir Matthias: a retaliated Shield Bash is itself a Block when Shield Bash counts as Blocks, so the chain is counted, and Argent Veil's free casts block too.
- `LAB.line` now adds the damage that rides on the main line (Grief's poison, echoes and novas, gear procs) through `__D4X.riderDps(seg)`; pass `{ riders: false }` to leave them out. The build score does the same.
- Unique audit: The Furnace counts on elites, Windforce's triple damage, Protection of the Prime's Damage Reduction, Emblem of Staalbreak's Berserking, Nesekem's marked crits and Leoric's Crown gems are counted. Descriptions with no space after a full stop are now split into sentences.

## Changes, 24 Nov 2026
- Flat Weapon Damage lines (Grief's +750, unique Weapon Damage affixes) add to the assumed 2,000 damage weapon when `T.wdAuto` is set (the build score, `LAB.load` and the pipeline set it). A weapon damage typed by hand is the tooltip number and is left alone.
- Crushing Blow: Infinity (40%) and Strength (25%) Lucky Hit lines are added to the runeword data. `theory().crush` gives the proc rate; each proc takes about 5% of current Life (testers' figure) down to 40%. The Pit ladder's elite kill time uses `__D4X.killTime(life, dps, crush)`. Bosses leave it out (unknown effect).

## Data refresh (24 Nov)
- `tools/refresh-data.sh <d4data clone> <branch> <live|ptr>` rebuilds data/*-live.js or *-ptr.js from DiabloTools/d4data with extract.js (plus paragon, gear, cube).
- When Season 16 goes live, d4data master moves to 3.3.x: run it with `master live`, then drop the s16-patch.js ops the real data now covers.

## Season 16 live (6 Dec)
- Live data is now Season 16, build 3.3.0.74415, from d4data master. The old Season 15 files are kept as data/*-s15.js (key `s15`, the "Season 15 (old)" button); the Season 16 PTR files are gone.
- Season 16 rules (Weakened always 15%) apply to everything except `S.ver === 's15'`. The Season 16 aura potency rule is in the game files now, so the old pot16 switch does nothing on live.
- data/s16-patch.js keeps only the 10 patch-note numbers the files still don't show (live) and the 2 Season 15 zero fixes (s15). `__D4X.PATCH_MISS` must stay empty.
- tools/drift-fix.js corrects for the extractor in tools/ being a slightly different version from the one that built the shipped files (it let 59 broken "All Stats" tempers in and missed 7 real ones).
- tools/paragon.js reads glyphs 3.3 renamed (Rare_Str_Generic is Challenger) under their old ids, so saved builds keep working.
- Library scores (data/library-scores.js) were rerun on Season 16 for all 269 variants.
- 6 Dec: the 8 Paladin lab searches (Divine Lance full and Grief, Shield Bash Bastion, Fist full, Brandish, Shield Charge block, Grief Auradin and its boss version) were rerun on Season 16 and saved; library scores rerun.
- 8 Dec: Wing Strikes modelled as a damage line on Arbiter of Justice (200% every 2 s, 1.5 s with Wing Strike Recast; Seraph's Wings x(1+SF_12); uptime from Arbiter of Justice plus 4.5 s of Arbiter per Disciple cooldown cast with the Disciple Oath; no Lucky Hit). New build paladin-wing-hla. Specs can set `allies` (Holy Light carriers). The Talisman search now caps Horadric points at the number of non-unique jewelry slots; Shield Bash Bastion redone with 1 point.
