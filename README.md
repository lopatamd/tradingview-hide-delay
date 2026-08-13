# TradingView Hide Chart Delayed D

Hides the orange delayed-data **D** stamped on the last bar of a TradingView chart.

Does **not** hide D badges in the watchlist or symbol details panel.

## Install (Chrome)
0. Save the files in a folder called `hide-delayed-d` 
1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select `hide-delayed-d`  folder
5. Open or refresh a delayed chart (e.g. `OMXSTO:SAAB_B`)

If you already loaded it, click **Reload** on the extension card after pulling updates.

## Toggle

Click the extension icon and use the switch:

- **On / Hidden** — last-bar chart D is removed
- **Off / Visible** — normal TradingView behavior

Open TradingView tabs reload when you toggle so the badge state applies cleanly.

## What it does

TradingView draws the last-bar D when feature flag `delay_status_on_last_bar` is enabled. This extension turns that flag off before the chart creates the badge.

Cosmetic only — quotes remain delayed.

## Test checklist

- [ ] Last-bar chart D is gone on a delayed symbol when toggle is on
- [ ] Toggle off brings the chart D back after reload
- [ ] Watchlist D badges still visible either way
- [ ] Details-panel D still visible
- [ ] Interval toolbar `D` (daily) still works
