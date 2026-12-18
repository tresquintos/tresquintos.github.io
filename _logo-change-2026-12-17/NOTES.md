# Tresquintos logo change, 17 December 2026

THIS FOLDER DOCUMENTS THE NEW LOGO. The old pixel computer logo was retired on this date.

UPDATE, same day: the old pixel computer files were then PERMANENTLY DELETED from `old-logo-retired/`
at the owner's request (see "Fourth pass" at the end). Where this note says an old file was moved to
`old-logo-retired/`, the pixel computer files listed in the fourth pass no longer exist there.
This folder starts with an underscore, so Jekyll does not publish it on the site.

## The new logo

A pixel computer drawn from scratch on a 40 x 35 grid. Monitor with a `>_` prompt on a
scanline screen, desktop case with TRESQUINTOS.CL on the front and a dark grey button.

Master files (new names, nothing replaced)

| File | What it is |
|---|---|
| `images/tresquintos-logo-NEW-2026-12.svg` | Vector master, lettering converted to outlines |
| `images/tresquintos-logo-NEW-2026-12.png` | 1600 x 1400, transparent |
| `images/tresquintos-icon-NEW-2026-12.svg` | Monitor only icon for very small sizes |

## Where the logo was replaced

Each path below now holds the NEW logo. The old file that used to sit at that path is in
`old-logo-retired/` under the same relative path. File names were kept so that every page
picks up the new logo without edits.

| Path (now NEW logo) | Size | Old file moved to | Used by |
|---|---|---|---|
| `images/pc.png` | 865 x 810, transparent | `old-logo-retired/images/pc.png` | Hero image in `index.html` and `en/index.html`, header brand image in the 685 generated pages under `tsm/` and `sst/`, `_tools/seo_pages.py`, schema.org logo |
| `pc.png` | 865 x 810, transparent | `old-logo-retired/pc.png` | `_config.yml` teaser and og_image |
| `assets/images/pc.png` | 865 x 810, transparent | `old-logo-retired/assets/images/pc.png` | No reference found, kept in sync |
| `images/pc-sm.png` | 240 x 240, white | `old-logo-retired/images/pc-sm.png` | og:image and twitter:image in `index.html` and `en/index.html` |
| `images/pc-og.png` | 240 x 240, white | `old-logo-retired/images/pc-og.png` | og:image and twitter:image in the generated pages under `tsm/` and `sst/` |
| `images/pc1.png` | 865 x 810, faded | `old-logo-retired/images/pc1.png` | No reference found in the repo, faded variant |
| `images/pc2.png` | 865 x 810, faded | `old-logo-retired/images/pc2.png` | No reference found in the repo, faded variant |
| `favicon.ico` | 16, 32 and 48 px, monitor only icon | `old-logo-retired/favicon.ico` | Browser default favicon request |

HTML comments marking the new logo were added next to the hero image in `index.html` and `en/index.html`.

## Ownership metadata embedded in the files

Added 17 December 2026. Every new PNG carries these text fields and a matching XMP packet.
The two SVG masters carry the same as a comment, `<title>`, `<desc>` and `<metadata>`.

- Title: Tresquintos logo (new, December 2026)
- Author and owner: Tresquintos
- Copyright: Copyright (c) 2026 Tresquintos. All rights reserved.
- Description: Official Tresquintos logo. Original pixel art design created for Tresquintos in December 2026.
- Source: https://tresquintos.cl
- Created: 2026-12-17

- Comment (PNG `Comment` field, XMP `exif:UserComment`, SVG comment and `dc:subject`): "The power of instruction is seldom of much efficacy, except in those happy dispositions where it is almost superfluous"

`favicon.ico` has no metadata, the format does not support it.

## Not changed

- `favicon-16x16.png`, `favicon-32x32.png`, `images/favicon.ico`, `android-chrome-192x192.png`,
  `android-chrome-512x512.png`, `apple-touch-icon2.png`. These show the dark circle with the
  `>_` prompt, not the old computer, so they were left alone.
- `/apple-touch-icon.png` and `/safari-pinned-tab.svg` are referenced by the pages but do not exist in the repo. Not created.
- `_includes/head/custom.html` points at icon files under `images/` that do not exist. Left as is.
- Nothing was committed or pushed. The live site changes only after you commit and push.

## Outside this repo, still showing the old logo

- The brochures (page 3 of the de, it, es and en PDFs)
- Any reports, slides or social profiles that embed the old image

## To undo

The old pixel computer can no longer be restored from this folder (deleted, see fourth pass).
The old circle prompt icons can be restored by moving them back from `old-logo-retired/`.

## Second pass, same day: icons and social preview

The icons listed under "Not changed" above were replaced too, so every icon matches the new logo.
Old copies are in `old-logo-retired/` under the same paths.

| Path | Now |
|---|---|
| `favicon-16x16.png`, `favicon-32x32.png` | Monitor only icon, pixel exact |
| `images/favicon.ico` | Same 16, 32, 48 px monitor icon as `/favicon.ico` |
| `apple-touch-icon.png` (new, was missing), `apple-touch-icon2.png` | 180 x 180, full logo on white |
| `android-chrome-192x192.png`, `android-chrome-512x512.png` | Full logo on white, used by `site.webmanifest` |
| `safari-pinned-tab.svg` (new, was missing) | One colour monitor icon |
| `images/pc-og.png`, `images/pc-sm.png` | Social link preview, now 1200 x 630 with the logo centred on white. The 240 x 240 version from earlier today is kept as `old-logo-retired/images/pc-og-240-dec17.png` |

`og:image:width` and `og:image:height` were changed from 240 to 1200 x 630 in `index.html`, `en/index.html`
and the six hand made pages `tsm/index.html`, `tsm/forecast.html`, `tsm/model.html` and their `tsm/en/` copies.
The generated pages under `tsm/` and `sst/` give no size, so they needed no edit.

The phone app in `../tresquintos-app` got the same logo in its app icons and splash screens.

## Third pass, same day: grey button and embedded quote

The button on the lower right of the case changed from bright green to dark grey (`#3a3a3a`).
Every file that shows the full logo was regenerated with the grey button, same sizes and layout as before:
`images/pc.png`, `pc.png`, `assets/images/pc.png`, `images/pc1.png`, `images/pc2.png`, `images/pc-og.png`,
`images/pc-sm.png`, `apple-touch-icon.png`, `apple-touch-icon2.png`, `android-chrome-192x192.png`,
`android-chrome-512x512.png` and the two masters in `images/`.
The monitor only icons (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `images/favicon.ico`,
`safari-pinned-tab.svg`) have no button and were not touched.
The quote above was embedded in the metadata of the regenerated files in this pass.
The phone app in `../tresquintos-app` was not part of this pass and may still show the green button.

## Fourth pass, same day: old pixel computer deleted

At the owner's request the old pixel computer logo was permanently deleted from `old-logo-retired/`:
`pc.png`, `images/pc.png`, `images/pc1.png`, `images/pc2.png`, `images/pc-og.png`, `images/pc-sm.png`,
`assets/images/pc.png`, `favicon.ico`.

Still in `old-logo-retired/`: the old dark circle prompt icons (`favicon-16x16.png`, `favicon-32x32.png`,
`images/favicon.ico`, `apple-touch-icon2.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`)
and `images/pc-og-240-dec17.png`, which is the NEW logo at an earlier size.

Not removed by this pass: copies of the old logo inside git history (every commit up to and including
17 December 2026), the `.git copy` folder, Dropbox file history, the brochures, the phone app and social profiles.

## Fifth pass, same day: small link preview again

WhatsApp showed the 1200 x 630 card as a big banner, so `images/pc-og.png` and `images/pc-sm.png` are back to
240 x 240 (current grey button logo on white), and the `og:image:width` and `og:image:height` tags in the eight pages
listed in the second pass are back to 240.
