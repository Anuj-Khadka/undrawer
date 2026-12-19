# Undrawer

*Undrawer your old phone.*

An old Android phone comes out of the drawer, sits sideways on a desk, and becomes a live panel for my computer. The computer runs a small server, and the phone opens it as a full-screen web app. Inspired by PhoneBox, but written from scratch so I can learn.

Similar projects already exist (PhoneBox, Nookdeck, Desko, DeskThing). What should make this one stand out is that **the phone reacts to what I'm doing**, starting with the voice screen.

Name: "Undrawer" in text, `undrawer` for the folder and repo. Check that the name is free on GitHub before making the repo public.

## How to work with me (most important)

**I write the code. You coach.**

- Don't create or edit app code unless I explicitly ask you to.
- Explain the idea first, then give me one small task at a time, with a way to check that it works.
- When I'm stuck, give a hint first, then a bigger hint. Show a full solution only if I ask.
- Review my code honestly. Point out bugs, security problems and simpler approaches, and explain why.
- You may read files, run my code and run tests without writing code for me.
- If I try to add features outside version 1, remind me of the "Later" list.

I know Python, HTML, CSS and JavaScript.

## Rules the app must never break

1. Nothing leaves the computer except to my own phone. No analytics, outside fonts, CDN scripts or cloud services. The one exception: the computer may download song artwork and pass it to the phone.
2. The server listens on `127.0.0.1` only, until pairing and encryption exist.
3. Being on localhost is not enough protection: any website open in the browser can try to send requests to it. Check the `Host` and `Origin` headers.
4. The phone sends named actions such as `next` or `seek 90`. The server accepts only an approved list, and never a raw command.
5. Microphone: measure loudness, then throw the audio away. Never save it or send it.

## Version 1

Home, clock, Spotify player, voice screen.

## Later

Activity monitor (top apps), YouTube (probably needs a browser extension), message notifications (hard on macOS), Wi-Fi connection, Windows, iPhone, automatic light/dark, other themes.

## Tech decisions

- **Server:** Python. `psutil` for system stats.
- **Phone screen:** plain HTML, CSS and JavaScript. No framework.
- **Live updates:** WebSockets.
- **Connection:** USB first, using `adb reverse`. The phone then sees the panel as `localhost`, which Chrome treats as secure, so installing it, full screen and keeping the screen awake should work without a certificate.
- **Phones:** Google Pixel 6a and an Oppo (model unknown). The layout must scale.
- **Computer:** Mac first. Keep operating-system code in separate adapters so Windows can be added later without changing the rest.
- **Spotify on Mac:** AppleScript through `osascript`. Not yet tested on my machine.
- **Voice screen:** detect that the microphone is in use. The signal says the mic is on, not why, so calls may trigger it too.

## Template system

Keep three things separate:

- **Theme:** how it looks (colors, font, corners). One JSON file each.
- **Layout:** which widgets, in what order, at what size. One JSON file each.
- **Widget:** what it shows. Code.

A template is one theme plus one layout.

- Each page is a grid, 8 columns by 4 rows. Sizes are in cells, such as `2x2`, `4x2` or `8x4`.
- Save only the order and sizes, never page numbers. Code places the widgets, and anything that doesn't fit starts a new page.
- Pages move vertically and snap one whole section at a time, like the iPhone Control Center (CSS scroll snap).
- Undecided: should a later widget jump back to fill a gap on an earlier page, or stay in order?

## Design

- Default theme: **Silver dark**. Second theme: **Silver**.
- Landscape. Slim menu on the left with four icons: home, clock, player, activity.
- Rounded tiles, brushed metal background, black panels, one red accent, Inter font (stored in the project, not loaded from the web).
- Silver dark: background about `#1C1E21` to `#41454A`, text `#F2F4F5`, red `#E8604F`.
- Silver: background about `#B9C0C5` to `#F4F6F6`, text `#17181B`, red `#B94237`.
- Voice screen: the menu disappears and a live wave fills the screen. When the voice stops, return to the previous screen.
- Lost connection screen: the title and description use the same font, Poppins.
- Screenshots go in `design/`.
- - Animations: follow design/ANIMATIONS.md, one at a time. prototype-source.html is reference only; don't port it for me.

## Build order

1. `web/themes/silver-dark.json` and `web/layouts/everyday.json`, plus placing the widgets on paper and writing down the placement rule **(I am here)**
2. A server that shows the computer's clock in the computer's own browser
3. The same clock on the Pixel over USB
4. The grid, widget sizes and snapping pages
5. Spotify: read the song, then control it
6. Voice screen
7. Security checks and testing, then a 30-second demo video
