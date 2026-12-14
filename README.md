# Skill Sorter

A self-contained drag-and-drop sorting tool for organizing plan skills into rows with titles, target roles, squad powers, and usage notes. Progress is saved in browser `localStorage`, with options to save a standalone HTML snapshot or export/import JSON.

## Project Structure

- `public/index.html` — The standalone Skill Sorter web app.
- `render.yaml` — Render Blueprint configuration for deploying as a Static Site.

## Deploy on Render

1. Go to the [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** -> **Blueprint** (or **Static Site**).
3. Connect the `barren2k-ops/skill-sorter` GitHub repository.
4. Render automatically detects `render.yaml` and deploys `public/` as a free Static Site.

If setting up manually as a **Static Site** without a Blueprint:
- **Build Command:** *(leave blank)*
- **Publish Directory:** `public`
