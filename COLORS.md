# Undrawer: exact colors

Taken from the design source. If `CLAUDE.md` disagrees, this file is right.

`rgba(255,255,255,.09)` means white at 9% opacity.

## Theme colors

These change between themes, so they belong in the theme JSON files.

| Role | Silver dark (default) | Silver |
|---|---|---|
| Main text | `#F2F4F5` | `#17181B` |
| Secondary text | `#C6CBD0` | `#3A3D42` |
| Accent red (charts, CPU ring, voice wave) | `#E8604F` | `#B94237` |
| Empty part of rings and bars | `rgba(255,255,255,.18)` | `rgba(23,24,27,.16)` |
| Glass tile and side menu | `rgba(255,255,255,.09)` | `rgba(255,255,255,.5)` |
| Glass tile outline, 1px inside | `rgba(255,255,255,.13)` | `rgba(255,255,255,.75)` |
| Icon on the selected menu item | `#17181B` | `#FFFFFF` |

### Metal background

A single 112 degree gradient. (The fine horizontal brush lines were removed — we preferred it smooth.)

Silver dark:
```css
background:
  linear-gradient(112deg, #1C1E21 0%, #2F3236 24%, #41454A 46%, #292C30 66%, #1A1C1F 80%, #2D3034 100%);
```

Silver:
```css
background:
  linear-gradient(112deg, #B9C0C5 0%, #E3E7E9 24%, #F4F6F6 46%, #CDD3D7 66%, #BAC1C7 80%, #DDE1E4 100%);
```

### Black panels

Silver dark: `linear-gradient(170deg, #1D1F22 0%, #0D0E10 42%, #050607 100%)`

Silver: `linear-gradient(170deg, #2B2D31 0%, #131417 42%, #0A0B0D 100%)`

### Widget tiles (keycaps)

Each widget sits on a raised key, like a Mac keyboard keycap. The glass values in the table above are for the side menu and other glass surfaces, not the widget tiles.

Face gradient — Silver dark: `linear-gradient(180deg, #3a3e44 0%, #2a2d32 58%, #202327 100%)`

Shadow (bevel, edge, lift) — Silver dark:
```css
box-shadow:
  inset 0 1px 0 rgba(255,255,255,.18),  /* lit top bevel */
  inset 0 -2px 3px rgba(0,0,0,.5),       /* lower inner shade */
  0 4px 0 rgba(0,0,0,.55),               /* the key's side / thickness */
  0 14px 24px -8px rgba(0,0,0,.7);       /* ambient drop shadow */
```

Silver (light): to define when the light theme is built.

### Selected menu marker

Silver dark: `linear-gradient(170deg, #F6F8F8, #BFC5CA)`

Silver: `linear-gradient(170deg, #2B2D31, #0A0B0D 70%)`

### Shadows

| Where | Silver dark | Silver |
|---|---|---|
| Glass tiles | `inset 0 0 0 1px rgba(255,255,255,.13), 0 6px 14px -8px rgba(0,0,0,.6)` | `inset 0 0 0 1px rgba(255,255,255,.75), 0 6px 14px -8px rgba(23,24,27,.4)` |
| Black panels | `inset 0 0 0 1px rgba(255,255,255,.09), inset 0 1px 0 rgba(255,255,255,.16), 0 10px 18px -10px #000` | `inset 0 1px 0 rgba(255,255,255,.22), 0 10px 18px -10px rgba(23,24,27,.6)` |
| Album art | `0 10px 18px -10px #000` | `0 10px 18px -10px rgba(23,24,27,.6)` |

## The same in both themes

| Part | Color |
|---|---|
| Text and icons on black panels | `#FFFFFF` |
| Secondary text on black panels | `#C9CDD2` |
| Play button | `#B94237` |
| Play button top highlight | `inset 0 1px 0 rgba(255,255,255,.35)` |
| Sound wave, played | `#FFFFFF` |
| Sound wave, not played yet | `#565A61` |
| Sound wave, current position | `#E8604F` |
| CPU history bars | `#8C9199` |
| CPU history, newest bar | `#E8604F` |
| Volume fill | `linear-gradient(100deg, #D3D8DB, #F4F6F6 50%, #C3C9CE)` |
| Volume icon | `#B94237` |

There are two reds on purpose. `#B94237` is the solid button, where white icons need contrast. `#E8604F` is brighter, for thin lines on dark backgrounds.

## Voice screen

Background: the theme's metal. Bars: the main text color. Loud bars and the dot: the theme's accent red.

## Lost connection screen

| Part | Color |
|---|---|
| Background | `#2F3136` |
| Text | `#FFF7F0` |
| Button | `#FFF7F0` |
| Button text | `#2F3136` |

## Effects (Silver dark only)

| Effect | Color |
|---|---|
| Touch glow, center | `rgba(255,255,255,.17)` |
| Tap ring | `#FFFFFF` |
| Light sweep, center | `rgba(255,255,255,.13)` |
| Play button pulse | `rgba(232,96,79,.65)` fading to 0 |
