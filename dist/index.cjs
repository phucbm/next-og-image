"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  DefaultOgImage: () => DefaultOgImage,
  generatePageMetadata: () => generatePageMetadata,
  renderOgImage: () => renderOgImage
});
module.exports = __toCommonJS(src_exports);

// src/generatePageMetadata.ts
var import_server_only2 = require("server-only");

// src/renderOgImage.ts
var import_server_only = require("server-only");
var import_og = require("next/og");

// src/DefaultOgImage.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function DefaultOgImage(props) {
  const { siteName, title, description } = props;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      style: {
        width: `100%`,
        height: `100%`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "48px",
        color: "#141413",
        background: "linear-gradient(135deg, #f0eee6, #faf9f6)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 64, fontWeight: 800 }, children: siteName }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "24px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { style: { fontSize: 120, fontWeight: 800, margin: 0 }, children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "p",
            {
              style: {
                fontSize: 56,
                margin: 0,
                maxWidth: "1000px",
                opacity: 0.95
              },
              children: description
            }
          )
        ] })
      ]
    }
  );
}

// src/renderOgImage.ts
var DEFAULT_SIZE = { width: 1200, height: 630 };
var OG_IMAGE_API_ROUTE = "og-image";
function buildOgImageQuery(input) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(input)) {
    if (v != null && v !== "") p.set(k, String(v));
  }
  return p.toString();
}
function resolveFromRequest(req) {
  const url = new URL(req.url);
  const q = url.searchParams;
  return {
    siteName: q.get("siteName") || "Site Name",
    title: q.get("title") ?? "Page Title",
    description: q.get("description") || void 0
  };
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
async function renderOgImage(arg, render, options) {
  const input = arg instanceof Request ? resolveFromRequest(arg) : arg;
  const jsx2 = (render ?? DefaultOgImage)(input);
  const {
    width = DEFAULT_SIZE.width,
    height = DEFAULT_SIZE.height,
    ...rest
  } = options ?? {};
  return new import_og.ImageResponse(jsx2, { width, height, ...rest });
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DefaultOgImage,
  generatePageMetadata,
  renderOgImage
});
//# sourceMappingURL=index.cjs.map