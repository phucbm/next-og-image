# @phucbm/next-og-image - Development Guide

## Project Overview

A lightweight npm package that provides helper functions to generate Open Graph images and page metadata in Next.js applications (v13.4+). The library is Edge-ready and integrates seamlessly with Next.js App Router.

**Purpose:** Simplify the process of creating dynamic OG images for social media sharing while managing metadata (SEO tags, Twitter cards, etc.).

## Tech Stack

- **Runtime:** Node 18+
- **Framework:** Next.js 13.4+ (App Router)
- **React:** 18.2+
- **Image Rendering:** `next/og` (ImageResponse API)
- **Build Tool:** tsup (with TypeScript)
- **Package Manager:** pnpm

## Project Structure

```
src/
├── index.ts                 # Main entry point, exports all public APIs
├── renderOgImage.ts        # Core function to render OG images
├── generatePageMetadata.ts # Metadata generator for Next.js pages
└── DefaultOgImage.tsx      # Default fallback OG image component
```

## Core Concepts

### `renderOgImage(request, render?, options?)`

Handles the rendering of OG images on the Edge (or Node.js runtime).

- **Input:** HTTP request from the API route + optional custom component
- **Output:** ImageResponse (PNG/JPG image)
- **Key constraint:** Must use absolute URLs (build from `new URL(request.url).origin`)

### `generatePageMetadata(input)`

Generates a Next.js `Metadata` object with:
- Page title, description, canonical URL
- Twitter Card tags
- OG image handling with priority:
  1. **Dynamic OG** - If `socialImage` is provided, generates `/api/og-image?...` URL
  2. **Static OG** - If `imageUrl` is provided, uses static image URL
  3. **No OG** - If neither provided, no OG image is added

**Null-override behavior:** Pass `socialImage: { title: null }` to intentionally hide a field (vs `undefined` which uses fallback).

### `DefaultOgImage` Component

A built-in fallback component that renders OG images with:
- Gradient background
- Site name, title, and description
- Basic typography and spacing

## Important Constraints & Gotchas

1. **Default Behavior:** By default, routes inherit `imageUrl` from layout. No `/api/og-image` route is invoked unless `socialImage` is explicitly provided.
2. **JSX in API Routes:** If you inline JSX, the route file must be `.tsx` (not `.ts`)
3. **React Import:** Always import React when using JSX in API routes
4. **Absolute URLs Only:** Image src attributes must be absolute URLs built from `request.url`'s origin
5. **SVG Not Supported:** `next/og` doesn't support SVG images; use PNG/JPEG/WebP
6. **Edge Runtime Recommended:** Export `const runtime = "edge"` for better performance

## Development Workflow

### Build

```bash
pnpm run build
```

Generates distribution files:
- `dist/index.js` (ESM)
- `dist/index.cjs` (CommonJS)
- `dist/index.d.ts` (TypeScript declarations)

Also generates separate exports for:
- `generatePageMetadata`
- `renderOgImage`
- `DefaultOgImage`

### Clean Build

```bash
pnpm run clean
pnpm run build
```

### Publishing

Runs prepublishOnly hook automatically:
```bash
pnpm publish
```

This cleans and rebuilds before publishing to npm.

## API Exports

The package supports multiple import styles:

```ts
// Default export
import { renderOgImage, generatePageMetadata } from "@phucbm/next-og-image";

// Subpath exports (optimized for tree-shaking)
import { generatePageMetadata } from "@phucbm/next-og-image/generatePageMetadata";
import { renderOgImage } from "@phucbm/next-og-image/renderOgImage";
```

## Common Tasks

### Adding a New Feature
1. Add logic to the appropriate source file
2. Ensure TypeScript types are correct
3. Export from `src/index.ts` if it's a public API
4. Update type version mappings in `package.json` if adding new subpath exports
5. Run `pnpm run build` and verify dist files

### Modifying OG Image Rendering
- Edit `src/renderOgImage.ts` for core render logic
- Edit `src/DefaultOgImage.tsx` for the default component
- Remember: `next/og` doesn't support all CSS features; test image rendering

### Updating Metadata Generation
- Edit `src/generatePageMetadata.ts`
- Be careful with null vs undefined for optional fields
- Consider impact on social sharing (Twitter, LinkedIn, etc.)

## Dependencies & Peer Dependencies

**Dev Dependencies:**
- TypeScript 5.6.3
- @types/react, @types/node
- tsup (bundler)
- rimraf (clean utility)

**Peer Dependencies:**
- next, react, react-dom (must be installed by consumer)

The package intentionally has no runtime dependencies to keep bundle size minimal.

## Testing the Package Locally

1. Build the package: `pnpm run build`
2. Link in a test Next.js app: `pnpm link /path/to/next-og-image`
3. Create test routes following README examples
4. Use [Social Share Preview](https://chromewebstore.google.com/detail/social-share-preview/ggnikicjfklimmffbkhknndafpdlabib?pli=1) Chrome extension to validate OG images

## Release Process

The project uses automated versioning. Update the version in `package.json` as needed, then:

```bash
git tag vX.Y.Z
git push origin main --tags
```

This triggers the GitHub Actions workflow to publish to npm.

## Notes for AI Assistants

- When suggesting changes to OG image rendering, remember `next/og` limitations (no SVG, limited CSS)
- Always consider that this is an Edge-compatible library—avoid Node.js-only APIs
- The package has minimal dependencies intentionally; avoid adding large dependencies
- Pay attention to TypeScript type exports; they affect tree-shaking and bundle size
- The `request.url` origin is critical for OG image generation—URLs must be absolute
