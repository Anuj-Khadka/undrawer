# Undrawer: motion spec (Silver dark)

Exact values from the design prototype. The source is in `prototype-source.html`, for reference only: it uses a design tool's template format and won't run by itself.

**For Claude Code:** I'm building these myself. Coach me through them one at a time. Don't port the prototype for me.

## Ground rules

- Animate only `transform` and `opacity` where possible. They are the cheapest for an old phone.
- Plain browser features are enough: CSS transitions, `element.animate()` and pointer events. No animation library.
- Turn all motion off when `prefers-reduced-motion: reduce` matches.
- Set `touch-action: none` on the app, or the browser will take over swipes.
- Test on the Pixel after each one. If it stutters, cut the glow and the tilt first.

## Springs used

| Name | Easing | Used for |
|---|---|---|
| Enter | `cubic-bezier(.3, 1.45, .5, 1)`, 460ms | Tiles, titles, icons |
| Release | `cubic-bezier(.3, 1.9, .5, 1)`, 500ms | Letting go of a button |
| Marker | `cubic-bezier(.3, 1.35, .5, 1)`, 500ms | Menu marker |

A second number above 1 makes the motion overshoot and settle back.

## Build these first

### 1. Button press
- Finger down: `scale(.88)` in 120ms, ease-out.
- Finger up: back to normal with the Release spring.
- Check: tapping quickly never leaves a button stuck small.

### 2. Screen change
- Each tile starts 70px away at `scale(.94)` and opacity 0, then settles with the Enter spring.
- Each tile starts 45ms after the one before it.
- Direction: from below when moving down the menu, from above when moving up.
- Check: the old screen is gone before the new tiles overlap it.

### 3. Moving sound wave
- While playing, each bar loops between `scaleY(1)` and a value from .5 to .85.
- Each bar takes 380 to 640ms per beat, with a different start point, alternating forever, ease-in-out.
- Pausing stops every bar at full height.
- Check: pausing really stops the animations and doesn't just hide them.

## Then these

### 4. Swipe between screens
- Decide the direction after 10px of movement: mostly vertical changes screens, mostly horizontal seeks.
- While dragging: the screen moves at 45% of the finger's distance, shrinks up to 6%, and fades up to 45%.
- Let go after more than 50px: change screen. Less: spring back over 500ms.
- Order: home, clock, player, activity, then around again.
- Check: a swipe that starts on a button must not also press it.

### 5. Seeking
- Drag sideways. One full screen width equals the whole song.
- Bars near the current position grow by up to 46 percentage points, fading out over about 5 bars on each side.
- On the player screen, the title is replaced by the time in large type.
- Tapping the wave jumps to that spot.

### 6. Changing songs
- Dragging the cover: it moves at 70% of the finger's distance and rotates .03 degrees per pixel.
- Let go after more than 60px: change song. Left is next, right is previous.
- New cover: starts 90px to the side, rotated 5 degrees, `scale(.86)`, opacity 0. Takes 520ms.
- New title: starts 46px to the side, 60ms later.
- Previous restarts the song if it is more than 3 seconds in.

### 7. Menu marker
- One marker moves behind the icons. Don't give each icon its own background.
- Marker spring, `transform` only.

### 8. Play and pause
- Icon: from `scale(.3) rotate(-70deg)` with the Enter spring.
- Button: a red ring grows from 0 to 24px and fades out in 620ms.

### 9. Volume slider
- Use pointer capture, so dragging outside the slider still works.
- While held: slightly wider and taller. Past either end: stretches up to 10% taller and gets slightly thinner.
- Let go: 550ms with the Release easing.
- Shows the number while held. Icon: muted at 0, low under 45, full above.

## Polish, last

### 10. Tile tilt
- `perspective(600px)`, up to 7 degrees each way toward the finger, `scale(.97)`.

### 11. Tile opens into its screen
- The new screen grows from the tapped tile's position: `scale(.4)` to 1 in 480ms, `cubic-bezier(.25, 1.2, .4, 1)`.

### 12. Touch light
- Glow: 340px soft white circle at 17% opacity that follows the finger, fading over 350ms.
- Tap ring: 180px circle, from `scale(.15)` and 50% opacity to full size and invisible, 620ms.

### 13. Light sweep
- A soft white band at 13% opacity crosses the screen in 950ms on each screen change.

### 14. Numbers and charts
- CPU number counts up in 650ms, slowing at the end.
- CPU ring draws in 900ms.
- App bars grow from the left in 620ms, 60ms apart.
- History bars grow from the bottom in 420ms, 12ms apart.
- Clock digits slide up from 45% below when the minute changes.
- Memory and battery flip with `rotateX(90deg)` to flat.

### 15. Voice screen
- Opens from the center outward: each bar grows from `scaleY(0)` in 520ms, 12ms later per step from the center.
- Wave: 64 bars, updated about 9 times a second, with a 120ms height transition. The loudest bars turn red.
- In the prototype the wave is simulated and follows a finger. In the real app it follows the microphone's loudness.
- Holding the Home icon for 550ms opens this screen. That is only a preview shortcut.

## What the prototype fakes

Songs, CPU, memory, battery and the voice wave are sample data. Only the clock is real.
