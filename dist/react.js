import { jsx as o, jsxs as x, Fragment as k } from "react/jsx-runtime";
const C = "_btn_8jy0q_4", R = "_sm_8jy0q_28", S = "_md_8jy0q_35", w = "_lg_8jy0q_42", B = "_leading_8jy0q_49", D = "_trailing_8jy0q_52", F = "_icon_8jy0q_56", T = "_spinner_8jy0q_80", z = "_buttonSpin_8jy0q_1", A = "_primary_8jy0q_93", E = "_hero_8jy0q_98", G = "_secondary_8jy0q_108", H = "_panel_8jy0q_113", J = "_ghost_8jy0q_118", K = "_loading_8jy0q_123", L = "_notReady_8jy0q_128", n = {
  btn: C,
  sm: R,
  md: S,
  lg: w,
  leading: B,
  trailing: D,
  icon: F,
  spinner: T,
  buttonSpin: z,
  primary: A,
  hero: E,
  secondary: G,
  panel: H,
  ghost: J,
  loading: K,
  notReady: L
};
function O({
  variant: p = "primary",
  size: j = "md",
  surface: m = "wash",
  label: h,
  leadingIcon: e,
  trailingIcon: a,
  loading: t = !1,
  disabled: s = !1,
  notReady: i = !1,
  onNotReadyClick: q,
  href: _,
  target: g,
  rel: f,
  onClick: b,
  type: v = "button",
  className: N
}) {
  const c = a != null || t, r = i && !s, l = [
    n.btn,
    n[p],
    n[j],
    m === "panel" && n.panel,
    e != null && n.leading,
    c && n.trailing,
    t && n.loading,
    r && !t && n.notReady,
    N ?? ""
  ].filter(Boolean).join(" "), y = (d) => {
    if (t || s) {
      d.preventDefault();
      return;
    }
    if (i) {
      d.preventDefault(), q?.();
      return;
    }
    b?.();
  }, u = /* @__PURE__ */ x(k, { children: [
    e != null ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ o("span", { children: h }),
    c ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: t ? /* @__PURE__ */ o("span", { className: n.spinner }) : a }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ o(
    "a",
    {
      className: l,
      href: s ? void 0 : _,
      target: g,
      rel: f,
      "aria-disabled": s || r ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      tabIndex: s ? -1 : void 0,
      onClick: y,
      children: u
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: v,
      className: l,
      disabled: s,
      "aria-disabled": r ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      onClick: y,
      children: u
    }
  );
}
export {
  O as Button
};
