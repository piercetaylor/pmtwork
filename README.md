# pmtwork.com

Personal site for Pierce Taylor. Plain static HTML/CSS/JS with no build step, deployed on Cloudflare Pages.

## Local preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Adding photos

Keep photos free of location metadata before committing (for example `exiftool -all= photo.jpg`).

- **Headshot:** save as `assets/img/headshot.jpg` (square, at least 600×600). The placeholder disappears once the file exists.
- **Plant gallery:** put files in `assets/img/plants/`, then in `index.html` under `PLANT GALLERY SLOT` replace a placeholder with
  `<figure><img src="/assets/img/plants/FILE.jpg" alt="DESCRIPTION" loading="lazy"><figcaption>CAPTION</figcaption></figure>`
- **Research gallery:** same pattern with `assets/img/research/` under `RESEARCH GALLERY SLOT`.

## Deploying on Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, and pick this repository.
2. Build settings: framework preset **None**, build command empty, build output directory `/`.
3. After the first deploy, open the project → **Custom domains** → add `pmtwork.com` (and `www.pmtwork.com` if wanted). If the domain's DNS is on Cloudflare, the records are created automatically.
4. Every push to `main` redeploys; pull requests get preview URLs.
