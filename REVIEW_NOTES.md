# Review notes: brave-meow-world/playtest.html

Scope: code review pass on `brave-meow-world/playtest.html` (branch `v3-fishing`). Fixes are small and local. Items marked "Not fixed" were left alone on purpose.

## Bugs

| # | Location (approx.) | Bug | Status |
|---|---|---|---|
| 1 | Shell markup, `#toast` (near `#modalBg` and the first `<script>`) | Two elements share `id="toast"`. The first one, inside `#frame`, has inline `style="display:none"`. `getElementById` returns it, so `showToast()` adds `.show` to a hidden element and no toast ever appears. | Fixed: removed the duplicate outside `#frame` and the inline `display:none`. |
| 2 | `defaultState`, `saveState()`, `loadState()` | `state.beltIngs` (ingredients on the belt, from the factory tick) is never saved or defaulted. Belt contents are lost on reload. | Fixed: added `beltIngs` to defaults, save and load (validated as an array). |
| 3 | `loadState()` | `needs` is copied from the save without merging defaults. A save missing a key (`fed`, `amused` or `cozy`) gives `undefined`, then `NaN` in the needs tick. | Fixed: merged with `defaultState.needs`. |
| 4 | `window.resetSaveData` | Resetting the save leaves any running `activeMinigameTimer` going. It can then update the modal after the reset. | Fixed: clears the timer before the reset. |
| 5 | Factory tick (`LOOP 2`) | Not a bug, but the tick was an inline `setInterval` that could not be paused or sped up. | Changed: now `factoryStep()` driven by `startFactoryClock()`, with `state.factorySpeed` (0, 1, 2, 4). This is the speed-dial feature. |
| 6 | `setInterval` demand toast (around the 38 s loop) | The condition `state.landscapeTab === 'shift' \|\| state.landscapeTab === 'factory'` is always true inside landscape mode, so it is dead logic. | Not fixed: harmless, and removing it changes nothing visible. |
| 7 | Factory tick, `bot_slicer` / `bot_press` / `bot_roller` branches | Bot machines are handled in the tick and in `isReadyBot`, but there is no `bot_*` entry in `MACHINES`, so the player cannot place them. These branches are dead code. | Not fixed: needs a design decision (add the machines, or delete the branches). |
| 8 | `state.rosterFilter` (set by `setRosterFilter`) | Not in `defaultState` and not saved, so the roster filter resets on every reload. | Not fixed: minor UX, and fixing it needs a save-format decision. |
| 9 | `petTick` setInterval (cat petting, around line 2383) | Cleared at the end of the normal path, but a cancel path that exits early could leave it running. Not traced in full. | Not fixed: needs a manual test to confirm. |

## Feature suggestions

1. Show the factory speed in the top HUD too, so it stays visible on the Sushi Shift tab.
2. Add a belt-capacity indicator to the factory grid (`beltIngs` is capped at 8).
3. Let the fishing minigame earn a rare item or a cat reward on a perfect catch.
4. Add a daily fishing streak bonus, stored in `state.metrics`.
5. Make the factory pause automatically while the tab is hidden, and resume on return.
6. Add a "fast forward" that runs N ticks at once when the player returns after being away.
7. Surface the `bot_*` machines in the palette or delete their dead branches (see note 7).
8. Persist `rosterFilter` and `factorySpeed` in one shared "UI prefs" object.
9. Add a per-tile tooltip showing what each machine is holding and its progress.
10. Add a sound and a short animation for the factory's "Waste Violation" warning.
11. Add a tutorial step that points to the Fish button and the speed dial on first run.
