# CXA137 Anatomy & Physiology Flashcards

A flashcard revision app for the CXA137 exam at the University of Tasmania, Semester 1 2026.

## Features

- 60+ flashcards across all 9 modules
- Flip animation — question front, answer back
- Mark cards as "Got it" or "Still learning"
- Filter by module or show only weak cards
- Progress bars per module
- Keyboard shortcuts: `Space` = flip, `→` = next, `←` = prev, `G` = got it, `S` = still learning
- Works on mobile and desktop
- Dark mode automatic

## Deploy to GitHub Pages (3 steps)

### Step 1 — Create a new repository
1. Go to [github.com](https://github.com) and click **New repository**
2. Name it anything, e.g. `cxa137-flashcards`
3. Set it to **Public** (required for free GitHub Pages)
4. Click **Create repository**

### Step 2 — Upload the files
1. On the new repo page, click **Add file → Upload files**
2. Drag and drop all four files:
   - `index.html`
   - `style.css`
   - `cards.js`
   - `app.js`
3. Click **Commit changes**

### Step 3 — Enable GitHub Pages
1. Go to **Settings** (top of the repo)
2. Click **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Set branch to `main`, folder to `/ (root)`
5. Click **Save**

After ~60 seconds, your site will be live at:
`https://YOUR-USERNAME.github.io/cxa137-flashcards/`

Share that URL with her — works on any device, no install needed.

## File structure

```
index.html   — page structure
style.css    — all styling (light + dark mode)
cards.js     — all flashcard data
app.js       — game logic
```

To add more cards, edit `cards.js` and follow the existing format:
```js
{m: MODULE_NUMBER, q: "Question text", a: "Answer text"},
```
