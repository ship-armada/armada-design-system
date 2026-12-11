import { jsxs as y, jsx as s } from "react/jsx-runtime";
import * as i from "react";
function R({
  title: t,
  titleId: r,
  ...o
}, a) {
  return /* @__PURE__ */ i.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: a,
    "aria-labelledby": r
  }, o), t ? /* @__PURE__ */ i.createElement("title", {
    id: r
  }, t) : null, /* @__PURE__ */ i.createElement("path", {
    fillRule: "evenodd",
    d: "M2 8a.75.75 0 0 1 .75-.75h8.69L8.22 4.03a.75.75 0 0 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l3.22-3.22H2.75A.75.75 0 0 1 2 8Z",
    clipRule: "evenodd"
  }));
}
const x = /* @__PURE__ */ i.forwardRef(R);
function N({
  title: t,
  titleId: r,
  ...o
}, a) {
  return /* @__PURE__ */ i.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: a,
    "aria-labelledby": r
  }, o), t ? /* @__PURE__ */ i.createElement("title", {
    id: r
  }, t) : null, /* @__PURE__ */ i.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
  }));
}
const S = /* @__PURE__ */ i.forwardRef(N), C = "_btn_1vrf8_4", j = "_loading_1vrf8_30", B = "_primary_1vrf8_40", E = "_secondary_1vrf8_45", I = "_spinner_1vrf8_50", W = "_buttonSpin_1vrf8_1", k = "_md_1vrf8_61", O = "_lg_1vrf8_66", L = "_sm_1vrf8_78", M = "_noIcon_1vrf8_98", A = "_leading_1vrf8_111", P = "_ghost_1vrf8_127", F = "_gradient_1vrf8_132", H = "_iconWrap_1vrf8_136", X = "_iconSvg_1vrf8_142", n = {
  btn: C,
  loading: j,
  primary: B,
  secondary: E,
  spinner: I,
  buttonSpin: W,
  md: k,
  lg: O,
  sm: L,
  noIcon: M,
  leading: A,
  ghost: P,
  gradient: F,
  iconWrap: H,
  iconSvg: X
}, $ = { sm: 14, md: 16, lg: 18 }, T = 16;
function Z(t, r, o) {
  return o ? r || (t.trim().toLowerCase() === "participate" ? "arrow-right-micro" : "arrow-right") : "arrow-right";
}
function D({
  variant: t = "primary",
  size: r = "md",
  label: o = "Button",
  showIcon: a = !0,
  icon: u,
  disabled: c = !1,
  loading: e = !1,
  onClick: v,
  onDisabledClick: d,
  className: g,
  type: p = "button",
  style: h,
  leadingIcon: _
}) {
  const f = Z(o, u, a), l = f === "arrow-right-micro" ? T : $[r], m = a || e, w = !!(c && d && !e), b = [
    n.btn,
    n[t],
    n[r],
    !m && n.noIcon,
    e && n.loading,
    _ && n.leading,
    g ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ y(
    "button",
    {
      type: p,
      className: b,
      disabled: c && !e && !w,
      "aria-disabled": c || void 0,
      "aria-busy": e || void 0,
      onClick: e ? void 0 : () => {
        if (c) {
          d?.();
          return;
        }
        v?.();
      },
      style: h,
      children: [
        _ ? /* @__PURE__ */ s("span", { className: n.iconWrap, "aria-hidden": !0, children: _ }) : null,
        /* @__PURE__ */ s("span", { children: o }),
        m && /* @__PURE__ */ s("span", { className: n.iconWrap, "aria-hidden": e, children: e ? /* @__PURE__ */ s("span", { className: n.spinner }) : f === "arrow-right-micro" ? /* @__PURE__ */ s(x, { className: n.iconSvg, width: l, height: l }) : /* @__PURE__ */ s(S, { className: n.iconSvg, width: l, height: l }) })
      ]
    }
  );
}
export {
  D as Button
};
