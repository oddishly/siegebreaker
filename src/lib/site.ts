import { getCollection } from 'astro:content';
import { mediaUrl, joinBase } from './media.mjs';

const BASE = import.meta.env.BASE_URL;

/** Base-aware internal URL: url('/shows') -> '/siegebreaker/shows' on GitHub Pages. */
export const url = (p = '/') => joinBase(BASE, p);
export const media = (ref?: string | null) => mediaUrl(ref, BASE);

export async function getSettings() {
  const [entry] = await getCollection('settings');
  const d = entry?.data ?? { tagline: '', location: '', socials: [] };
  return { ...d, socials: (d.socials || []).filter((s) => s.url) };
}

const fmt = (d: Date, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }).format(d);

export const fmtDate = (d: Date) => fmt(d, { month: 'long', day: 'numeric', year: 'numeric' });
export const dateParts = (d: Date) => ({
  dow: fmt(d, { weekday: 'short' }),
  mon: fmt(d, { month: 'short' }),
  day: fmt(d, { day: '2-digit' }),
  year: fmt(d, { year: 'numeric' }),
});

export async function getNews() {
  return (await getCollection('news', (e) => !e.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
}

export async function getShows() {
  const all = await getCollection('shows', (e) => !e.data.draft);
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const upcoming = all
    .filter((s) => s.data.date >= today)
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  const past = all
    .filter((s) => s.data.date < today)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return { upcoming, past };
}

export async function getMusic() {
  return (await getCollection('music')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function bandcampEmbed(d: { bandcamp_track_id?: any; bandcamp_album_id?: any }, size: 'large' | 'small' = 'large') {
  const id = d.bandcamp_album_id ? `album=${d.bandcamp_album_id}` : d.bandcamp_track_id ? `track=${d.bandcamp_track_id}` : null;
  if (!id) return null;
  return `https://bandcamp.com/EmbeddedPlayer/${id}/size=${size}/bgcol=141010/linkcol=d0161f/tracklist=false/artwork=small/transparent=true/`;
}
