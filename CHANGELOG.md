# Changelog

## [2.0.0]

### Changed

- **BREAKING:** OG image priority changed. Now only generates dynamic OG images when `socialImage` is explicitly provided.
  - Priority: `socialImage` (dynamic) > `imageUrl` (static) > nothing
  - If neither `socialImage` nor `imageUrl` provided, no OG image is added

### Added

- `CLAUDE.md` - Development guide
- `CHANGELOG.md`

---

## [1.0.0]

### Added

- `renderOgImage()` - Render OG images via API route
- `generatePageMetadata()` - Generate Next.js metadata with OG tags
- `DefaultOgImage` - Default OG image component
- Support for custom OG components and static/dynamic images
- TypeScript support
- Edge Runtime ready
