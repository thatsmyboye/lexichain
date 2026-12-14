# Lexichain

A strategic word-chain game where each word must share at least one tile with the previous word. Play at **[lexichain.banton-digital.com](https://lexichain.banton-digital.com)**.

## How to Play

1. Select adjacent tiles on the grid to spell a word (minimum 3 letters).
2. Every word after the first must **reuse at least one tile** from the previous word — that's the chain.
3. Special tiles appear as the game progresses and add risk, reward, or chaos.
4. Score as many points as possible before time or moves run out.

Tile selection works three ways:

- **Drag** through adjacent tiles (diagonals count) and release to submit. Releasing anywhere, even off the board, ends the drag.
- **Tap** tiles one at a time, then press **Submit** or tap the last tile again. Tapping an earlier tile trims the word back to it; tapping a non-adjacent tile starts a new word.
- **Type** on a keyboard: letters trace a matching path automatically (preferring one that reuses a tile from your last word), **Enter** submits, **Backspace** removes a letter, **Esc** clears.

Time Attack, Survival, and Chaos keep the board locked behind a Start button so nothing can be played before the round begins.

## Special Tiles

All 13 special tile types can appear during play. Each is visually distinct by border shape, corner style, and animation — not just color.

| Tile | Shape cue | Effect |
|------|-----------|--------|
| **Stone** 🪨 | Heavy double border, square corners | Blocks the path — cannot be included in any word. Cleared by surrounding plays. |
| **Wild** ? | Dashed border | Acts as any letter you choose. Pick the letter when submitting the word. |
| **Multiplier** | Pulsing border | Multiplies the word's total score by 2×, 3×, or 4×. |
| **X-Factor** | Thick border + corner dots | When used, randomises all four diagonally adjacent tiles (clearing their special types too). |
| **Shuffle** | Shuffle icon | Redistributes all non-frozen board letters randomly when used. |
| **Freeze** ❄️ | Dotted border + inner rim | Freezes orthogonally adjacent tiles on spawn; frozen tiles cannot be shuffled or replaced. |
| **Decay** 🦠 | Yellow-green gradient | Spreads to adjacent tiles each turn, swapping them for low-value letters. |
| **Mirror** 🪞 | Light grey, square corners | Repeats the letter immediately before it in your word path. |
| **Magnet** 🧲 | Red-grey gradient | On spawn, pulls vowels into all orthogonally adjacent positions. When played in a word, one of those vowels becomes a Wild tile. |
| **Bomb** 💣 | Circular tile | Blasts all tiles within a Manhattan distance of 2 when used, removing their special types. |
| **Chain** ⛓️ | Amber gradient | Adds +10 bonus per path tile beyond 4, per Chain tile in the word. |
| **Ghost** 👻 | Dashed border + fade | Contributes no letter — useful for routing a path without adding to the word. |
| **Tax** 💰 | Gold gradient | Applies a 0.7× penalty multiplier per Tax tile in the word. Avoid if you can. |

Special tiles have an **expiry counter** (top-left) — they disappear after that many turns if not used.

## Game Modes

| Mode | Description |
|------|-------------|
| **Classic** | Unlimited words; Stone tiles accumulate progressively. |
| **Daily Challenge** | Fixed board, same for all players each day. Share your score. |
| **Daily 5×5** | Like Daily but on a larger grid. |
| **Target** | Reach a score target (Bronze / Silver / Gold / Platinum) with unlimited moves. |
| **Time Attack** | Score as high as possible before time runs out; speed multiplier grows with each word. |
| **Endless** | Stone tiles get denser and stay longer as difficulty escalates. |
| **Zen** | Relaxed play with undo support. Scoring is halved. |
| **Blitz** | Race mode with an escalating multiplier. |
| **Survival** | Waves of challenges, each with a word limit or a clock. Fail a wave and you lose a life. A boss every fifth wave, a shop after each boss. |
| **Puzzle** | Curated boards with specific constraints to solve. |
| **Chaos** | High volatility — anything goes. |

Mini-Marathon, Prestige Endless and Weekly Gauntlet exist in code but are hidden from players (`HIDDEN_MODES` in `src/lib/gameModes.ts`). Mini-Marathon and Prestige Endless are not finished yet.

## Progress and sharing

- **Daily hub** on the title screen: today's Daily and 5×5 status, streak calendar, countdown to the next puzzle, and (signed in) how many played and your percentile.
- **Trophy case** at `/trophies`: every achievement, with hints for locked ones. Unlocks are kept in localStorage and merged from saved results when you sign in (`src/lib/trophies.ts`).
- **Personal bests** per mode in the HUD, mode tiles, and results screen (`src/lib/personalBests.ts`).
- **Results screen** with missed words, word definitions (Wiktionary via dictionaryapi.dev; only the word is sent), text sharing, and a PNG share card showing score, medal, average overlap (tiles reused from the previous word), best word and play streak (Daily cards hide the letters).
- **Guided first game** on first visit (`src/components/tutorial/FirstRunTutorial.tsx`), replayable from the title screen.
- **Skins** theme the whole screen (background, accents, path color, board frame) with CSS tile textures; Neon forces dark mode. Seasonal skins appear in their date windows (`src/lib/tileSkins.ts`).

## Accessibility

- All tile types are distinguishable by **shape and border style** in grayscale (no color required).
- Animations respect **`prefers-reduced-motion`** everywhere (a global rule in `src/index.css` also covers inline animations; the floating title-screen tiles are not rendered).
- Four **color-vision modes** (Protanopia, Deuteranopia, Tritanopia, Achromatopsia) remap the valid/invalid/warning feedback colors through CSS tokens (`--ok`, `--bad`, `--warn`); icons and a dashed path line carry the same meaning without color.
- **High-contrast mode** darkens secondary text, strengthens borders, and thickens tile outlines; it applies on every screen.
- **Keyboard play**: tiles are buttons with a roving tab stop. Arrow keys move between tiles, Space selects, typing letters traces a word, Enter submits.
- **Screen readers**: every tile has a descriptive label (letter, position, special tile, selection order); word results, score changes, special-tile spawns, timer warnings, and game over are announced through live regions.

## Development

```sh
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Lint
npm run lint
```

**Stack:** React + TypeScript · Vite · Tailwind CSS · shadcn/ui · Supabase

## Mobile apps (iOS and Android)

`mobile/` is an Expo app that packages the deployed game for the App Store and Google Play. It
loads the live site in a native WebView and adds native haptics, the system share sheet, offline
play, a native splash screen and Android back-button handling. A web deploy updates the apps too.
Setup, builds and the store checklist are in [`mobile/README.md`](mobile/README.md).

The web side of that integration is `src/lib/nativeApp.ts`; it does nothing in a browser.

## Score System

- **Base score**: 10 points per letter.
- **Rarity bonus**: uncommon letters (+5 each), rare letters (+15 and a flat bonus).
- **Length bonuses**: +25 (5 letters), +75 (6), +175 (7), +325 (8+).
- **Link bonus**: +10 per shared tile with the previous word, up to a 2× multiplier at 3+ shared tiles.
- **Multipliers** (Multiplier tiles and mode multipliers) apply on top.
- **Chain tiles** add +10 per extra path tile (beyond 4) per Chain tile in the word.
- **Tax tiles** apply a 0.7× penalty per tile.

## Medals

Bronze, Silver, Gold and Platinum are score targets. Each mode has its own, in `src/lib/medalTargets.ts`:

| Mode | Bronze | Silver | Gold | Platinum |
|------|-------:|-------:|-----:|---------:|
| Daily, Daily 5×5 | 1,500 | 2,500 | 4,000 | 6,000 |
| Chaos (15 moves) | 1,800 | 3,000 | 4,800 | 7,200 |
| Time Attack | 1,500 | 4,000 | 7,000 | 12,000 |
| Classic | 3,000 | 6,000 | 10,000 | 16,000 |

Zen, Survival, Endless and Puzzle award no medals; their HUD shows the personal best instead. Zen is the no-pressure mode, Survival is measured in waves, and Endless and Puzzle have their own goals.

The Daily's targets are the reference. The others were set by playing each mode with the same three test players (short words, mid-length words, longest words) and scaling so the same standard of play earns the same medal. Classic has no fixed end, so its medals mark how far a session has gone.

## Survival

Each wave sets a challenge: for example "find 4 words of 5+ letters", "earn 1,200 points", or "find 3 words in 45 seconds". The rules live in `src/lib/survivalMode.ts` (definitions) and `src/lib/survivalModeLogic.ts` (wave planning and validation).

- **Word limit or clock.** A wave allows a few more words than it asks for (two spare early on, one from wave 5, none from wave 12), or runs on a timer. Run out before the challenge is done and the wave is failed.
- **Failing a wave costs a life.** A Shield or Life Link takes the hit first. The same wave then starts over on a fresh board with a different challenge. The run ends when the last life is lost.
- **Challenges fit the board.** A challenge is only offered when the board holds clearly more qualifying words than it asks for. If nothing fits, a fresh board is dealt. A board that runs out of words is replaced at no cost.
- **Harder as you go.** Wave 1 is a warm-up that cannot be failed. Challenges that need long or particular words join from wave 4, and score and time targets rise with the wave number.
- **Bosses** come every fifth wave, and the **shop** opens after each one. Shop prices rise steeply with the wave: an extra life costs 7,500 points at the first shop and 37,500 by wave 21.
- **Choice events** can come up between waves from wave 3. Their point amounts follow the shop's price scale, and an event can never take the last life.
- **"No mistakes" waves.** A wrong word wipes the progress made and uses up a word.
- **Lives come back slowly.** Beating a boss, three perfect waves in a row, and a 10-word combo each give a life fragment; three fragments make a life. A 15-word combo gives a whole life.

## Progression

Lexichain is free to play, with no XP, player levels, store, or items to buy or earn:

- **All modes are open.** Every game mode is available to everyone from the start. Mode selection lives in `src/components/game/AdvancedGameModes.tsx`.
- **No purchases.** There is no store, checkout, or payment code, in the app or on the backend.
- **No consumables.** Every player plays the same board with the same tools. Hints exist only where a mode provides them (Zen mode, and some Survival power-ups).
- **Daily login streaks** are tracked and shown on the daily hub (`src/hooks/useLoginStreak.ts`). They grant nothing.
- **Medals, trophies and goals** are the rewards: see `src/lib/achievements.ts` and `src/lib/goals.ts`.
