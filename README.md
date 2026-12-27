# Angular Practice Dashboard

A small Angular 20 dashboard for a practice task. It already runs. Your personal task is in **TASK.md**.

## Run it

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm start
```

- The app opens on http://localhost:4200
- A mock API runs on http://localhost:4000 (json-server). It answers slowly on purpose (500 ms).

## Mock API

| Route | What it returns |
|---|---|
| `GET /overview` | Company name and balance |
| `GET /stats` | Small list of numbers |
| `GET /news` | News items |
| `GET /alerts` | **Always fails (404) on purpose** |

## Project layout

```
src/app/
  core/api.service.ts      all HTTP calls
  core/models.ts           types
  pages/overview/          Overview page
  pages/news/              News page
```

## How to submit

1. On GitHub, click **Use this template** to make your own copy, then clone it.
2. Commit as you work (small commits with clear messages).
3. Fill in **NOTES.md** if your task asks for it.
4. Send us your repository link.
