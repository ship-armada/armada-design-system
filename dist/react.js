import { jsx as s, jsxs as S, Fragment as w } from "react/jsx-runtime";
import { forwardRef as C, useMemo as R } from "react";
const B = "_btn_azb9s_4", x = "_sm_azb9s_28", D = "_md_azb9s_35", T = "_lg_azb9s_42", A = "_leading_azb9s_49", F = "_trailing_azb9s_52", I = "_icon_azb9s_56", K = "_spinner_azb9s_80", M = "_buttonSpin_azb9s_1", q = "_primary_azb9s_93", E = "_hero_azb9s_98", G = "_secondary_azb9s_108", H = "_panel_azb9s_113", J = "_ghost_azb9s_118", L = "_loading_azb9s_123", O = "_notReady_azb9s_128", P = "_disabled_azb9s_133", e = {
  btn: B,
  sm: x,
  md: D,
  lg: T,
  leading: A,
  trailing: F,
  icon: I,
  spinner: K,
  buttonSpin: M,
  primary: q,
  hero: E,
  secondary: G,
  panel: H,
  ghost: J,
  loading: L,
  notReady: O,
  disabled: P
};
function zn({
  variant: i = "primary",
  size: d = "md",
  surface: p = "wash",
  label: o,
  leadingIcon: c,
  trailingIcon: r,
  loading: t = !1,
  disabled: n = !1,
  notReady: _ = !1,
  onNotReadyClick: m,
  href: b,
  target: f,
  rel: $,
  onClick: v,
  type: z = "button",
  className: h
}) {
  const g = r != null || t, y = _ && !n, u = [
    e.btn,
    e[i],
    e[d],
    p === "panel" && e.panel,
    c != null && e.leading,
    g && e.trailing,
    t && e.loading,
    n && e.disabled,
    y && !t && e.notReady,
    h ?? ""
  ].filter(Boolean).join(" "), k = (N) => {
    if (t || n) {
      N.preventDefault();
      return;
    }
    if (_) {
      N.preventDefault(), m?.();
      return;
    }
    v?.();
  }, j = /* @__PURE__ */ S(w, { children: [
    c != null ? /* @__PURE__ */ s("span", { className: e.icon, "aria-hidden": "true", children: c }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    g ? /* @__PURE__ */ s("span", { className: e.icon, "aria-hidden": "true", children: t ? /* @__PURE__ */ s("span", { className: e.spinner }) : r }) : null
  ] });
  return b !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: u,
      href: n ? void 0 : b,
      target: f,
      rel: $,
      "aria-disabled": n || y ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      tabIndex: n ? -1 : void 0,
      onClick: k,
      children: j
    }
  ) : /* @__PURE__ */ s(
    "button",
    {
      type: z,
      className: u,
      disabled: n,
      "aria-disabled": y ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      onClick: k,
      children: j
    }
  );
}
const Q = "_button_106pl_4", U = "_circle_106pl_22", V = "_sm_106pl_36", W = "_md_106pl_52", X = "_lg_106pl_57", Y = "_icon_106pl_62", Z = "_spinner_106pl_87", nn = "_buttonSpin_106pl_1", tn = "_label_106pl_100", sn = "_primary_106pl_104", en = "_hero_106pl_109", an = "_secondary_106pl_119", on = "_panel_106pl_124", cn = "_ghost_106pl_129", rn = "_loading_106pl_134", _n = "_notReady_106pl_139", ln = "_disabled_106pl_144", a = {
  button: Q,
  circle: U,
  sm: V,
  md: W,
  lg: X,
  icon: Y,
  spinner: Z,
  buttonSpin: nn,
  label: tn,
  primary: sn,
  hero: en,
  secondary: an,
  panel: on,
  ghost: cn,
  loading: rn,
  notReady: _n,
  disabled: ln
}, kn = C(function({
  variant: d = "primary",
  size: p = "md",
  surface: o = "wash",
  icon: c,
  label: r,
  "aria-label": t,
  loading: n = !1,
  disabled: _ = !1,
  notReady: m = !1,
  onNotReadyClick: b,
  onClick: f,
  type: $ = "button",
  className: v
}, z) {
  const h = m && !_, g = [
    a.button,
    a[d],
    a[p],
    o === "panel" && a.panel,
    n && a.loading,
    _ && a.disabled,
    h && !n && a.notReady,
    v ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ S(
    "button",
    {
      ref: z,
      type: $,
      className: g,
      onClick: (u) => {
        if (n || _) {
          u.preventDefault();
          return;
        }
        if (m) {
          u.preventDefault(), b?.();
          return;
        }
        f?.();
      },
      disabled: _,
      "aria-label": t,
      "aria-disabled": h ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: a.circle, children: /* @__PURE__ */ s("span", { className: a.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ s("span", { className: a.spinner }) : c }) }),
        r !== void 0 ? /* @__PURE__ */ s("span", { className: `${a.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
}), dn = "_spinner_1gjtd_3", pn = "_ring_1gjtd_10", un = "_md_1gjtd_14", mn = "_sm_1gjtd_24", bn = "_lavender_1gjtd_34", hn = "_current_1gjtd_38", gn = "_tick_1gjtd_42", yn = "_tickSweep_1gjtd_1", l = {
  spinner: dn,
  ring: pn,
  md: un,
  sm: mn,
  lavender: bn,
  current: hn,
  tick: gn,
  tickSweep: yn,
  static: "_static_1gjtd_92"
}, fn = { sm: 12, md: 24 };
function jn({ size: i = "md", tone: d = "lavender", variant: p = "sweep" }) {
  const o = fn[i], c = R(() => Array.from({ length: o }, (t, n) => n), [o]), r = [l.spinner, l[i], l[d], p === "static" ? l.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: r,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: l.ring, children: c.map((t) => /* @__PURE__ */ s("span", { className: l.tick, style: { "--i": t } }, t)) })
    }
  );
}
export {
  zn as Button,
  kn as IconButton,
  jn as Spinner
};
