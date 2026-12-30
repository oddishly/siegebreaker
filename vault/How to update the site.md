# How to update the site

This vault **is** the website's content. Every note in these folders becomes part of siegebreakermusic.com.

| Folder | What it becomes |
|---|---|
| `news/` | News posts (newest first on the home page and /news) |
| `shows/` | Tour dates. Past dates move to "Past shows" automatically |
| `music/` | Releases on /music, with Bandcamp players |
| `pages/` | Standalone pages (About) |
| `media/photos/` | Live photos for the /media gallery |
| `media/art/` | Cover art and posters (also shown in the gallery) |
| `media/site/` | Logo, emblem, background. Don't rename these |
| `templates/` | Starting points for new notes. Never published |

## Add a show
1. Create a note in `shows/` (use the **New Show** template: command palette, then "Templates: Insert template").
2. Fill in the date (YYYY-MM-DD), venue, city and ticket link.
3. Publish (below).

## Write a news post
1. Create a note in `news/` using the **New News Post** template.
2. Drag photos into the note. They're saved to `media/photos/` and embedded as `![[photo.jpg]]`.
3. Set `draft: true` to keep it hidden while you work on it.

## Publish
From the project folder (H:\SiegeBreaker):

```
git add -A
git commit -m "Add new show"
git push
```

Netlify rebuilds and republishes the site in about 1–2 minutes.

**Past shows:** a show moves to "Past shows" when the site is rebuilt after its date. If nothing has been pushed for a while, trigger a rebuild in Netlify (Deploys → Trigger deploy).

## Preview on your computer first
```
npm run dev
```
Then open http://localhost:4321.

Files starting with `_` are ignored by the site.
