// src/renderOgImage.ts
import "server-only";
import { ImageResponse } from "next/og";

// src/DefaultOgImage.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DefaultOgImage(props) {
  const { siteName, title, description } = props;
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsx("div", { style: { fontSize: 64, fontWeight: 800 }, children: siteName }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "24px" }, children: [
          /* @__PURE__ */ jsx("h1", { style: { fontSize: 120, fontWeight: 800, margin: 0 }, children: title }),
          description && /* @__PURE__ */ jsx(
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
  return new ImageResponse(jsx2, { width, height, ...rest });
}
export {
  buildOgImageUrlFromPageInput,
  renderOgImage
};
//# sourceMappingURL=renderOgImage.js.map