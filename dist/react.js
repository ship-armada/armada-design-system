import { jsx as o, jsxs as j, Fragment as k } from "react/jsx-runtime";
const C = "_btn_d54nw_4", R = "_sm_d54nw_28", S = "_md_d54nw_35", B = "_lg_d54nw_42", D = "_leading_d54nw_49", F = "_trailing_d54nw_52", T = "_icon_d54nw_56", q = "_spinner_d54nw_80", z = "_buttonSpin_d54nw_1", A = "_primary_d54nw_92", E = "_hero_d54nw_97", G = "_secondary_d54nw_107", H = "_panel_d54nw_112", J = "_ghost_d54nw_117", K = "_loading_d54nw_122", L = "_notReady_d54nw_127", n = {
  btn: C,
  sm: R,
  md: S,
  lg: B,
  leading: D,
  trailing: F,
  icon: T,
  spinner: q,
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
  variant: m = "primary",
  size: w = "md",
  surface: h = "wash",
  label: y,
  leadingIcon: e,
  trailingIcon: a,
  loading: t = !1,
  disabled: s = !1,
  notReady: i = !1,
  onNotReadyClick: g,
  href: _,
  target: f,
  rel: b,
  onClick: v,
  type: N = "button",
  className: x
}) {
  const c = a != null || t, r = i && !s, l = [
    n.btn,
    n[m],
    n[w],
    h === "panel" && n.panel,
    e != null && n.leading,
    c && n.trailing,
    t && n.loading,
    r && !t && n.notReady,
    x ?? ""
  ].filter(Boolean).join(" "), d = (p) => {
    if (t || s) {
      p.preventDefault();
      return;
    }
    if (i) {
      p.preventDefault(), g?.();
      return;
    }
    v?.();
  }, u = /* @__PURE__ */ j(k, { children: [
    e != null ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ o("span", { children: y }),
    c ? /* @__PURE__ */ o("span", { className: n.icon, "aria-hidden": "true", children: t ? /* @__PURE__ */ o("span", { className: n.spinner }) : a }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ o(
    "a",
    {
      className: l,
      href: s ? void 0 : _,
      target: f,
      rel: b,
      "aria-disabled": s || r ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      tabIndex: s ? -1 : void 0,
      onClick: d,
      children: u
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: N,
      className: l,
      disabled: s,
      "aria-disabled": r ? !0 : void 0,
      "aria-busy": t ? !0 : void 0,
      onClick: d,
      children: u
    }
  );
}
export {
  O as Button
};
