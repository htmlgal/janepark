# Jane Park: personal site

Plain HTML + CSS (plus a little JavaScript). No build step. Open `index.html` in a browser, or upload the whole folder to any static host (Netlify, GitHub Pages, Cloudflare Pages).

## Pages
- `index.html`: home (coaching offer, credentials, background, FAQ accordion, contact)
- `powerlifting.html`: meet stats, lift bars, progress chart, attempts, meet table, projections
- `art.html`: portrait gallery with medium filter and lightbox
- `marketing.html`: digital marketing and nonprofit infrastructure

## Swapping photos
Every photo lives in `images/`. To swap one, **save your photo over the placeholder with the same file name**. Nothing else needs to change.

| File | Where it shows |
|---|---|
| `images/hero-poster.jpg` | Home hero (still frame shown before or instead of the video) |
| `images/coach-portrait.jpg` | Home, "Why I coach women" |
| `images/running.jpg`, `biking.jpg`, `adrenaline.jpg` | Home, fitness background cards |
| `images/deadlift-poster.jpg` | Powerlifting hero (still frame for the video) |
| `images/art-studio.jpg` | Art, background section |
| `images/marketing.jpg` | Digital marketing, philosophy section |
| `images/art/art-01.jpg` … `art-09.jpg` | Art gallery |

Portrait photos (4:5) work best for the hero, coaching, studio and marketing spots. Landscape (3:2) works best for the background cards. Gallery images can be any shape.

**Adding art:** copy one `<figure>` line in `art.html`, then change the file name, medium and caption.

## Videos (silent)
Put your clips at `videos/hero.mp4` and `videos/deadlift.mp4`. They autoplay muted with no sound controls. To strip the audio track from the file too (which also makes it smaller):

```
ffmpeg -i input.mov -an -vcodec libx264 -crf 26 -preset veryfast videos/hero.mp4
```

## Updating meet results
Edit **`js/lifts-data.js`** only. Add the new meet at the top of `meets` (weights in kg, missed attempts as negative numbers). Totals, bars, chart, hit rate and table all update automatically. You can copy the numbers from the "Download CSV" link on your OpenPowerlifting page.

## To fill in
Search the files for `EDIT` and `YOUR-EMAIL`: your email or booking link, social links, coaching formats and pricing in the FAQ, and the art bio paragraph.
