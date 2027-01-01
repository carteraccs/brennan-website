# Coming soon

Next.js App Router, TypeScript, Tailwind CSS v4 and Paper Shaders.

## Development

```sh
bun install
bun run dev
```

Production check: `bun run build`.

Reusable UI components live in `components/ui`, global styles in `app/globals.css`, and the `@/` alias points to the project root. The included shadcn configuration lets you add components with `bunx shadcn@latest add <component>`. The shader is client-only and has a CSS fallback. No image assets or providers are needed.
