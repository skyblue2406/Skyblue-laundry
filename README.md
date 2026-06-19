# Sky-Blue Laundry & Dry Cleaning

A full-stack web app for a laundry and dry-cleaning service with pickup scheduling, order tracking, and an admin dashboard.

## Tech Stack
- **Frontend:** React 18 + TypeScript + Tailwind CSS + shadcn/ui
- **Backend:** Express.js + SQLite (Drizzle ORM)
- **Routing:** Wouter (hash-based)
- **State:** TanStack Query v5

## Getting Started

```bash
npm install
npm rebuild better-sqlite3
npm run dev
```

Open [http://localhost:5000](http://localhost:5000)

## Pages
- `/` — Landing page
- `/#/services` — Services catalog
- `/#/book` — Schedule a pickup
- `/#/track` — Track an order by confirmation number
- `/#/admin` — Admin order management dashboard

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Sky-Blue Laundry app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/skyblue-laundry.git
git push -u origin main
```
