# Whisky Smoker · Premium Edition: site

Astro (static), vanilla CSS, minimal JS. Hosted on Cloudflare Pages.

## Run
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
```
Cloudflare Pages: build command `npm run build`, output directory `dist`.

## Where things live
- **All copy:** `src/content/site.ts`. Lines starting with `TODO:` show up on the page as dashed yellow tags until they are filled in.
- **Smoke cursor effect:** `config.smokeEffect` in the same file (`false` turns it off completely).
- **Photos:** `src/assets/photos/*.jpg`. These are placeholders taken from the raw shoot. Drop graded exports in **with the same file names** and they are picked up automatically (AVIF/WebP + srcset are generated at build).
- **Hero video:** `public/video/hero-*.{mp4,webm}` (from `_site_assets/hero-v2`, not re-encoded) + posters in `src/assets/hero/`.
- **Logo:** `public/brand/` (unchanged copies of `_site_assets/brand`).

## Process film
1. Put the master at `assets-src/film.mp4`
2. `scripts/encode-film.sh` (optional arg: poster time, default `00:00:05`) → `public/video/film.mp4` (1080p H.264 + AAC 128k, ≤ 24 MB)
3. Set `film.src = '/video/film.mp4'` in `src/content/site.ts`

## Order form
Web3Forms. Put the access key (registered to Bora's e-mail) in `order.form.accessKey`. Without a key the form only simulates sending, so the flow can still be reviewed.
