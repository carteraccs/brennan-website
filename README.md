# Coming soon

Next.js App Router, TypeScript, Tailwind CSS v4 and Paper Shaders.

## Development

```sh
bun install
bun run dev
```

Production check: `bun run build`.

Reusable UI components live in `components/ui`, global styles in `app/globals.css`, and the `@/` alias points to the project root. The included shadcn configuration lets you add components with `bunx shadcn@latest add <component>`. The shader is client-only and has a CSS fallback. No image assets or providers are needed.

## Cloudflare Pages

Connect the repository and select the Next.js (Static HTML Export) preset.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: repository root
- Environment variable: `NODE_VERSION=22`

The build produces static HTML, CSS and JavaScript; no Workers adapter or server runtime is needed. For local production preview, serve the `out` directory using a static HTTP server rather than `next start`.
