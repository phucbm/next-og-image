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
export {
  DefaultOgImage
};
//# sourceMappingURL=DefaultOgImage.js.map