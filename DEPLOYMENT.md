# Portfolio Deployment Guide (Docker)

This project is a Next.js portfolio app with a protected update portal at:

- `/update-status`

The `/update-status` route is not linked in the header and is protected with HTTP Basic Authentication via `middleware.ts`.

The portfolio API endpoint (`/api/portfolio`) is also protected by the same middleware, so direct API reads/writes require authentication.

## 1) Prerequisites

Install on your server:

- Docker Engine 24+
- Docker Compose v2+

Check versions:

```bash
docker --version
docker compose version
```

## 2) Clone and enter the project

```bash
git clone <your-repo-url> portfolio
cd portfolio
```

## 3) Configure environment variables

Create a `.env` file in the project root:

```env
UPDATE_STATUS_USERNAME=your_admin_username
UPDATE_STATUS_PASSWORD=your_strong_password
```

These credentials are required to access `/update-status`.

## 4) Build and run with Docker Compose

This setup mounts a named Docker volume to `/app/data` so portfolio JSON data survives container restart/rebuild.

```bash
docker compose up -d --build
```

Check logs:

```bash
docker compose logs -f
```

Stop service:

```bash
docker compose down
```

List volumes:

```bash
docker volume ls
```

## 5) Access the app

- Public site: `http://YOUR_SERVER_IP:3000/`
- Protected route: `http://YOUR_SERVER_IP:3000/update-status`

When opening `/update-status`, the browser prompts for username/password.

## 6) Update deployment after code changes

```bash
git pull
docker compose up -d --build
```

## 7) Security notes (important)

- Route renaming (`/admin` -> `/update-status`) and removing header links reduce visibility, but this is **not** full security by itself.
- Real protection is the authentication check in `middleware.ts`.
- Use a strong password and rotate it periodically.
- Prefer putting this app behind HTTPS (Nginx, Caddy, Traefik, or cloud load balancer) so credentials are encrypted in transit.

## 8) Optional: run Docker image directly (without compose)

Build image:

```bash
docker build -t portfolio-app .
```

Run container:

```bash
docker run -d \
  --name portfolio-app \
  -p 3000:3000 \
  -e UPDATE_STATUS_USERNAME=your_admin_username \
  -e UPDATE_STATUS_PASSWORD=your_strong_password \
  --restart unless-stopped \
  portfolio-app
```

## 9) Health check + backup/restore

Quick health checks:

```bash
docker ps
docker compose logs --tail=100
curl -I http://127.0.0.1:3000
```

Backup volume data:

```bash
docker run --rm -v portfolio_data:/source -v ${PWD}:/backup alpine tar czf /backup/portfolio_data_backup.tar.gz -C /source .
```

Restore volume data:

```bash
docker run --rm -v portfolio_data:/target -v ${PWD}:/backup alpine sh -c "rm -rf /target/* && tar xzf /backup/portfolio_data_backup.tar.gz -C /target"
```

## 10) Troubleshooting

- `500 Update status credentials are not configured.`
  - Ensure `.env` exists and contains both `UPDATE_STATUS_USERNAME` and `UPDATE_STATUS_PASSWORD`.
  - Restart with `docker compose up -d --build`.
- Build fails on dependencies
  - Ensure `pnpm-lock.yaml` is committed and not corrupted.
- Port `3000` already in use
  - Change compose port mapping, for example: `"8080:3000"`.
