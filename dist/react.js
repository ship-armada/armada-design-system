import { jsx as e, jsxs as N, Fragment as C } from "react/jsx-runtime";
import { useMemo as R, forwardRef as B } from "react";
const S = "_spinner_1gjtd_3", D = "_ring_1gjtd_10", T = "_md_1gjtd_14", z = "_sm_1gjtd_24", A = "_lavender_1gjtd_34", F = "_current_1gjtd_38", I = "_tick_1gjtd_42", K = "_tickSweep_1gjtd_1", _ = {
  spinner: S,
  ring: D,
  md: T,
  sm: z,
  lavender: A,
  current: F,
  tick: I,
  tickSweep: K,
  static: "_static_1gjtd_92"
}, M = { sm: 12, md: 24 };
function w({ size: i = "md", tone: d = "lavender", variant: u = "sweep" }) {
  const o = M[i], c = R(() => Array.from({ length: o }, (t, n) => n), [o]), r = [_.spinner, _[i], _[d], u === "static" ? _.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "span",
    {
      className: r,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ e("span", { className: _.ring, children: c.map((t) => /* @__PURE__ */ e("span", { className: _.tick, style: { "--i": t } }, t)) })
    }
  );
}
const E = "_btn_1gxj9_4", G = "_sm_1gxj9_28", H = "_md_1gxj9_35", J = "_lg_1gxj9_42", L = "_leading_1gxj9_49", O = "_trailing_1gxj9_52", P = "_icon_1gxj9_56", Q = "_primary_1gxj9_80", U = "_hero_1gxj9_85", V = "_secondary_1gxj9_95", W = "_panel_1gxj9_100", X = "_ghost_1gxj9_105", Y = "_loading_1gxj9_110", Z = "_notReady_1gxj9_115", nn = "_disabled_1gxj9_120", s = {
  btn: E,
  sm: G,
  md: H,
  lg: J,
  leading: L,
  trailing: O,
  icon: P,
  primary: Q,
  hero: U,
  secondary: V,
  panel: W,
  ghost: X,
  loading: Y,
  notReady: Z,
  disabled: nn
};
function yn({
  variant: i = "primary",
  size: d = "md",
  surface: u = "wash",
  label: o,
  leadingIcon: c,
  trailingIcon: r,
  loading: t = !1,
  disabled: n = !1,
  notReady: l = !1,
  onNotReadyClick: g,
  href: p,
  target: y,
  rel: f,
  onClick: x,
  type: $ = "button",
  className: b
}) {
  const h = r != null || t, j = l && !n, m = [
    s.btn,
    s[i],
    s[d],
    u === "panel" && s.panel,
    c != null && s.leading,
    h && s.trailing,
    t && s.loading,
    n && s.disabled,
    j && !t && s.notReady,
    b ?? ""
  ].filter(Boolean).join(" "), v = (q) => {
    if (t || n) {
      q.preventDefault();
      return;
    }
    if (l) {
      q.preventDefault(), g?.();
      return;
    }
    x?.();
  }, k = /* @__PURE__ */ N(C, { children: [
    c != null ? /* @__PURE__ */ e("span", { className: s.icon, "aria-hidden": "true", children: c }) : null,
    /* @__PURE__ */ e("span", { children: o }),
    h ? /* @__PURE__ */ e("span", { className: s.icon, "aria-hidden": "true", children: t ? /* @__PURE__ */ e(w, { size: "sm", tone: "current" }) : r }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ e(
    "a",
    {
      className: m,
      href: n ? void 0 : p,
      target: y,
      rel: f,
      "aria-disabled": n || j ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      tabIndex: n ? -1 : void 0,
      onClick: v,
      children: k
    }
  ) : /* @__PURE__ */ e(
    "button",
    {
      type: $,
      className: m,
      disabled: n,
      "aria-disabled": j ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      onClick: v,
      children: k
    }
  );
}
const tn = "_button_2bqdl_4", en = "_circle_2bqdl_22", sn = "_sm_2bqdl_36", an = "_md_2bqdl_52", on = "_lg_2bqdl_57", cn = "_icon_2bqdl_62", rn = "_label_2bqdl_87", ln = "_primary_2bqdl_91", _n = "_hero_2bqdl_96", dn = "_secondary_2bqdl_106", un = "_panel_2bqdl_111", mn = "_ghost_2bqdl_116", gn = "_loading_2bqdl_121", pn = "_notReady_2bqdl_126", bn = "_disabled_2bqdl_131", a = {
  button: tn,
  circle: en,
  sm: sn,
  md: an,
  lg: on,
  icon: cn,
  label: rn,
  primary: ln,
  hero: _n,
  secondary: dn,
  panel: un,
  ghost: mn,
  loading: gn,
  notReady: pn,
  disabled: bn
}, fn = B(function({
  variant: d = "primary",
  size: u = "md",
  surface: o = "wash",
  icon: c,
  label: r,
  "aria-label": t,
  loading: n = !1,
  disabled: l = !1,
  notReady: g = !1,
  onNotReadyClick: p,
  onClick: y,
  type: f = "button",
  className: x
}, $) {
  const b = g && !l, h = [
    a.button,
    a[d],
    a[u],
    o === "panel" && a.panel,
    n && a.loading,
    l && a.disabled,
    b && !n && a.notReady,
    x ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    "button",
    {
      ref: $,
      type: f,
      className: h,
      onClick: (m) => {
        if (n || l) {
          m.preventDefault();
          return;
        }
        if (g) {
          m.preventDefault(), p?.();
          return;
        }
        y?.();
      },
      disabled: l,
      "aria-label": t,
      "aria-disabled": b ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      children: [
        /* @__PURE__ */ e("span", { className: a.circle, children: /* @__PURE__ */ e("span", { className: a.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ e(w, { size: "sm", tone: "current" }) : c }) }),
        r !== void 0 ? /* @__PURE__ */ e("span", { className: `${a.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
});
export {
  yn as Button,
  fn as IconButton,
  w as Spinner
};
