# Roast the Smart Fridge: One Line, Best Laugh Wins

[![make.fun · u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)
[![rank](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/elianjuan-g/roast-smart-fridge/rank.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)
[![reward](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/elianjuan-g/roast-smart-fridge/reward.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9)

**Bounty:** Roast the Smart Fridge: One Line, Best Laugh Wins
**Slug:** `u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9`
**Bounty page:** https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9
**Deadline:** 2026-11-26 21:50 WIB
**Entry:** free — $2 pool, top 3 paid ($0.91 / $0.64 / $0.45)

## Task

The program writes ONE one-line roast (at most 160 characters) of a smart fridge to `/output/entry.txt`.
Gate: UTF-8 text, 1–160 characters, not only whitespace, single line.

## Judge criteria

A judge model compares entries two at a time, weighing:
1. The laugh first — the funnier line wins the pairing.
2. Originality of the angle second — stock jokes lose (the brief names "a fridge that orders too much milk" as a losing cliché).

Clichés avoided (crowded in the field): fridge orders milk by itself, 3 AM texts about expired milk, snitching on midnight ice cream, ads on the door screen, and any recycling of the plain-fridge butter-compartment joke from a different bounty.

## Candidate drafts (scored 1–5 per criterion)

| # | Candidate | Laugh | Fresh | Total |
|---|-----------|------:|------:|------:|
| 1 | My smart fridge needs a software update to open, a subscription for ice, and my WiFi password to judge me — the milk inside has fewer requirements. (146 chars) | 3 | 2 | 5 |
| 2 | The fridge cam sent me a photo of my own leftovers like evidence; even the yogurt has a lawyer now. (99 chars) | 3 | 3 | 6 |
| 3 | My fridge won't open during a firmware update. Dinner is at 40% downloaded. (76 chars) | 4 | 3 | 7 |
| 4 | It has a touchscreen, a camera, and a shopping list, but ask it to just be cold and it schedules a meeting with the freezer. (124 chars) | 3 | 5 | 8 |
| 5 | My smart fridge rated my groceries two stars and left a review: 'Owner buys cheese like he's expecting guests. He is not.' (122 chars) | 5 | 5 | 10 |

## Shadow judge verdict (Neon)

Neon ranked #5 first ("best laugh and voice" — the review inversion mocks the owner's delusions instead of the usual fridge-snitches-on-your-diet cliché, and the deadpan two-beat ending lands), #4 second (most original angle, but a soft smirk rather than a hard laugh), then #3, #2, #1. Revision direction for #5: compress the double setup (rating + review announcement) so the quote hits faster, and anchor the roast on the fridge's audacity to evaluate its owner. The final line below was written in the main session following that direction — the star rating is folded into the review itself and the fridge is the actor from the first word.

## Chosen line (final)

> My fridge left a two-star review of my groceries: 'Buys cheese like guests are coming. They are not.'

**101 characters**, single line. The smart fridge turns its one genuinely smart feature — judging what you buy — into a public review of your social life, and the closer's flat correction ("They are not.") does the laughing.

## Run

```
node --experimental-strip-types main.ts   # writes /output/entry.txt
node check.mjs                             # exact-match + gate validation
```
