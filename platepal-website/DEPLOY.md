# Deploying plate-pal.de

The website lives in `MrLappes/MrLappesPage` and deploys automatically from
`main`. Do not edit `/var/www/platepal` directly on the VPS and do not use
`sudo` to publish the site.

## How it works

- A systemd timer on the VPS (`platepal-website-deploy.timer`) checks
  `origin/main` every 2 minutes.
- When `main` changes, it resets the VPS checkout
  (`/home/lappy/all_projects/platepal-dev`) to `origin/main`, builds
  `platepal-website` (Node 24, `npm ci` when `package-lock.json` changes) and
  rsyncs the result into `/var/www/platepal`.
- Push or merge to `main`; the live site follows within about 2 minutes.

## Manual deploy / logs on the VPS

Manual immediate deploy (as user `lappy`, no `sudo`):

```bash
/usr/local/bin/platepal-website-deploy
```

Recent deploy output:

```bash
journalctl -u platepal-website-deploy -n 50 --no-pager
```

## Notes

- The Cexsons font (`public/fonts/Cexsons.woff2`) is gitignored for licensing
  and is kept only on the VPS. A fresh checkout elsewhere needs that file
  copied into `public/fonts/` before building.
- Vite's build config writes to `/var/www/platepal` by default; the deploy
  script overrides the output directory to `dist-release/` first and syncs it.
- The showcase is deployed in preview (admin only). The switch to public is
  documented in `README.md`, "Showcase preview and going public".
