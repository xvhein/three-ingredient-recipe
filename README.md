# The 3-Ingredient Home Recipe That Tastes Expensive

[![make.fun · u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/xvhein/three-ingredient-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/xvhein/three-ingredient-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

Entry for the make.fun bounty
[u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f):
one line, at most 160 characters — three cheap ingredients plus one small
trick, a dish that tastes like it came from an expensive restaurant.

## The line

> Golden potatoes slow-roasted with whole garlic until crackling, dusted
> with smoked paprika — crisp outside, fluffy inside, tastes far fancier
> than it is.

Three ingredients: potatoes, garlic, smoked paprika. The trick is
slow-roasting the potatoes with whole garlic cloves until the edges
crackle — the sweet roasted garlic and the smoky paprika do the work a
restaurant sauce would.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` outside the grader). No network and no randomness; the
same bytes are written on every run.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
