# Adding Photos & Social Links

The day detail panel can show a **Photos** button (one shared Google Photos album for the whole trip) and optional Instagram or other links per day.

## Google Photos (one shared album)

Both of you add selected photos to **one** public album from your own phones. Visitors open that album from a Photos button on every day.

### Step 1: Create the album

1. Open [Google Photos](https://photos.google.com/) on one phone or computer
2. Create an album (e.g. **Cruise 2026**)
3. In the album, **Invite** the other person’s Google account and allow them to **add photos**

You do not need to switch to a shared Gmail on both phones. Each person stays in their own Photos app, opens the shared album, and adds shots from their library.

### Step 2: Get the public share link

1. Open the album
2. Tap **Share**
3. Enable **Link sharing** / **Create link**
4. Set access to **Anyone with the link** (required for blog visitors)
5. Copy the URL (`https://photos.app.goo.gl/...` or `https://photos.google.com/share/...`)

### Step 3: Add the URL to the app (once)

Open `web/src/config.ts` and set `href` on the album entry:

```ts
export const GOOGLE_PHOTOS_ALBUMS: { label: string; href: string }[] = [
  { label: "Photos", href: "https://photos.app.goo.gl/YOUR_ALBUM_ID" },
];
```

Empty `href` values are hidden, so the button does not appear until the link is pasted.

The list can hold more than one album. One album shows a single **Photos** button; two or more show a labeled button for each.

### Step 4: Deploy once

```bash
cd web
npm run build
cd ..
firebase deploy
```

After this, adding photos to the album during the trip does **not** require another deploy.

### During the trip

Each person, on their own phone and Google account:

1. Open the shared album in Google Photos
2. Add the photos you want visitors to see

---

## Instagram (optional, per day)

Best for individual public posts. These still go on a specific stage in `web/src/data/tripStages.ts`.

### Step 1: Get the post URL

1. Open the Instagram post (or app → Share → Copy link)
2. Copy the URL, e.g. `https://www.instagram.com/p/ABC123xyz/`

### Step 2: Add to the matching stage

```ts
detailLinks: [
  {
    label: "Instagram",
    href: "https://www.instagram.com/p/ABC123xyz/",
    type: "instagram",
  },
],
```

### Step 3: Deploy

Rebuild and `firebase deploy` (needed only when `detailLinks` change).

---

## Finding the right stage (Instagram / extra links)

| Date | Stage `id` | `dayNumber` |
|------|------------|-------------|
| T-minus 0 | `pre-trip` | — |
| Aug 17 | `day-0` | 0 |
| Aug 18 | `day-1` | 1 |
| Aug 19 | `day-2` | 2 |
| Aug 20 | `day-3` | 3 |
| Aug 21 | `day-4` | 4 |
| Aug 22 | `day-5` | 5 |
| Aug 23 | `day-6` | 6 |
| Aug 24 | `day-7` | 7 |
| Aug 25 | `day-8` | 8 |
| Aug 26 | `day-9` | 9 |
| Aug 27 | `day-10` | 10 |
| Aug 28 | `day-11` | 11 |
| Aug 29 | `day-12` | 12 |
| Aug 30 | `day-13` | 13 |
| Aug 31 | `day-14` | 14 |
| Sep 1 | `day-15` | 15 |
| Sep 2 | `day-16` | 16 |
| Splashdown | `post-trip` | — |

---

## Notes

- Album and Instagram links open in a new browser tab
- No login is required on the blog — only on Google Photos / Instagram when viewing
- To hide the Photos button, set `href` to `""` and redeploy
- Diary entries (`type: "diary"`) can still be added on a stage via `detailLinks`
