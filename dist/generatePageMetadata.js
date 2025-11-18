// src/generatePageMetadata.ts
import "server-only";

// src/renderOgImage.ts
import "server-only";
import { ImageResponse } from "next/og";
var OG_IMAGE_API_ROUTE = "og-image";
function buildOgImageQuery(input) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(input)) {
    if (v != null && v !== "") p.set(k, String(v));
  }
  return p.toString();
}
function buildOgImageUrlFromPageInput(page) {
  const socialImage = page.socialImage;
  const input = {
    siteName: socialImage?.siteName || page.siteName,
    title: socialImage?.title || page.title,
    description: socialImage?.description === null ? null : socialImage?.description ?? page.description
  };
  const apiRoute = socialImage?.apiRoute || OG_IMAGE_API_ROUTE;
  return `/api/${apiRoute}?${buildOgImageQuery(input)}`;
}

// src/generatePageMetadata.ts
function generatePageMetadata(data) {
  return async function generateMetadata(ctx) {
    const raw = typeof data === "function" ? await data(ctx) : data;
    if (raw.socialImage) {
      raw.imageUrl = buildOgImageUrlFromPageInput(raw);
    }
    return completedMetadata(raw);
  };
}
function completedMetadata(input) {
  const canonical = input.canonicalPath ? toAbsoluteUrl(input.baseUrl, input.canonicalPath) : void 0;
  return {
    title: input.title,
    description: input.description,
    alternates: canonical ? { canonical } : void 0,
    openGraph: {
      title: input.title,
      description: input.ogDescription || input.description,
      url: canonical,
      siteName: input.siteName,
      type: input.ogType || "website",
      locale: input.locale || "en_US",
      ...input.imageUrl && { images: input.imageUrl }
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      ...input.imageUrl && { images: input.imageUrl }
    }
  };
}
function toAbsoluteUrl(baseUrl, path) {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const cleanPath = toPageUri(path);
  return `${cleanBase}${cleanPath}`;
}
function toPageUri(input) {
  let s = (input ?? "").trim();
  if (!s) return "/";
  if (!s.startsWith("/")) s = `/${s}`;
  if (!s.endsWith("/")) s = `${s}/`;
  return s.replace(/\/{2,}/g, "/");
}
export {
  generatePageMetadata
};
//# sourceMappingURL=generatePageMetadata.js.map