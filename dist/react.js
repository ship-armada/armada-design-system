import { jsx as o, jsxs as B, Fragment as j } from "react/jsx-runtime";
import { forwardRef as x } from "react";
const A = "_btn_azb9s_4", L = "_sm_azb9s_28", M = "_md_azb9s_35", R = "_lg_azb9s_42", $ = "_leading_azb9s_49", k = "_trailing_azb9s_52", w = "_icon_azb9s_56", C = "_spinner_azb9s_80", D = "_buttonSpin_azb9s_1", T = "_primary_azb9s_93", q = "_hero_azb9s_98", E = "_secondary_azb9s_108", G = "_panel_azb9s_113", H = "_ghost_azb9s_118", J = "_loading_azb9s_123", K = "_notReady_azb9s_128", O = "_disabled_azb9s_133", n = {
  btn: A,
  sm: L,
  md: M,
  lg: R,
  leading: $,
  trailing: k,
  icon: w,
  spinner: C,
  buttonSpin: D,
  primary: T,
  hero: q,
  secondary: E,
  panel: G,
  ghost: H,
  loading: J,
  notReady: K,
  disabled: O
};
function _n({
  variant: h = "primary",
  size: i = "md",
  surface: _ = "wash",
  label: d,
  leadingIcon: e,
  trailingIcon: r,
  loading: s = !1,
  disabled: t = !1,
  notReady: l = !1,
  onNotReadyClick: g,
  href: c,
  target: u,
  rel: b,
  onClick: m,
  type: F = "button",
  className: S
}) {
  const p = r != null || s, z = l && !t, f = [
    n.btn,
    n[h],
    n[i],
    _ === "panel" && n.panel,
    e != null && n.leading,
    p && n.trailing,
    s && n.loading,
    t && n.disabled,
    z && !s && n.notReady,
    S ?? ""
  ].filter(Boolean).join(" "), y = (N) => {
    if (s || t) {
      N.preventDefault();
      return;
    }
    if (l) {
      N.preventDefault(), g?.();
      return;
    }
    m?.();
  }, v = /* @__PURE__ */ B(j, { children: [
    e != null ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ o("span", { children: d }),
    p ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: s ? /* @__PURE__ */ o("span", { className: n.spinner }) : r }) : null
  ] });
  return c !== void 0 ? /* @__PURE__ */ o(
    "a",
    {
      className: f,
      href: t ? void 0 : c,
      target: u,
      rel: b,
      "aria-disabled": t || z ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      tabIndex: t ? -1 : void 0,
      onClick: y,
      children: v
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: F,
      className: f,
      disabled: t,
      "aria-disabled": z ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      onClick: y,
      children: v
    }
  );
}
const P = "_frostedFill_gcc6a_5", Q = "_frosted_gcc6a_5", U = "_tintedFill_gcc6a_11", V = "_tinted_gcc6a_11", W = "_button_gcc6a_40", X = "_sizeSm_gcc6a_53", Y = "_sizeMd_gcc6a_58", Z = "_sizeLg_gcc6a_63", I = "_icon_gcc6a_83", nn = "_solid_gcc6a_98", sn = "_gradient_gcc6a_118", tn = "_ghost_gcc6a_150", on = "_ghostActive_gcc6a_156", an = "_secondary_gcc6a_172", a = {
  frostedFill: P,
  frosted: Q,
  tintedFill: U,
  tinted: V,
  button: W,
  sizeSm: X,
  sizeMd: Y,
  sizeLg: Z,
  icon: I,
  solid: nn,
  gradient: sn,
  ghost: tn,
  ghostActive: on,
  secondary: an
}, rn = x(function({
  variant: i,
  size: _ = "lg",
  icon: d,
  active: e = !1,
  onClick: r,
  disabled: s = !1,
  className: t,
  iconClassName: l,
  "aria-label": g,
  testingClickId: c
}, u) {
  const b = _ === "sm" ? a.sizeSm : _ === "md" ? a.sizeMd : a.sizeLg, m = [
    a.button,
    b,
    a[i],
    i === "ghost" && e ? a.ghostActive : "",
    t
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ o(
    "button",
    {
      ref: u,
      type: "button",
      className: m,
      onClick: r,
      disabled: s,
      "aria-label": g,
      ...c ? { "data-testing-click": c } : {},
      children: /* @__PURE__ */ o("span", { className: [a.icon, l].filter(Boolean).join(" "), "aria-hidden": !0, children: d })
    }
  );
});
export {
  _n as Button,
  rn as IconButton
};
