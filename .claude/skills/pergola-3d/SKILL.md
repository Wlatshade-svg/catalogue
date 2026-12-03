---
name: pergola-3d
description: Build a Wlat Shade (ووڵات شەید) interactive 3D design page of an electric fabric pergola (کەپری کارەبایی / پەرگۆلای قوماش) for a client's yard, terrace or shop front from their photos and measurements, in the approved house style (rail end caps, posts on walls with drain outlets, fixed strip over wall piers, LEDs, open/close, colours, photo/video), then publish it as an installable app under wlatshade.pages.dev/<folder>/. Use when the user sends photos of a house/yard with measurements or a sketch and asks for a pergola/کەپر/پەرگۆلا in 3D, «دیزاینی 3D», «بیکە بە 3D», or names this skill.
---

# Pergola 3D — دیزاینی سێ ڕەهەندی پەرگۆلا

Makes a one-page three.js (r128) viewer of an electric fabric pergola fitted to
the client's real site, in the exact style the user approved on
`hawsha/` (https://wlatshade.pages.dev/hawsha/). `template/index.html` IS that
page: copy it and change only the site and the measurements.

Reply in Kurdish Sorani, short and plain; the user follows on a phone and pays
per message, so ask all questions in ONE message and don't narrate.

## 1. Get the measurements (ask once, all together)

From the photos and the user's sketch, find out (ask only what is missing):

| Need | Variable | Note |
|---|---|---|
| Full width, wall to wall | `W` | e.g. 4.25 |
| Width without a pier/step that sticks out | `WR` | pier width = `W - WR` |
| How far the pier sticks out from the door wall | `P` | 0 if none |
| Depth, and measured from WHERE (door wall, not pier) | `D` | e.g. 3.30 from the door wall |
| Fixing height at the wall | `HB` | e.g. 2.70 ("a bit above the camera") |
| Slope | `SLOPE` | default 0.30–0.35 if the user leaves it to you (`HF = HB - SLOPE`) |
| What stands at the front and sides: low wall (height), fence, gate, tall wall | — | posts go ON low walls |
| Which part is fixed and which is electric | — | see 3 |

Watch for: the user's green sketch lines (roof outline and posts), blue marks
(fixing height), yellow marks (alignment). Read the video frames with ffmpeg
if they send one (`ffmpeg -i x.mov -vf fps=1,scale=300:-1 f%02d.jpg`).

## 2. Build: copy the template, change three blocks

```bash
F=<folder>            # short lowercase ASCII, e.g. hawsha, villa-ahmad
mkdir -p <scratch>/$F && cp .claude/skills/pergola-3d/template/* <scratch>/$F/
cp hawsha/NRT-*.ttf hawsha/logo.png <scratch>/$F/ && mkdir -p <scratch>/$F/icons && cp hawsha/icons/*.png <scratch>/$F/icons/
```
(Outside the catalogue repo, the zip's `assets/` holds the fonts, `logo.png` and icons.)

In `index.html` change only:
1. **Header text** (`<h1>` and the `<p>` line of measurements) and `<title>`.
2. **`/* measurements */` block**: `W, WR, P, D, HB, SLOPE`, and `WALLH`/`ZWALL`
   (low front wall height and centre line) if there is a low wall.
3. **`/* the house */` block**: rebuild the site from the photos with `blk(...)`
   boxes: door wall colour/texture, sliding door and windows (`glazed`), the pier,
   side walls (tall or low), front low wall, fence/gate (`fence`), plants on the
   GROUND, neighbours kept small and out of the main view.
Then the dims (`dim(...)` lines) and, if needed, the `VIEWS` camera points.
Rename in `manifest.webmanifest` (id `/<folder>/`, name, short_name) and in
`sw.js` the cache name `wlat-<folder>-v1`; `apple-mobile-web-app-title` in the head.

## 3. Design rules the user approved (keep these exactly)

- **Electric fabric roof**: rails 10 × 17 cm, 3 rails for ~4 m (one rail per
  ≤ ~2.2 m section), slats every ~50 cm with fabric drooping between them,
  open/close slider gathers the slats at the back. LED spots under every
  other slat (2 per section). Fabric colours: cream, white, grey, anthracite.
- **Back beam** across the full width, fixed at `HB` on the face of the pier
  (or the wall if no pier). Its **top is level with the top of the rails**
  (`UP = 0.141` above the roof line) — not below them.
- **Fixed strip**: when a pier sticks out, the gap between the door wall and
  the back beam (`P` deep, `WR` wide) is a fixed aluminium strip, raised with
  the beam (same `UP`), with a wall ledger. The electric part starts at the beam.
- **Rail front ends**: each rail ends ~7 cm past the front beam in a cap with a
  flat top, vertical face and the lower corner curving back into the beam
  (the `capShape` profile, extruded across the rail). Never plain box ends.
- **Front beam / gutter** 20 × 16 cm at `HF`, slope `HB - HF` (30–35 cm).
- **Posts** 13 × 13 cm at the front corners, standing **on top of the low
  wall** when there is one (beam moves to the wall centre line `ZWALL`), each
  with a base shoe, fixing plate with ears, and a **round drain outlet** at the
  bottom facing outward (like the client's post-base photo).
- **No person figure.** Table + chairs only (toggle «مێز و کورسی»).
- Plants (cypress) on the ground, not on walls.
- Aluminium colours: anthracite RAL 7016 (default), black, bronze like the
  windows (#6b6358), white.
- **Look**: always the dark bordeaux interface with the white Wlat Shade logo
  (`logo.png`) in the header, gradient sky dome, never the old light theme.
- **Time and weather** buttons (کات و کەشوهەوا): ڕۆژ, هاوین, ئێوارە, شەو (stars),
  باران (falling rain, wet glossy ground), بەفر (falling snow, snow on the ground
  and wall tops); rain and snow stop on the roof while it is closed.
- Controls stay as in the template: open/close, fabric + aluminium colours,
  LEDs, dimensions, furniture, 📷 photo, ● video record; views
  گۆشە / پێشەوە / سەرەوە / ناوەوە.
- Dimensions in red-orange labels: full width, width without pier, depth,
  pier depth, back height, front height.

## 4. Test before publishing

```bash
mkdir -p <scratch>/three && (cd <scratch>/three && npm pack three@0.128.0 -q && tar -xzf three-0.128.0.tgz)
SRV=<scratch>/srv; mkdir -p $SRV/$F; cp -r <scratch>/$F/* $SRV/$F/
(cd $SRV && nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
NODE_PATH=$(npm root -g) node .claude/skills/pergola-3d/scripts/check-3d.js \
  http://localhost:8765/$F/ <scratch>/shots <scratch>/three/package
```
Look at the screenshots yourself (corner, front, top, inside, phone). For a
detail the user asked about, add a close-up camera with
`window.__scene.cam([x,y,z],[tx,ty,tz])` and screenshot it. No errors, model
visible, nothing floating or z-fighting. Stop the server after.

## 5. Publish (same as the make-it-web skill)

Repo `Wlatshade-svg/catalogue`, branch `main`; Cloudflare Pages serves
`<folder>/` at `https://wlatshade.pages.dev/<folder>/` 2–3 min after the push.
Copy the folder in, `git add <folder>` only, commit with the session's
attribution lines (never a model name), push `main`. Never touch the root
`index.html` or other folders. Each later fix: edit, re-test, commit, push.

## 6. Tell the user (Kurdish, short)

The bold link; that you tested on phone and desktop size with no errors and
they should open it once on the phone (pages.dev can't be opened from here);
the measurements as built; what was assumed (slope, rail count) so they can
correct it; that **Add to Home Screen** makes it an app. Send 1–2 screenshots
(corner + any detail they asked about).

## Reference

`template/index.html` = the approved `hawsha` page (4.25 × 3.30 m, pier 0.20,
2.70 → 2.37 m, posts on the low wall). Read its comments; every rule above is
already in its code.
