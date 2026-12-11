import { jsx as o, jsxs as j, Fragment as k } from "react/jsx-runtime";
const C = "_btn_1vrf8_4", W = "_loading_1vrf8_30", w = "_primary_1vrf8_40", B = "_secondary_1vrf8_45", D = "_spinner_1vrf8_50", F = "_buttonSpin_1vrf8_1", I = "_md_1vrf8_61", T = "_lg_1vrf8_66", q = "_sm_1vrf8_78", z = "_noIcon_1vrf8_98", A = "_leading_1vrf8_111", E = "_ghost_1vrf8_127", G = "_gradient_1vrf8_132", H = "_iconWrap_1vrf8_136", J = "_iconSvg_1vrf8_142", n = {
  btn: C,
  loading: W,
  primary: w,
  secondary: B,
  spinner: D,
  buttonSpin: F,
  md: I,
  lg: T,
  sm: q,
  noIcon: z,
  leading: A,
  ghost: E,
  gradient: G,
  iconWrap: H,
  iconSvg: J
};
function L({
  variant: d = "primary",
  size: p = "md",
  surface: m = "wash",
  label: g,
  leadingIcon: s,
  trailingIcon: a,
  loading: r = !1,
  disabled: t = !1,
  notReady: e = !1,
  onNotReadyClick: h,
  href: c,
  target: y,
  rel: b,
  onClick: S,
  type: N = "button",
  className: x
}) {
  const _ = a != null || r, i = e && !t, l = [
    n.btn,
    n[d],
    n[p],
    m === "panel" && n.panel,
    s != null && n.leading,
    _ && n.trailing,
    r && n.loading,
    i && !r && n.notReady,
    x ?? ""
  ].filter(Boolean).join(" "), u = (v) => {
    if (r || t) {
      v.preventDefault();
      return;
    }
    if (e) {
      v.preventDefault(), h?.();
      return;
    }
    S?.();
  }, f = /* @__PURE__ */ j(k, { children: [
    s != null ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ o("span", { children: g }),
    _ ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: r ? /* @__PURE__ */ o("span", { className: n.spinner }) : a }) : null
  ] });
  return c !== void 0 ? /* @__PURE__ */ o(
    "a",
    {
      className: l,
      href: t ? void 0 : c,
      target: y,
      rel: b,
      "aria-disabled": t || i ? !0 : void 0,
      "aria-busy": r ? !0 : void 0,
      tabIndex: t ? -1 : void 0,
      onClick: u,
      children: f
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: N,
      className: l,
      disabled: t,
      "aria-disabled": i ? !0 : void 0,
      "aria-busy": r ? !0 : void 0,
      onClick: u,
      children: f
    }
  );
}
export {
  L as Button
};
