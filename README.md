# TYPO3 Extension: xmas

The **xmas** extension brings the holiday spirit to your TYPO3 website by adding selectable festive animation presets (configured from a single dropdown), light/dark themes, and an optional accessible holiday modal popup.

## Features
- **Single-Select Animation Presets (`animationType`)**:
  - **Only Snow (`snowOnly`)**: Lightweight, GPU-composited falling snow particles without any character overlay.
  - **Snow + Santa Sleigh (Right to Left) (`snowSantaRightToLeft`)**: Falling snow with an animated SVG Santa and reindeer sleigh flying from right to left.
  - **Snow + Santa Sleigh (Left to Right) (`snowSantaLeftToRight`)**: Falling snow with an animated SVG Santa and reindeer sleigh flying from left to right.
  - **Snow + Waving Santa (Left Side) (`snowWavingSanta`)**: Falling snow with a standing cartoon Santa waving cheerfully on the bottom-left side of the page.
  - **Snow + Festive Icons (`snowFestiveIcons`)**: Falling snow with animated Big Star, Music, Christmas Tree, Big Snow Star, and Bell icons, each with configurable colors.
- **Theme Support**: Choose `light` (preserves your site's existing page colors) or `dark` (applies dark background/text styling along with dark-mode snow and modal colors).
- **Accessible Holiday Modal**: Optional greeting/offer popup (`role="dialog"`, Escape-key support, focus management, and per-session dismissal via `sessionStorage`).
- **Configurable Scope**: Displayed only on the site's root page by default, with an option to show across all pages.
- **CSP-Safe & Performance-Aware**: Uses TYPO3 `<f:asset.css>` / `<f:asset.script>` with zero inline scripts, pauses snowfall when the browser tab is hidden, and respects `prefers-reduced-motion`.

## Installation

### 1. Install via Composer
```bash
composer require northbridgenet/xmas
```

### 2. Include Configuration

**Option A: TYPO3 v13 & v14 Site Sets (Recommended)**
- Go to **Site Management -> Sites** in your TYPO3 Backend.
- Edit your Site configuration and add `northbridgenet/xmas` (**Xmas Holiday Animations**) to **Sets**.
- Configure options under **Site Settings**.

**Option B: Classic Static TypoScript (TYPO3 v12 / v13 / v14)**
- Go to the **Template** module in your TYPO3 Backend.
- Select your Root Page, choose **Edit the whole template record**, and open the **Includes** tab.
- Add `xmas` to **Include static (from extensions)**.

## Configuration
Customize via **Site Settings** (v13/v14) or **Constant Editor** (`PLUGIN.TX_XMAS`), or set keys under `plugin.tx_xmas.settings.*`:

| Setting | Type | Default | Description |
|:---|:---:|:---:|:---|
| `animationType` | Options | `snowWavingSanta` | Select `snowWavingSanta`, `snowOnly`, `snowSantaRightToLeft`, `snowSantaLeftToRight`, or `snowFestiveIcons`. |
| `themeMode` | Options | `light` | Toggle between `light` and `dark` visual styles. |
| `enableModal` | Boolean | `0` / `false` | Enable or disable the holiday greeting modal popup. |
| `modalTitle` | String | `Special Xmas Offer!` | Heading displayed inside the holiday modal. |
| `modalMessage` | String | `Merry Christmas!` | Custom message displayed inside the holiday modal. |
| `showOnAllPages` | Boolean | `0` / `false` | Show on all pages instead of only the root page. |
| `iconStarColor` | Color | `#fbbf24` | Color of the Big Star icon (`snowFestiveIcons` preset). |
| `iconMusicColor` | Color | `#ef4444` | Color of the Music icon (`snowFestiveIcons` preset). |
| `iconTreeColor` | Color | `#16a34a` | Color of the Christmas Tree icon (`snowFestiveIcons` preset). |
| `iconSnowStarColor` | Color | `#38bdf8` | Color of the Big Snow Star icon (`snowFestiveIcons` preset). |
| `iconBellColor` | Color | `#f59e0b` | Color of the Bell icon (`snowFestiveIcons` preset). |

## Technical Details
- **TYPO3 Compatibility**: `^12.4 || ^13.4 || ^14.0` (`12.4.0-14.9.99`)
- **Extension Key**: `xmas`
- **Author**: Team NorthbridgeNet (`NorthbridgeNet`)
- **TypoScript Hook**: Renders via `page.footerData.99`. If your site already uses index `99`, move it to another index in your sitepackage TypoScript. Templates, partials, and layouts can be overridden in your sitepackage via `page.footerData.99.templateRootPaths.20`, `partialRootPaths.20`, and `layoutRootPaths.20`.
