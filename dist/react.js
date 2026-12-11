import { jsx as o, jsxs as R, Fragment as k } from "react/jsx-runtime";
import { forwardRef as C } from "react";
const S = "_btn_azb9s_4", B = "_sm_azb9s_28", j = "_md_azb9s_35", w = "_lg_azb9s_42", x = "_leading_azb9s_49", D = "_trailing_azb9s_52", F = "_icon_azb9s_56", T = "_spinner_azb9s_80", A = "_buttonSpin_azb9s_1", E = "_primary_azb9s_93", G = "_hero_azb9s_98", H = "_secondary_azb9s_108", I = "_panel_azb9s_113", J = "_ghost_azb9s_118", K = "_loading_azb9s_123", L = "_notReady_azb9s_128", M = "_disabled_azb9s_133", t = {
  btn: S,
  sm: B,
  md: j,
  lg: w,
  leading: x,
  trailing: D,
  icon: F,
  spinner: T,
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
function cn({
  variant: g = "primary",
  size: d = "md",
  surface: u = "wash",
  label: p,
  leadingIcon: i,
  trailingIcon: _,
  loading: n = !1,
  disabled: s = !1,
  notReady: r = !1,
  onNotReadyClick: b,
  href: c,
  target: m,
  rel: h,
  onClick: v,
  type: l = "button",
  className: y
}) {
  const f = _ != null || n, e = r && !s, z = [
    t.btn,
    t[g],
    t[d],
    u === "panel" && t.panel,
    i != null && t.leading,
    f && t.trailing,
    n && t.loading,
    s && t.disabled,
    e && !n && t.notReady,
    y ?? ""
  ].filter(Boolean).join(" "), q = (N) => {
    if (n || s) {
      N.preventDefault();
      return;
    }
    if (r) {
      N.preventDefault(), b?.();
      return;
    }
    v?.();
  }, $ = /* @__PURE__ */ R(k, { children: [
    i != null ? /* @__PURE__ */ o("span", { className: t.icon, "aria-hidden": "true", children: i }) : null,
    /* @__PURE__ */ o("span", { children: p }),
    f ? /* @__PURE__ */ o("span", { className: t.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ o("span", { className: t.spinner }) : _ }) : null
  ] });
  return c !== void 0 ? /* @__PURE__ */ o(
    "a",
    {
      className: z,
      href: s ? void 0 : c,
      target: m,
      rel: h,
      "aria-disabled": s || e ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      tabIndex: s ? -1 : void 0,
      onClick: q,
      children: $
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: l,
      className: z,
      disabled: s,
      "aria-disabled": e ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      onClick: q,
      children: $
    }
  );
}
const O = "_button_i4v4q_4", P = "_sm_i4v4q_24", Q = "_md_i4v4q_40", U = "_lg_i4v4q_45", V = "_icon_i4v4q_50", W = "_spinner_i4v4q_75", X = "_buttonSpin_i4v4q_1", Y = "_primary_i4v4q_88", Z = "_hero_i4v4q_93", nn = "_secondary_i4v4q_103", sn = "_panel_i4v4q_108", tn = "_ghost_i4v4q_113", an = "_loading_i4v4q_118", on = "_notReady_i4v4q_123", en = "_disabled_i4v4q_128", a = {
  button: O,
  sm: P,
  md: Q,
  lg: U,
  icon: V,
  spinner: W,
  buttonSpin: X,
  primary: Y,
  hero: Z,
  secondary: nn,
  panel: sn,
  ghost: tn,
  loading: an,
  notReady: on,
  disabled: en
}, ln = C(function({
  variant: d = "primary",
  size: u = "md",
  surface: p = "wash",
  icon: i,
  "aria-label": _,
  loading: n = !1,
  disabled: s = !1,
  notReady: r = !1,
  onNotReadyClick: b,
  onClick: c,
  type: m = "button",
  className: h
}, v) {
  const l = r && !s, y = [
    a.button,
    a[d],
    a[u],
    p === "panel" && a.panel,
    n && a.loading,
    s && a.disabled,
    l && !n && a.notReady,
    h ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ o(
    "button",
    {
      ref: v,
      type: m,
      className: y,
      onClick: (e) => {
        if (n || s) {
          e.preventDefault();
          return;
        }
        if (r) {
          e.preventDefault(), b?.();
          return;
        }
        c?.();
      },
      disabled: s,
      "aria-label": _,
      "aria-disabled": l ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      children: /* @__PURE__ */ o("span", { className: a.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ o("span", { className: a.spinner }) : i })
    }
  );
});
export {
  cn as Button,
  ln as IconButton
};
