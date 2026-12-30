# TCG Calendar Studio

A private-in-your-browser monthly event calendar editor for a card shop. No account or backend required.

- Edit recurring weekly events and add special dates, closures or replacements.
- Choose a seasonal theme, customize colors and fonts, and upload your own logo and stickers.
- Drag stickers on the canvas, resize them in Design, and export a 1536 × 864 PNG.
- Changes are saved in your browser's local storage. They do not sync between devices. Large images may exceed browser storage limits.
- The weekly defaults are editable examples. Check current times before posting.

Run locally: `python3 -m http.server 8000`, then open http://localhost:8000.

The artwork supplied by users stays in the browser. Only use images you have permission to publish.

## Deployment

The GitHub Actions workflow publishes the static editor to [GitHub Pages](https://ahang.github.io/tcg-calendar-studio/). If a run stays queued, check [workflow runs](https://github.com/ahang/tcg-calendar-studio/actions) and [GitHub Status](https://www.githubstatus.com/) before retrying.
