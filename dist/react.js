import { jsx as e, jsxs as C, Fragment as S } from "react/jsx-runtime";
import { forwardRef as B } from "react";
const j = "_btn_azb9s_4", w = "_sm_azb9s_28", x = "_md_azb9s_35", D = "_lg_azb9s_42", R = "_leading_azb9s_49", $ = "_trailing_azb9s_52", A = "_icon_azb9s_56", L = "_spinner_azb9s_80", M = "_buttonSpin_azb9s_1", T = "_primary_azb9s_93", q = "_hero_azb9s_98", E = "_secondary_azb9s_108", G = "_panel_azb9s_113", H = "_ghost_azb9s_118", I = "_loading_azb9s_123", J = "_notReady_azb9s_128", K = "_disabled_azb9s_133", s = {
  btn: j,
  sm: w,
  md: x,
  lg: D,
  leading: R,
  trailing: $,
  icon: A,
  spinner: L,
  buttonSpin: M,
  primary: T,
  hero: q,
  secondary: E,
  panel: G,
  ghost: H,
  loading: I,
  notReady: J,
  disabled: K
};
function rn({
  variant: y = "primary",
  size: d = "md",
  surface: u = "wash",
  label: b,
  leadingIcon: c,
  trailingIcon: r,
  loading: n = !1,
  disabled: t = !1,
  notReady: i = !1,
  onNotReadyClick: g,
  href: _,
  target: p,
  rel: m,
  onClick: f,
  type: l = "button",
  className: h
}) {
  const z = r != null || n, o = i && !t, v = [
    s.btn,
    s[y],
    s[d],
    u === "panel" && s.panel,
    c != null && s.leading,
    z && s.trailing,
    n && s.loading,
    t && s.disabled,
    o && !n && s.notReady,
    h ?? ""
  ].filter(Boolean).join(" "), N = (k) => {
    if (n || t) {
      k.preventDefault();
      return;
    }
    if (i) {
      k.preventDefault(), g?.();
      return;
    }
    f?.();
  }, F = /* @__PURE__ */ C(S, { children: [
    c != null ? /* @__PURE__ */ e("span", { className: s.icon, "aria-hidden": "true", children: c }) : null,
    /* @__PURE__ */ e("span", { children: b }),
    z ? /* @__PURE__ */ e("span", { className: s.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ e("span", { className: s.spinner }) : r }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ e(
    "a",
    {
      className: v,
      href: t ? void 0 : _,
      target: p,
      rel: m,
      "aria-disabled": t || o ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      tabIndex: t ? -1 : void 0,
      onClick: N,
      children: F
    }
  ) : /* @__PURE__ */ e(
    "button",
    {
      type: l,
      className: v,
      disabled: t,
      "aria-disabled": o ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      onClick: N,
      children: F
    }
  );
}
const O = "_frostedFill_gcc6a_5", P = "_frosted_gcc6a_5", Q = "_tintedFill_gcc6a_11", U = "_tinted_gcc6a_11", V = "_button_gcc6a_40", W = "_sizeSm_gcc6a_53", X = "_sizeMd_gcc6a_58", Y = "_sizeLg_gcc6a_63", Z = "_icon_gcc6a_83", nn = "_solid_gcc6a_98", tn = "_gradient_gcc6a_118", sn = "_ghost_gcc6a_150", an = "_ghostActive_gcc6a_156", en = "_secondary_gcc6a_172", a = {
  frostedFill: O,
  frosted: P,
  tintedFill: Q,
  tinted: U,
  button: V,
  sizeSm: W,
  sizeMd: X,
  sizeLg: Y,
  icon: Z,
  solid: nn,
  gradient: tn,
  ghost: sn,
  ghostActive: an,
  secondary: en
}, _n = B(function({
  variant: d = "primary",
  size: u = "md",
  surface: b = "wash",
  icon: c,
  "aria-label": r,
  loading: n = !1,
  disabled: t = !1,
  notReady: i = !1,
  onNotReadyClick: g,
  onClick: _,
  type: p = "button",
  className: m
}, f) {
  const l = i && !t, h = [
    a.button,
    a[d],
    a[u],
    b === "panel" && a.panel,
    n && a.loading,
    t && a.disabled,
    l && !n && a.notReady,
    m ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: f,
      type: p,
      className: h,
      onClick: (o) => {
        if (n || t) {
          o.preventDefault();
          return;
        }
        if (i) {
          o.preventDefault(), g?.();
          return;
        }
        _?.();
      },
      disabled: t,
      "aria-label": r,
      "aria-disabled": l ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      children: /* @__PURE__ */ e("span", { className: a.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ e("span", { className: a.spinner }) : c })
    }
  );
});
export {
  rn as Button,
  _n as IconButton
};
