import { jsx as t, jsxs as k, Fragment as C } from "react/jsx-runtime";
import { forwardRef as S } from "react";
const x = "_btn_azb9s_4", B = "_sm_azb9s_28", j = "_md_azb9s_35", w = "_lg_azb9s_42", D = "_leading_azb9s_49", F = "_trailing_azb9s_52", T = "_icon_azb9s_56", q = "_spinner_azb9s_80", A = "_buttonSpin_azb9s_1", E = "_primary_azb9s_93", G = "_hero_azb9s_98", H = "_secondary_azb9s_108", I = "_panel_azb9s_113", J = "_ghost_azb9s_118", K = "_loading_azb9s_123", L = "_notReady_azb9s_128", M = "_disabled_azb9s_133", s = {
  btn: x,
  sm: B,
  md: j,
  lg: w,
  leading: D,
  trailing: F,
  icon: T,
  spinner: q,
  buttonSpin: A,
  primary: E,
  hero: G,
  secondary: H,
  panel: I,
  ghost: J,
  loading: K,
  notReady: L,
  disabled: M
};
function pn({
  variant: $ = "primary",
  size: b = "md",
  surface: m = "wash",
  label: h,
  leadingIcon: l,
  trailingIcon: r,
  loading: e = !1,
  disabled: n = !1,
  notReady: o = !1,
  onNotReadyClick: i,
  href: c,
  target: y,
  rel: f,
  onClick: g,
  type: z = "button",
  className: p
}) {
  const d = r != null || e, u = o && !n, _ = [
    s.btn,
    s[$],
    s[b],
    m === "panel" && s.panel,
    l != null && s.leading,
    d && s.trailing,
    e && s.loading,
    n && s.disabled,
    u && !e && s.notReady,
    p ?? ""
  ].filter(Boolean).join(" "), v = (R) => {
    if (e || n) {
      R.preventDefault();
      return;
    }
    if (o) {
      R.preventDefault(), i?.();
      return;
    }
    g?.();
  }, N = /* @__PURE__ */ k(C, { children: [
    l != null ? /* @__PURE__ */ t("span", { className: s.icon, "aria-hidden": "true", children: l }) : null,
    /* @__PURE__ */ t("span", { children: h }),
    d ? /* @__PURE__ */ t("span", { className: s.icon, "aria-hidden": "true", children: e ? /* @__PURE__ */ t("span", { className: s.spinner }) : r }) : null
  ] });
  return c !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: _,
      href: n ? void 0 : c,
      target: y,
      rel: f,
      "aria-disabled": n || u ? !0 : void 0,
      "aria-busy": e ? !0 : void 0,
      tabIndex: n ? -1 : void 0,
      onClick: v,
      children: N
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: z,
      className: _,
      disabled: n,
      "aria-disabled": u ? !0 : void 0,
      "aria-busy": e ? !0 : void 0,
      onClick: v,
      children: N
    }
  );
}
const O = "_button_106pl_4", P = "_circle_106pl_22", Q = "_sm_106pl_36", U = "_md_106pl_52", V = "_lg_106pl_57", W = "_icon_106pl_62", X = "_spinner_106pl_87", Y = "_buttonSpin_106pl_1", Z = "_label_106pl_100", nn = "_primary_106pl_104", sn = "_hero_106pl_109", an = "_secondary_106pl_119", tn = "_panel_106pl_124", en = "_ghost_106pl_129", on = "_loading_106pl_134", ln = "_notReady_106pl_139", rn = "_disabled_106pl_144", a = {
  button: O,
  circle: P,
  sm: Q,
  md: U,
  lg: V,
  icon: W,
  spinner: X,
  buttonSpin: Y,
  label: Z,
  primary: nn,
  hero: sn,
  secondary: an,
  panel: tn,
  ghost: en,
  loading: on,
  notReady: ln,
  disabled: rn
}, dn = S(function({
  variant: b = "primary",
  size: m = "md",
  surface: h = "wash",
  icon: l,
  label: r,
  "aria-label": e,
  loading: n = !1,
  disabled: o = !1,
  notReady: i = !1,
  onNotReadyClick: c,
  onClick: y,
  type: f = "button",
  className: g
}, z) {
  const p = i && !o, d = [
    a.button,
    a[b],
    a[m],
    h === "panel" && a.panel,
    n && a.loading,
    o && a.disabled,
    p && !n && a.notReady,
    g ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: z,
      type: f,
      className: d,
      onClick: (_) => {
        if (n || o) {
          _.preventDefault();
          return;
        }
        if (i) {
          _.preventDefault(), c?.();
          return;
        }
        y?.();
      },
      disabled: o,
      "aria-label": e,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: a.circle, children: /* @__PURE__ */ t("span", { className: a.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ t("span", { className: a.spinner }) : l }) }),
        r !== void 0 ? /* @__PURE__ */ t("span", { className: `${a.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
});
export {
  pn as Button,
  dn as IconButton
};
