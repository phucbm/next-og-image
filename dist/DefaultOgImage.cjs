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

// src/DefaultOgImage.tsx
var DefaultOgImage_exports = {};
__export(DefaultOgImage_exports, {
  DefaultOgImage: () => DefaultOgImage
});
module.exports = __toCommonJS(DefaultOgImage_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DefaultOgImage
});
//# sourceMappingURL=DefaultOgImage.cjs.map