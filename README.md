# Nonprofit website sample

A sample homepage for a fictional food pantry, in English and French. I made it to show how I approach a website for a nonprofit.

**Live:** https://kur0s4ki.github.io/nonprofit-website-sample/

## What it does

- People who need food, volunteers and donors each have their own route from the first screen.
- The opening hours are at the top, on the shelf labels. The page marks the next opening and skips holiday closures.
- It works with a keyboard, with a screen reader and without JavaScript.
- It sets no cookies and loads nothing from other sites. The whole page is about 120 KB.

## Tested with

- Chromium, Firefox and WebKit, at 320, 390, 768 and 1440 pixels wide
- axe, for WCAG 2.0 to 2.2 at levels A and AA: no errors
- Lighthouse accessibility: 100

## Changing the content

The English page is `index.html` and the French page is `fr/index.html`.

- **Opening hours:** edit the `shelves` list. Change the text, then `data-open` and `data-close` next to it.
- **Holiday closures:** add the dates to `data-closed` on the same list, for example `2026-12-24`.
- **Colours and fonts:** they are at the top of `css/site.css`.

There is no build step. Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

The Barlow fonts are under the SIL Open Font License (`fonts/OFL.txt`).
