# twinlight-atelier-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/matthewchen0921/twinlight-atelier-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/matthewchen0921/twinlight-atelier-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Atelier — Seven Small Lies** is a complete spot-the-difference game: five hand-drawn canvas scenes (a dawn harbour, an alpine village, a night market, a botanical glasshouse and a coral reef), each shown as two near-identical pictures with eight differences hidden by design — a missing emblem, a changed sign, a recoloured lantern, a moved cat, a clock telling another hour. Click either picture to mark a find; markers ring both panels and the big counter of how many remain ticks down. Wrong clicks cost time and break your streak, hints ring a region for a price, a magnifier lens and a keyboard cursor help with the small lies, and each scene is graded when the last difference falls.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 — or open game/index.html directly in desktop Chrome
```

Five scenes, 41 differences in all. Static files under `game/`, no network, no build step. Keyboard and mouse: click either picture, arrows/WASD move the cursor, Tab switches picture, Enter marks, H hint, Z magnifier, P pause, M mute. `?seed=` reseeds the decoration, `?shot=` stages the screenshots.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yg6b1b3z&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
