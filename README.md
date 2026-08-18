# Government Job Notifications — Links Register

A single-page site listing official government job notification portals,
grouped by category, with a search box.

## Editing links (the only thing you should need to do)

Open **`js/data.js`**. Everything on the page comes from the `LINKS` array
in that one file. To change a URL, add a link, or add a whole new category,
just edit that array — the instructions are in the comment at the top of
the file. No other file needs to change.

```js
{ name: "SSC — Official Website", url: "https://ssc.nic.in" },
```

Change the text between the quotes after `name:` and `url:`, save, and
you're done.

## Running it locally

It's plain HTML/CSS/JS — no build step. Just open `index.html` in a
browser, or serve the folder with any static server, e.g.:

```bash
npx serve .
```

## Deploying to Vercel

1. Push this folder to a GitHub repo (or drag-and-drop it into the Vercel
   dashboard's "Add New Project" → "Upload" flow).
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: **Other** (it's static — no build command, no output
   directory needed beyond the root).
4. Deploy. You'll get a URL you can open from anywhere.

Whenever you edit `js/data.js` and push the change (or re-upload), Vercel
will redeploy automatically.
