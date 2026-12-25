# pulletsforever.com

A personal blog about backyard chickens, technology, and other interests.

## Development

```bash
npm start            # Dev server with live reload
npm run build        # Production build
```

## Blog Post Frontmatter

Blog posts support the following frontmatter fields (see [frontmatter.json](frontmatter.json)):

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Post title |
| `date` | Yes | Publication date (`YYYY-MM-DD` or ISO 8601) |
| `description` | No | Short description for meta tags |
| `tags` | No | Array of categorization tags |
| `modified` | No | Last modification date (`YYYY-MM-DD`) |

---

## Webmentions

This site supports [webmentions](https://indieweb.org/Webmention) via [webmention.io](https://webmention.io/).

### Receiving Webmentions

1. Set the `WEBMENTION_IO_TOKEN` environment variable (get from webmention.io dashboard)
2. Webmentions are fetched at build time and cached in `.cache/webmentions.json`
3. Client-side JavaScript refreshes webmentions for visitors

### Sending Webmentions

Webmentions are sent automatically as part of `npm run deploy`. To send manually:

```bash
# Preview what would be sent
npm run webmentions:send:dry

# Send webmentions
npm run webmentions:send
```

Sent webmentions are tracked in `.cache/webmentions-sent.json` to avoid duplicates.

---

## Site Deployment

The main site is deployed as a [Cloudflare Worker](https://developers.cloudflare.com/workers/) with statically built assets from Eleventy.

```bash
npm run deploy
```

This will:
1. Build the site with Eleventy (`npm run build`)
2. Sign `security.txt` with GPG (if configured)
3. Deploy a Worker (`workers/site/`) with `_site/` as static assets
4. Ping WebSub hub for feed subscribers
5. Send webmentions for new outgoing links

### Deploy via Git Integration (Recommended)

For automatic deployments on every push:

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages**
2. Click **Create application** → **Workers** → **Import a repository**
3. Select your GitHub repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
   - **Root directory**: `/` (or leave empty)
5. Add environment variables (see below)
6. Click **Save and Deploy**

### Environment Variables

Configure in **Workers & Pages** → your project → **Settings** → **Variables and Secrets**.

| Variable | Required | Description |
|----------|----------|-------------|
| `WEBMENTION_IO_TOKEN` | No | Token for fetching webmentions at build time |
| `GPG_PRIVATE_KEY` | No | ASCII-armored PGP private key for signing `security.txt` |

---

## License

- **Code**: [ISC License](https://opensource.org/license/isc-license-txt)
- **Content**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
