# Portfolio Website

Modern portfolio built with Next.js + React, featuring a protected update portal and JSON-based persistence.


## Live Demo

🔗 Visit Portfolio: https://portfolio.faruqer.tech


## Features

- Public sections: Hero, Projects, Skills, About, Contact
- Protected update portal at `/update-status`
- Server-side JSON data storage for projects/skills
- Docker-ready deployment with persistent data volume

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS + custom CSS
- PNPM
- Docker

## Project Structure

- `app/` — App Router pages, API routes, middleware
- `app/api/portfolio/route.ts` — JSON read/write API
- `components/` — reusable UI/page components
- `sections/` — homepage sections
- `hooks/use-portfolio-data.ts` — client data hook (calls API)
- `lib/` — shared types/defaults
- `data/portfolio-data.json` — persisted portfolio data
- `styles/` — styling files

## Local Development

```bash
pnpm install
pnpm dev
```

App runs at: `http://localhost:3000`

## Protected Update Portal

- Route: `/update-status`
- Auth: HTTP Basic Authentication via middleware
- Required environment variables:

```env
UPDATE_STATUS_USERNAME=your_username
UPDATE_STATUS_PASSWORD=your_strong_password
```

## Data Storage

- The app stores editable portfolio data in `data/portfolio-data.json`.
- Read/write happens through `GET/POST /api/portfolio`.
- In Docker, `/app/data` is mounted to a named volume so data survives restarts/rebuilds.

## Docker Quick Start

```bash
docker compose up -d --build
```

## Full Deployment Guide

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete server setup, security notes, backup/restore, and troubleshooting.