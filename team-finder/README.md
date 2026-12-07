# Team Finder

A small React + Vite website that lets members search their name and see their assigned team.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Deploy to Vercel

1. Upload this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Vercel should detect Vite automatically.
4. Keep the build command as `npm run build` and output directory as `dist`.
5. Click **Deploy**.

No database or environment variables are required.

## Update names or teams

Edit `src/data.js`. Each entry has this format:

```js
{ "id": 1, "name": "Person Name", "team": "builders" }
```

Allowed team values: `builders`, `organizers`, `preservers`, `creators`.

## Notes

- Search is case-insensitive and supports partial names.
- If multiple people share similar names, the visitor selects the correct result.
- The names and teams are bundled into the public website, so anyone with the link can view the directory.
