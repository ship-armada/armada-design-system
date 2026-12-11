import { jsx as t, jsxs as j, Fragment as k } from "react/jsx-runtime";
const C = "_btn_azb9s_4", R = "_sm_azb9s_28", S = "_md_azb9s_35", w = "_lg_azb9s_42", B = "_leading_azb9s_49", D = "_trailing_azb9s_52", F = "_icon_azb9s_56", T = "_spinner_azb9s_80", q = "_buttonSpin_azb9s_1", A = "_primary_azb9s_93", E = "_hero_azb9s_98", G = "_secondary_azb9s_108", H = "_panel_azb9s_113", J = "_ghost_azb9s_118", K = "_loading_azb9s_123", L = "_notReady_azb9s_128", M = "_disabled_azb9s_133", n = {
  btn: C,
  sm: R,
  md: S,
  lg: w,
  leading: B,
  trailing: D,
  icon: F,
  spinner: T,
  buttonSpin: q,
  primary: A,
  hero: E,
  secondary: G,
  panel: H,
  ghost: J,
  loading: K,
  notReady: L,
  disabled: M
};
function P({
  variant: p = "primary",
  size: m = "md",
  surface: h = "wash",
  label: z,
  leadingIcon: e,
  trailingIcon: i,
  loading: s = !1,
  disabled: a = !1,
  notReady: r = !1,
  onNotReadyClick: y,
  href: _,
  target: g,
  rel: f,
  onClick: v,
  type: N = "button",
  className: x
}) {
  const l = i != null || s, o = r && !a, c = [
    n.btn,
    n[p],
    n[m],
    h === "panel" && n.panel,
    e != null && n.leading,
    l && n.trailing,
    s && n.loading,
    a && n.disabled,
    o && !s && n.notReady,
    x ?? ""
  ].filter(Boolean).join(" "), d = (u) => {
    if (s || a) {
      u.preventDefault();
      return;
    }
    if (r) {
      u.preventDefault(), y?.();
      return;
    }
    v?.();
  }, b = /* @__PURE__ */ j(k, { children: [
    e != null ? /* @__PURE__ */ t("span", { className: n.icon, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ t("span", { children: z }),
    l ? /* @__PURE__ */ t("span", { className: n.icon, "aria-hidden": "true", children: s ? /* @__PURE__ */ t("span", { className: n.spinner }) : i }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: c,
      href: a ? void 0 : _,
      target: g,
      rel: f,
      "aria-disabled": a || o ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: d,
      children: b
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: N,
      className: c,
      disabled: a,
      "aria-disabled": o ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      onClick: d,
      children: b
    }
  );
}
export {
  P as Button
};
