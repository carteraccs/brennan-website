# Photo gallery

Next.js static photo gallery for Cloudflare Pages.

## CDN

The site loads `https://cdn.brennangoons.uk/photos.json` in the browser. Publish a JSON manifest on the CDN containing photos you own or have permission to publish, in the desired display order:

```json
{
  "photos": [
    { "src": "/photos/example.jpg", "alt": "Description of the photo", "width": 1600, "height": 1200 }
  ]
}
```

The example path is illustrative only. Width and height are optional; use the actual dimensions to reduce layout shifts. An array of image path strings is also accepted. The CDN must allow cross-origin GET requests for the manifest (for example, `Access-Control-Allow-Origin: *` for a public manifest). Only image URLs on the configured CDN origin are accepted. Updating the manifest does not require rebuilding the website.

## Cloudflare Pages

- Production branch: main
- Framework: Next.js (Static HTML Export)
- Build command: `bun run build`
- Output directory: `out`
- Environment variable: `NODE_VERSION=22`

Local development: `bun install && bun run dev`. Production build: `bun run build`.
