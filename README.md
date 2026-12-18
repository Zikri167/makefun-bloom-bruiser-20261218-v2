# Bloom & Bruiser — Greenhouse Card Duel

[![make.fun competition](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Zikri167/makefun-bloom-bruiser-20261218-v2/rank.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Zikri167/makefun-bloom-bruiser-20261218-v2/reward.svg)](https://make.fun/c/best-card-game-20261218-0000)

An original card game built for the [make.fun](https://make.fun) best-card-game
bounty: [best-card-game-20261218-0000](https://make.fun/c/best-card-game-20261218-0000).

You are the gardener. Three bruiser plants — Sprout Imp, Madame Venus and
King Compost — have taken over the greenhouse. Spend Sun on tools, bees and
guards, plant seeds in three flowerbeds and water them until they bloom for
big damage, read the boss's face-up next move and counter it, then draft a
new card or relic before the next duel. Seasons rotate Sun / Rain / Wind,
combos reward sequencing (Pollination, Rain Dance, Compost, Full Bloom), and
three difficulties keep every run honest.

## Play

Serve `game/` with any static file server and open `index.html` in desktop
Chrome. No network, no build step, no external assets — all art is procedural
SVG and all sound is WebAudio synth.

Controls: mouse, or keys 1–6 to play a card, Q/W/E to pick a flowerbed,
Space to end the turn, Enter to confirm, R restart, M mute, P pause, H help.

## Hand in

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory
(`MAKEFUN_OUTPUT_DIR` outside the grader) and writes `dossier.json` via the
vendored `vendor/makefun-game.ts` from the competition kit, unchanged.

MIT licensed — see `LICENSE`.
