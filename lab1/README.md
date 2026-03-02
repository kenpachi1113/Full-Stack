# Lab 1 — Next.js Project

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

- `/` — Home page
- `/articles` — All articles (fetched from JSONPlaceholder)
- `/articles/favorite` — Favorite articles with independent loading
- `/articles/create` — Create article form
- `/articles/[id]` — Single article with comments (statically generated for IDs 1-10)
- `/profile/settings` — Profile settings
- `/profile/security` — Password & security

## Build

```bash
# Dynamic build
npm run build
npm run start

# Static build
npm run build
npx http-server out
```
