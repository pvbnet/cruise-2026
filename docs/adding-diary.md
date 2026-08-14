# Adding diary entries

Diary notes come from **one Google Form** for the whole trip. Each submit is one entry. The day panel shows notes whose date matches that stage.

There are **two different links**:

| Config value | What it is | Where you get it |
|--------------|------------|------------------|
| `GOOGLE_FORM_URL` | The fill-out page (`.../viewform`) | Forms **Publish** (or Send → Link) |
| `GOOGLE_DIARY_CSV_URL` | Public CSV of answers | Linked **Sheet** → File → Share → **Publish to web** |

Do not use the form’s `/edit` URL. Do not use **Publish to web** on the form itself — that is a Sheets feature.

## Create and publish the form (once)

1. Open [Google Forms](https://forms.google.com/)
2. Create a form (e.g. **Travel Log Entries**)
3. Add these questions (titles can be **Date** and **Log entry**, which this trip’s form uses):
   - **Date** — Date (required or optional; if blank, the blog uses submission time)
   - **Log entry** — Paragraph, required
4. **Settings → Responses → Collect email addresses** (on). Submitters must sign in to Google. The Sheet gets an **Email** column; the blog shows it on each note.
5. **Responses** → green Sheets icon → **Link to Sheets**
6. Click **Publish** in the top right of the form editor (newer Forms keep drafts unpublished until you do this)
7. Copy the **responder** link. It looks like:
   `https://docs.google.com/forms/d/e/.../viewform`
   You can drop query params such as `?usp=publish-editor`

Share that `viewform` link with your spouse. They sign in with their Google account to submit. Treat the link as unlisted.

## Publish the spreadsheet as CSV

This is a **separate** step from publishing the form.

1. Open the linked Sheet
2. **File → Share → Publish to web**
3. Publish the responses tab as **Comma-separated values (.csv)**
4. Copy the URL (`/pub` and `output=csv`)

Keep the Sheet published or the blog cannot load entries.

## Connect the blog

In `web/src/config.ts`:

```ts
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
export const GOOGLE_DIARY_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/YOUR_PUB_ID/pub?gid=GID&single=true&output=csv";
```

Then rebuild and deploy once:

```bash
cd web
npm run build
cd ..
firebase deploy
```

Empty `GOOGLE_FORM_URL` hides the **Add diary entry** button. Empty `GOOGLE_DIARY_CSV_URL` skips fetching notes.

## During the trip

1. Open a day in the itinerary
2. Tap **Add diary entry** (or bookmark the `viewform` link)
3. Set **Date**, type **Log entry**, Submit
4. Refresh the blog to see the note (pre-trip / Splashdown collect dates before Aug 17 and after Sep 2)

Multiple notes on the same day = submit again.

To edit or delete a note, change the row in the Google Sheet. The blog does not edit responses.

## Optional: prefill the date

In Google Forms, **Get pre-filled link**, pick a date, copy the URL. It includes `entry.123456=...`. You can store that as `GOOGLE_FORM_URL`; per-day date prefill is not wired up yet.

## Column names

The published CSV header from Forms is usually:

| Column | Used for |
|--------|----------|
| Timestamp | Time shown on the note |
| Email | Google account of the submitter (if Collect email addresses is on) |
| Date | Which itinerary day |
| Log entry | Note body (also accepts **Entry**) |
