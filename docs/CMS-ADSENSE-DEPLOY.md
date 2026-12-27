# CMS, AdSense, deployment
## Publishing today (working)
Edit Markdown in src/content/blog or src/content/products, commit and push to GitHub; GitHub Actions builds Astro and deploys to GitHub Pages. A published article becomes a real static page.
## Decap CMS (prepared, not enabled)
public/admin/config.yml defines blog + product collections. Authentication needs a secure GitHub OAuth backend (e.g. DecapBridge or self-hosted proxy). Never expose tokens/secrets in frontend. After configuring base_url and repo, uncomment the Decap script in public/admin/index.html and test login, draft, publish, rebuild.
## AdSense (prepared, hidden)
Placements live in src/data/site.ts (ads flags, all false) and src/components/AdSlot.astro. Current github.io project address is not suitable: no root ads.txt control and GitHub Pages is not for commercial hosting. Get a custom domain, add consent management, privacy updates, then insert approved ad code and enable placements one by one. Approval is never promised.
## Deploy (only with explicit user authorization)
Push this project to the GitHub repo, enable Pages with GitHub Actions source. Base path defaults to /digitalecrochet-site; for a custom domain set SITE_URL=https://yourdomain and BASE_PATH=/ in the workflow env.
