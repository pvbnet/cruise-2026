# Cruise 2026 Travel Blog

A React single-page travel blog with an interactive vertical timeline for the Ancient Mediterranean Treasures trip (Athens, Viking cruise, Istanbul, Amsterdam).

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Firebase CLI](https://firebase.google.com/docs/cli):
```bash
npm install -g firebase-tools
```
or
```base
curl -sL https://firebase.tools | bash
```

## Development

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
cd web
npm run build
```

Output is written to `web/dist/`.

## Deploy to Firebase Hosting

### First-time setup

1. Log in to Firebase:
   ```bash
   firebase login
   ```

2. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/) (or use an existing one). Check by listing your projects with:

   ```bash
   firebase projects:list
   ```

3. Update `.firebaserc` in the repo root with your project ID:
   ```json
   {
     "projects": {
       "default": "your-firebase-project-id"
     }
   }
   ```

4. Hosting is already configured in `firebase.json`. By default, firebase will deploy to the default site named after the Firebase project. Here, the default site is `cruise-2026-8b018.web.app`.

5. You might be able to utilize a site with a friendlier URL (depending on availability of the name in firebase). You can add additional sites in the firebase console on the web, under the "Hosting" tab. 

In this project, we added a site with the ID `jp-cruise` in the console. To deploy to the `jp-cruise` site,  we just added a single line to `firebase.json` in this repository, stating the site ID `jp-cruise`. Now firebase will deploy to `https://jp-cruise.web.app`.

### Deploy

From the repo root:

```bash
cd web && npm run build && cd .. && firebase deploy
```

Or only hosting (publishes to `https://jp-cruise.web.app`):

```bash
firebase deploy --only hosting
```

## Updating content

### Itinerary changes

Edit `web/src/data/tripStages.ts` — each stage has activities, summaries, and links.

### Map marker positions

Edit `web/src/data/mapMarkers.ts` if highlight dots need adjustment on the static map images.

### Photos & Instagram links

See [docs/adding-photos.md](../docs/adding-photos.md). The trip album URL lives in `web/src/config.ts` (`GOOGLE_PHOTOS_ALBUMS`). Instagram and other per-day links still go in `tripStages.ts`.

### Diary entries

See [docs/adding-diary.md](../docs/adding-diary.md). Put the form **Publish** / `viewform` link in `GOOGLE_FORM_URL`, and the Sheet **Publish to web** CSV link in `GOOGLE_DIARY_CSV_URL` (`web/src/config.ts`). Those are two different Google steps.

## Project structure

```
web/
  src/
    components/     Timeline, DayPanel, StageMap, etc.
    data/           tripStages.ts, mapMarkers.ts
    hooks/          useCurrentStage.ts
    config.ts       Trip timezone (CET) and dates
  public/assets/    Map images and cruise reference photo
```

## Timeline behavior

- **Current stage** is determined using **CET** (`Europe/Paris`), compared to each stage's calendar date
- Activity times in the day panel are **local times** as written in the itinerary
- Before Aug 17, 2026 → T-minus 0 is highlighted; after Sep 2, 2026 → Splashdown
