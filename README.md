# Siegebreaker website

Official site for **Siegebreaker**, the power-thrash heavy metal band from Baltimore, MD. Live at **https://siegebreakermusic.com** (also https://siegebreaker.netlify.app).

- **Content** lives in `vault/`, an Obsidian vault. Open `vault/` in Obsidian ("Open folder as vault").
- **Code** is an [Astro](https://astro.build) static site in `src/`.
- **Hosting**: [Netlify](https://netlify.com), connected to this GitHub repo. Every push to `main` rebuilds and publishes the site in ~1 minute (settings in `netlify.toml`).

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

## Hosting and domain (current setup)
- Netlify project **siegebreaker**: https://siegebreaker.netlify.app
- Netlify → Project configuration → Access and security → Visitor access must stay **public**. New projects can default to login-only, which shows visitors a Netlify login page (HTTP 401).
- Squarespace → Domains → siegebreakermusic.com → DNS → DNS Settings → Custom records:

  | Type | Host | Value |
  |---|---|---|
  | A | @ | 75.2.60.5 |
  | CNAME | www | siegebreaker.netlify.app |

- Netlify issues the HTTPS certificate automatically.
