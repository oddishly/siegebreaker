# Siegebreaker website

Official site for **Siegebreaker**, the power-thrash heavy metal band from Baltimore, MD. Live at **siegebreakermusic.com** once DNS is connected.

- **Content** lives in `vault/`, an Obsidian vault. Open `vault/` in Obsidian ("Open folder as vault").
- **Code** is an [Astro](https://astro.build) static site in `src/`.
- **Hosting**: GitHub Pages, deployed automatically by `.github/workflows/deploy.yml` on every push to `main`.

See `vault/How to update the site.md` for the day-to-day editing guide.

## Credits
- **Design & development:** built from scratch for Siegebreaker by [oddishly](https://github.com/oddishly).
- **Band artwork, logo and photos:** © Siegebreaker, used with permission. All rights reserved.
- **Live photography:** _photographer credit TBD_.
- **"Chainsaw Bayonet" cover art:** Coki Greenway.
- **Framework:** [Astro](https://astro.build) (MIT License).
- **Fonts:** [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display), [Barlow and Barlow Condensed](https://fonts.google.com/specimen/Barlow) via Google Fonts (SIL Open Font License).
- **Music player:** official [Bandcamp](https://siegebreaker.bandcamp.com) embed.

Site code © 2026 oddishly. All rights reserved.

## Local preview
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Going live on siegebreakermusic.com
1. GitHub repo → Settings → Pages → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → **Variables** → add `CUSTOM_DOMAIN` = `siegebreakermusic.com`.
3. Settings → Pages → Custom domain: `siegebreakermusic.com` → Save.
4. Squarespace → Domains → siegebreakermusic.com → DNS → DNS Settings:
   - Delete the **Squarespace Defaults** records.
   - Add custom records:

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | oddishly.github.io |
5. Wait for DNS (minutes to 48h), then tick **Enforce HTTPS** in Pages settings and re-run the deploy workflow.
