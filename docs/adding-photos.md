# Adding Photos & Social Links

This guide explains how to add **Google Photos** album links and **Instagram** post links to each day of the travel blog. Links appear as buttons in the day detail panel when a stage has entries in its `detailLinks` array.

## Overview

1. Create or find the photo album or Instagram post
2. Copy the share URL
3. Add it to the matching stage in `web/src/data/tripStages.ts`
4. Rebuild and deploy to Firebase Hosting

Stages with no `detailLinks` entries show no Photos & Social section.

---

## Google Photos (recommended for day albums)

Best for uploading many photos from your phone during the trip.

### Step 1: Create a shared album

1. Open [Google Photos](https://photos.google.com/) on your phone or computer
2. Create a new album (e.g. **Aug 18 — Athens**)
3. Add photos to the album

### Step 2: Get the share link

1. Open the album
2. Tap **Share** (or the share icon)
3. Enable **Link sharing** / **Create link**
4. Set access to **Anyone with the link** (required for public blog visitors)
5. Copy the URL (looks like `https://photos.app.goo.gl/...` or `https://photos.google.com/share/...`)

### Step 3: Add to the travel blog

Open `web/src/data/tripStages.ts` and find the stage (search by date or `id`, e.g. `day-1` for August 18).

Add a `detailLinks` entry:

```ts
detailLinks: [
  {
    label: "Photos",
    href: "https://photos.app.goo.gl/YOUR_ALBUM_ID",
    type: "photos",
  },
],
```

You can add multiple links per stage (e.g. both Google Photos and Instagram).

### Step 4: Deploy

```bash
cd web
npm run build
cd ..
firebase deploy
```

---

## Instagram (recommended for highlights)

Best for individual posts or a trip hashtag feed. Posts must be **public** for visitors to view them.

### Step 1: Get the post URL

1. Open the Instagram post in a browser (or app → Share → Copy link)
2. Copy the URL, e.g. `https://www.instagram.com/p/ABC123xyz/`

For a profile link: `https://www.instagram.com/yourusername/`

### Step 2: Add to the travel blog

In `web/src/data/tripStages.ts`, add to the matching stage:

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

Same as Google Photos — rebuild and `firebase deploy`.

---

## Finding the right stage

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

## Example: both Google Photos and Instagram on one day

```ts
{
  id: "day-2",
  // ... other fields ...
  detailLinks: [
    {
      label: "Photos",
      href: "https://photos.app.goo.gl/example-athens",
      type: "photos",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/p/example/",
      type: "instagram",
    },
  ],
},
```

---

## Notes

- Links open in a new browser tab
- No login is required on the blog itself — only on Google Photos / Instagram when viewing
- To remove a link, delete the entry from `detailLinks` and redeploy
- Diary entries (`type: "diary"`) can be added the same way if you link to a blog post or note elsewhere
