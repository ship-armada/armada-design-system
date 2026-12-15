import { jsx as i, jsxs as L, Fragment as ve } from "react/jsx-runtime";
import * as I from "react";
import { useMemo as Ee, forwardRef as ue, useId as D, useSyncExternalStore as we, useRef as S, useState as T, useEffect as de, isValidElement as Be, cloneElement as Se, useCallback as ee, useLayoutEffect as ae } from "react";
import { useFloating as Ie, autoUpdate as Ae, offset as Fe, flip as Re, shift as Te } from "@floating-ui/react";
const We = "_shake_1hdv3_2", ke = {
  shake: We
}, De = "_spinner_1ijdj_3", ze = "_ring_1ijdj_10", Ve = "_md_1ijdj_14", qe = "_sm_1ijdj_24", Oe = "_lavender_1ijdj_34", Pe = "_current_1ijdj_38", Ze = "_tick_1ijdj_42", Ue = "_tickSweep_1ijdj_1", W = {
  spinner: De,
  ring: ze,
  md: Ve,
  sm: qe,
  lavender: Oe,
  current: Pe,
  tick: Ze,
  tickSweep: Ue,
  static: "_static_1ijdj_92"
}, Ke = { sm: 12, md: 24 };
function Le({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ke[e], r = Ee(() => Array.from({ length: o }, (c, a) => a), [o]), s = [W.spinner, W[e], W[t], n === "static" ? W.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ i("span", { className: W.ring, children: r.map((c) => /* @__PURE__ */ i("span", { className: W.tick, style: { "--i": c } }, c)) })
    }
  );
}
const Xe = "_btn_1gxj9_4", Ye = "_sm_1gxj9_28", Qe = "_md_1gxj9_35", Ge = "_lg_1gxj9_42", Je = "_leading_1gxj9_49", et = "_trailing_1gxj9_52", tt = "_icon_1gxj9_56", nt = "_primary_1gxj9_80", ot = "_hero_1gxj9_85", st = "_secondary_1gxj9_95", rt = "_panel_1gxj9_100", it = "_ghost_1gxj9_105", ct = "_loading_1gxj9_110", at = "_notReady_1gxj9_115", lt = "_disabled_1gxj9_120", H = {
  btn: Xe,
  sm: Ye,
  md: Qe,
  lg: Ge,
  leading: Je,
  trailing: et,
  icon: tt,
  primary: nt,
  hero: ot,
  secondary: st,
  panel: rt,
  ghost: it,
  loading: ct,
  notReady: at,
  disabled: lt
};
function vo({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: r,
  trailingIcon: s,
  loading: c = !1,
  disabled: a = !1,
  notReady: u = !1,
  onNotReadyClick: l,
  href: p,
  target: h,
  rel: m,
  onClick: j,
  type: _ = "button",
  className: C
}) {
  const g = s != null || c, $ = u && !a, x = [
    H.btn,
    H[e],
    H[t],
    n === "panel" && H.panel,
    r != null && H.leading,
    g && H.trailing,
    c && H.loading,
    a && H.disabled,
    $ && !c && H.notReady,
    C ?? ""
  ].filter(Boolean).join(" "), f = (N) => {
    if (c || a) {
      N.preventDefault();
      return;
    }
    if (u) {
      N.preventDefault(), l?.();
      return;
    }
    j?.();
  }, w = /* @__PURE__ */ L(ve, { children: [
    r != null ? /* @__PURE__ */ i("span", { className: H.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ i("span", { children: o }),
    g ? /* @__PURE__ */ i("span", { className: H.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ i(Le, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ i(
    "a",
    {
      className: x,
      href: a ? void 0 : p,
      target: h,
      rel: m,
      "aria-disabled": a || $ ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: f,
      children: w
    }
  ) : /* @__PURE__ */ i(
    "button",
    {
      type: _,
      className: x,
      disabled: a,
      "aria-disabled": $ ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      onClick: f,
      children: w
    }
  );
}
const dt = "_button_2bqdl_4", ut = "_circle_2bqdl_22", _t = "_sm_2bqdl_36", ft = "_md_2bqdl_52", mt = "_lg_2bqdl_57", pt = "_icon_2bqdl_62", ht = "_label_2bqdl_87", gt = "_primary_2bqdl_91", bt = "_hero_2bqdl_96", yt = "_secondary_2bqdl_106", vt = "_panel_2bqdl_111", wt = "_ghost_2bqdl_116", kt = "_loading_2bqdl_121", Lt = "_notReady_2bqdl_126", xt = "_disabled_2bqdl_131", E = {
  button: dt,
  circle: ut,
  sm: _t,
  md: ft,
  lg: mt,
  icon: pt,
  label: ht,
  primary: gt,
  hero: bt,
  secondary: yt,
  panel: vt,
  ghost: wt,
  loading: kt,
  notReady: Lt,
  disabled: xt
}, wo = ue(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: r,
  label: s,
  "aria-label": c,
  loading: a = !1,
  disabled: u = !1,
  notReady: l = !1,
  onNotReadyClick: p,
  onClick: h,
  type: m = "button",
  className: j
}, _) {
  const C = l && !u, g = [
    E.button,
    E[t],
    E[n],
    o === "panel" && E.panel,
    a && E.loading,
    u && E.disabled,
    C && !a && E.notReady,
    j ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ L(
    "button",
    {
      ref: _,
      type: m,
      className: g,
      onClick: (x) => {
        if (a || u) {
          x.preventDefault();
          return;
        }
        if (l) {
          x.preventDefault(), p?.();
          return;
        }
        h?.();
      },
      disabled: u,
      "aria-label": c,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ i("span", { className: E.circle, children: /* @__PURE__ */ i("span", { className: E.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ i(Le, { size: "sm", tone: "current" }) : r }) }),
        s !== void 0 ? /* @__PURE__ */ i("span", { className: `${E.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function jt(e) {
  return `armada-text-${e}`;
}
const Ct = "_root_14vmn_3", $t = "_primary_14vmn_7", Nt = "_secondary_14vmn_11", Ht = "_muted_14vmn_15", pe = {
  root: Ct,
  primary: $t,
  secondary: Nt,
  muted: Ht
};
function ko({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const s = [jt(e), pe.root, pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(t, { className: s, ...r });
}
const Mt = "_gem_11k5t_3", Et = "_deep_11k5t_10", Bt = "_current_11k5t_17", St = "_auto_11k5t_24", It = "_wordmark_11k5t_31", he = {
  gem: Mt,
  deep: Et,
  current: Bt,
  auto: St,
  wordmark: It
}, At = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ft = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Lo({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const s = `${D().replace(/:/g, "")}-sunrise`, c = `url(#${s})`, a = [he[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ L(
    "svg",
    {
      className: a,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...r ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        At.map((l) => /* @__PURE__ */ i("path", { d: l, fill: c }, l)),
        e === "full" ? /* @__PURE__ */ i("path", { d: Ft, className: he.wordmark }) : null,
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ L("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ i("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ i("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ i("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const xe = "(hover: hover) and (pointer: fine)";
function Rt(e) {
  const t = window.matchMedia(xe);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Tt() {
  return window.matchMedia(xe).matches;
}
function Wt() {
  return !0;
}
function Dt() {
  return we(Rt, Tt, Wt);
}
const zt = "_wrapper_g3fmr_4", Vt = "_tooltip_g3fmr_10", qt = "_enter_g3fmr_30", Ot = "_centered_g3fmr_47", Pt = "_centeredText_g3fmr_58", Zt = "_rich_g3fmr_69", Ut = "_title_g3fmr_77", Kt = "_description_g3fmr_85", Xt = "_bulletList_g3fmr_94", Yt = "_bulletItem_g3fmr_103", Qt = "_bulletDot_g3fmr_109", Gt = "_bulletText_g3fmr_118", Jt = "_action_g3fmr_126", en = "_actionText_g3fmr_142", tn = "_tail_g3fmr_154", y = {
  wrapper: zt,
  tooltip: Vt,
  enter: qt,
  centered: Ot,
  centeredText: Pt,
  rich: Zt,
  title: Ut,
  description: Kt,
  bulletList: Xt,
  bulletItem: Yt,
  bulletDot: Qt,
  bulletText: Gt,
  action: Jt,
  actionText: en,
  tail: tn
}, le = 8;
function xo(e) {
  const t = D(), n = S(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, s = e.open !== void 0, c = Dt(), [a, u] = T(!1), l = s ? !!e.open : a, p = () => u(!0), h = () => u(!1), { refs: m, floatingStyles: j, isPositioned: _, placement: C } = Ie({
    open: l,
    placement: "top",
    strategy: "absolute",
    middleware: [Fe(le), Re({ padding: le }), Te({ padding: le })],
    whileElementsMounted: Ae
  });
  de(() => {
    if (s || c || !l) return;
    function f(w) {
      const N = n.current;
      N && (w.target instanceof Node && N.contains(w.target) || u(!1));
    }
    return document.addEventListener("pointerdown", f), () => document.removeEventListener("pointerdown", f);
  }, [s, c, l]);
  const [g, $ = "center"] = C.split("-"), x = (f) => {
    f.key === "Escape" && (u(!1), n.current?.focus());
  };
  return /* @__PURE__ */ L(
    "div",
    {
      className: y.wrapper,
      onMouseEnter: !s && c ? p : void 0,
      onMouseLeave: !s && c ? h : void 0,
      onClick: !s && !c ? () => u((f) => !f) : void 0,
      onFocus: !s && c && !o ? p : void 0,
      onBlur: !s && c && !o ? h : void 0,
      onFocusCapture: !s && c && o ? p : void 0,
      onBlurCapture: !s && c && o ? h : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (f) => {
        n.current = f;
        const w = f?.querySelector("[data-tooltip-anchor]");
        m.setReference(w ?? f);
      },
      children: [
        nn(e.children, l && !o ? t : void 0),
        l && /* @__PURE__ */ L(
          "div",
          {
            id: t,
            ref: m.setFloating,
            style: { ...j, visibility: _ ? "visible" : "hidden" },
            className: [
              y.tooltip,
              y.tail,
              _ && y.enter,
              e.variant === "centered" && y.centered,
              e.variant === "rich" && y.rich,
              e.variant === "action" && y.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": g,
            "data-align": $,
            children: [
              e.variant === "centered" && /* @__PURE__ */ i("p", { className: y.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ i("p", { className: y.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ L(ve, { children: [
                /* @__PURE__ */ i("p", { className: y.title, children: e.title }),
                e.description && /* @__PURE__ */ i("p", { className: y.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ i("ul", { className: y.bulletList, children: e.bullets.map((f, w) => /* @__PURE__ */ L("li", { className: y.bulletItem, children: [
                  /* @__PURE__ */ i("span", { className: y.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ i("span", { className: y.bulletText, children: f })
                ] }, w)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function nn(e, t) {
  if (!Be(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Se(n, { "aria-describedby": o || void 0 });
}
function on({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ I.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ I.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ I.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const sn = /* @__PURE__ */ I.forwardRef(on);
function rn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ I.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ I.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ I.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const cn = /* @__PURE__ */ I.forwardRef(rn), an = "_clear_1qww1_3", ln = "_hidden_1qww1_22", dn = "_wash_1qww1_28", un = "_panel_1qww1_33", _n = "_icon_1qww1_48", U = {
  clear: an,
  hidden: ln,
  wash: dn,
  panel: un,
  icon: _n
};
function fn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: r,
  onClick: s,
  className: c,
  disabled: a,
  ...u
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      ...u,
      type: "button",
      className: [
        U.clear,
        e === "panel" ? U.panel : U.wash,
        n ? U.hidden : "",
        c
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || a,
      onMouseDown: (l) => {
        l.preventDefault(), r?.(l);
      },
      onClick: (l) => {
        o?.(), s?.(l);
      },
      children: /* @__PURE__ */ i(cn, { className: U.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const mn = "_field_x0w5g_3", pn = "_input_x0w5g_28", hn = "_slot_x0w5g_35", gn = "_label_x0w5g_36", bn = "_labelled_x0w5g_42", yn = "_sizeMd_x0w5g_46", vn = "_sizeLg_x0w5g_51", wn = "_insetEnd_x0w5g_58", kn = "_surfaceWash_x0w5g_70", Ln = "_surfacePanel_x0w5g_74", xn = "_inputUi_x0w5g_115", jn = "_inputMono_x0w5g_122", Cn = "_control_x0w5g_162", $n = "_floating_x0w5g_183", v = {
  field: mn,
  input: pn,
  slot: hn,
  label: gn,
  labelled: bn,
  sizeMd: yn,
  sizeLg: vn,
  insetEnd: wn,
  surfaceWash: kn,
  surfacePanel: Ln,
  inputUi: xn,
  inputMono: jn,
  control: Cn,
  floating: $n
}, Nn = {
  wash: v.surfaceWash,
  panel: v.surfacePanel
}, jo = ue(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: r,
  trailing: s,
  clearable: c = !1,
  clearAriaLabel: a = "Clear",
  onClear: u,
  className: l,
  id: p,
  type: h = "text",
  value: m,
  defaultValue: j,
  label: _,
  onInput: C,
  disabled: g,
  "aria-label": $,
  ...x
}, f) {
  const w = D(), N = p ?? (_ ? w : void 0), M = String(m ?? "").length > 0, [V, ne] = T(
    () => String(j ?? "").length > 0
  ), oe = m !== void 0 ? M : V, A = /* @__PURE__ */ i(
    "input",
    {
      ...x,
      ref: f,
      id: N,
      type: h,
      value: m,
      defaultValue: j,
      disabled: g,
      "aria-label": _ ? void 0 : $,
      onInput: (Y) => {
        m === void 0 && ne(Y.currentTarget.value.length > 0), C?.(Y);
      },
      className: [v.input, o === "mono" ? v.inputMono : v.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ L(
    "span",
    {
      className: [
        v.field,
        t === "lg" ? v.sizeLg : v.sizeMd,
        Nn[n],
        _ ? v.labelled : "",
        _ && oe ? v.floating : "",
        c && !g || s ? v.insetEnd : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ i("span", { className: v.slot, "aria-hidden": !0, children: r }) : null,
        _ ? /* @__PURE__ */ L("span", { className: v.control, children: [
          A,
          /* @__PURE__ */ i("label", { className: v.label, htmlFor: N, children: _ })
        ] }) : A,
        c && !g ? /* @__PURE__ */ i(fn, { surface: n, label: a, hidden: !M, onClear: u }) : null,
        s ? /* @__PURE__ */ i("span", { className: v.slot, "aria-hidden": !0, children: s }) : null
      ]
    }
  );
}), Hn = "_root_k3c5z_3", Mn = "_input_k3c5z_10", En = "_surfaceWash_k3c5z_27", Bn = "_surfacePanel_k3c5z_31", Sn = "_count_k3c5z_71", K = {
  root: Hn,
  input: Mn,
  surfaceWash: En,
  surfacePanel: Bn,
  count: Sn
};
function Co({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: s,
  "aria-describedby": c,
  ...a
}) {
  const u = D(), l = o ?? u, p = D(), h = String(s ?? "").length, m = t && r != null, j = [c, m ? p : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ L("div", { className: [K.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i(
      "textarea",
      {
        ...a,
        id: l,
        value: s,
        maxLength: r,
        "aria-describedby": j,
        className: [K.input, e === "panel" ? K.surfacePanel : K.surfaceWash].join(" ")
      }
    ),
    m ? /* @__PURE__ */ L("p", { id: p, className: K.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const In = "_root_1inlv_3", An = "_rootFullWidth_1inlv_13", Fn = "_key_1inlv_17", Rn = "_keyBackspace_1inlv_54", Tn = "_backspaceIcon_1inlv_58", X = {
  root: In,
  rootFullWidth: An,
  key: Fn,
  keyBackspace: Rn,
  backspaceIcon: Tn
}, Wn = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ".",
  "0",
  "backspace"
];
function $o({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [X.root, n && X.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Wn.map((r) => {
    const s = r === "backspace";
    return /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: [X.key, s && X.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": s ? "Delete" : r === "." ? "Decimal point" : r,
        children: s ? /* @__PURE__ */ i(sn, { className: X.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function z(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, r = 0;
  for (const s of t) {
    if (s >= "0" && s <= "9") {
      if (o) {
        if (r >= 6) continue;
        r += 1;
      }
      n += s;
      continue;
    }
    s === "." && !o && (o = !0, n += s);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Dn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function zn(e, t) {
  const n = Dn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const s = e.split(",").length - 1, c = e.slice(o + 1).replace(/\D/g, "").length;
  return s === 1 && c !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Vn(e, t) {
  return z(zn(e, t));
}
function qn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function On(e, t) {
  return /^\d$/.test(t) ? z(`${e}${t}`) : z(e);
}
function Pn(e) {
  return e ? e.includes(".") ? z(e) : z(`${e}.`) : "0.";
}
function Zn(e) {
  return e ? z(e.slice(0, -1)) : "";
}
function No(e, t) {
  return t === "backspace" ? Zn(e) : t === "." ? Pn(e) : On(e, t);
}
function Un(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const Kn = 479, je = `(max-width: ${Kn}px)`;
function Xn(e) {
  const t = window.matchMedia(je);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Yn() {
  return window.matchMedia(je).matches;
}
function Qn() {
  return !1;
}
function Gn() {
  return we(Xn, Yn, Qn);
}
function Jn(e = typeof window > "u" ? "" : window.location.search) {
  const t = Gn(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function eo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ho() {
  const [e, t] = T(!1), n = ee(() => {
    eo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = ee((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const to = "_root_1j81b_3", no = "_keypad_1j81b_10", oo = "_field_1j81b_16", so = "_fieldScroll_1j81b_31", ro = "_display_1j81b_43", io = "_input_1j81b_51", co = "_measureHost_1j81b_55", ao = "_fieldHasValue_1j81b_95", lo = "_displayActive_1j81b_99", uo = "_displayError_1j81b_104", _o = "_inputInert_1j81b_125", fo = "_caret_1j81b_129", mo = "_caretError_1j81b_148", po = "_describedBy_1j81b_169", k = {
  root: to,
  keypad: no,
  field: oo,
  fieldScroll: so,
  display: ro,
  input: io,
  measureHost: co,
  fieldHasValue: ao,
  displayActive: lo,
  displayError: uo,
  inputInert: _o,
  caret: fo,
  caretError: mo,
  describedBy: po
};
function ho(e, t, n, o) {
  if (t <= 1 || e <= 0 || n <= 0 || e <= t) return null;
  const r = Math.floor((t - 1) / e * n), s = Number.isFinite(o) && o > 0 ? o : 1;
  return Math.max(s, r);
}
const te = 2, Ce = 2;
function ge(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), s = Number.isFinite(r) ? r * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const u = -s;
  if (!n) {
    const h = e.value.slice(t) || "0", m = a.measureText(h);
    return u - m.actualBoundingBoxLeft - te - Ce;
  }
  const l = a.measureText(n);
  return u + l.actualBoundingBoxRight + te;
}
function be(e, t) {
  const n = t - te, o = t + Ce + te, r = e.scrollLeft, s = r + e.clientWidth;
  o > s ? e.scrollLeft = o - e.clientWidth : n < r && (e.scrollLeft = Math.max(0, n));
}
function ye(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Mo = ue(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: s = "auto",
  focusOnOpen: c = !0,
  inputRef: a,
  shaking: u = !1,
  onShakeAnimationEnd: l,
  className: p
}, h) {
  const m = Jn(), _ = (s === "auto" ? m : s) === "keypad", C = D(), g = S(null), $ = S(null), x = S(null), f = S(null), w = S(null), N = S(!1), [M, V] = T(!1), [ne, oe] = T(0), [A, Y] = T(null), [Q, $e] = T(!1);
  N.current = Q;
  const F = qn(t), se = Un(t), q = !!r, Ne = ee(
    (d) => {
      g.current = d, ye(h, d), ye(a, d);
    },
    [h, a]
  ), re = S(!1);
  de(() => {
    if (re.current) return;
    if (!c || _) {
      re.current = !0;
      return;
    }
    const d = window.setTimeout(() => {
      re.current = !0;
      const b = g.current;
      b?.focus({ preventScroll: !0 }), b && document.activeElement === b && V(!0);
    }, 0);
    return () => window.clearTimeout(d);
  }, [c, _]);
  const O = ee(() => {
    const d = g.current;
    if (!d) return;
    const b = ge(d);
    oe((B) => Math.abs(B - b) < 0.5 ? B : b);
    const R = x.current;
    R && N.current && be(R, b);
  }, []);
  return de(() => {
    if (!M) return;
    const d = () => {
      document.activeElement === g.current && O();
    };
    return document.addEventListener("selectionchange", d), () => document.removeEventListener("selectionchange", d);
  }, [M, O]), ae(() => {
    M && O();
  }, [M, F, A, O]), ae(() => {
    const d = x.current, b = g.current, R = f.current;
    if (!d || !b) return;
    if (!Q) {
      b.style.width = "", d.scrollLeft !== 0 && (d.scrollLeft = 0);
      return;
    }
    const B = R?.scrollWidth ?? 0;
    if (b.style.width = B > 0 ? `${B}px` : "", _) {
      d.scrollLeft = Math.max(0, d.scrollWidth - d.clientWidth);
      return;
    }
    M && be(d, ge(b));
  }, [Q, F, A, M, _]), ae(() => {
    const d = $.current, b = w.current;
    if (!d || !b) return;
    const R = () => {
      const P = getComputedStyle(d), He = (parseFloat(P.paddingLeft) || 0) + (parseFloat(P.paddingRight) || 0), _e = d.clientWidth - He, G = Number(P.getPropertyValue("--semantic-component-amount-font-size")) || Number(P.getPropertyValue("--primitives-fontSize-4xl")), J = parseFloat(P.getPropertyValue("--semantic-component-amount-font-size-min")), ie = b.scrollWidth, ce = ho(ie, _e, G, J), fe = ce ?? G, Me = G > 0 ? ie * fe / G : ie, me = Number.isFinite(J) && J > 0 && fe <= J && Me > _e + 1;
      Y((Z) => Z === ce ? Z : ce), $e((Z) => Z === me ? Z : me);
    };
    R();
    const B = new ResizeObserver(R);
    return B.observe(d), () => B.disconnect();
  }, [F]), /* @__PURE__ */ L(
    "div",
    {
      ref: $,
      className: [k.root, _ ? k.keypad : "", u ? ke.shake : "", p].filter(Boolean).join(" "),
      onAnimationEnd: l,
      children: [
        /* @__PURE__ */ i("span", { ref: w, className: k.measureHost, "aria-hidden": !0, children: F || "0" }),
        /* @__PURE__ */ L(
          "span",
          {
            ref: x,
            className: [k.field, se ? k.fieldHasValue : "", Q ? k.fieldScroll : ""].filter(Boolean).join(" "),
            style: A === null ? void 0 : { "--amount-font-size": String(A) },
            children: [
              /* @__PURE__ */ i(
                "span",
                {
                  ref: f,
                  className: [k.display, se ? k.displayActive : "", q ? k.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: se ? F : "0"
                }
              ),
              /* @__PURE__ */ i(
                "input",
                {
                  ref: Ne,
                  type: "text",
                  inputMode: _ ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [k.input, _ ? k.inputInert : ""].filter(Boolean).join(" "),
                  value: F,
                  onChange: (d) => n(Vn(d.target.value, F)),
                  "aria-label": o,
                  "aria-invalid": q || void 0,
                  "aria-describedby": q ? C : void 0,
                  readOnly: _,
                  tabIndex: _ ? -1 : void 0,
                  onFocus: () => {
                    V(!0), O();
                  },
                  onBlur: () => V(!1)
                }
              ),
              M && !_ ? /* @__PURE__ */ i(
                "span",
                {
                  className: [k.caret, q ? k.caretError : ""].filter(Boolean).join(" "),
                  style: { left: ne },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        q ? /* @__PURE__ */ i("span", { id: C, className: k.describedBy, children: r }) : null
      ]
    }
  );
}), Eo = ke.shake;
export {
  Mo as AmountInput,
  Lo as ArmadaLogo,
  vo as Button,
  fn as ClearButton,
  wo as IconButton,
  Kn as MOBILE_LAYOUT_MAX_WIDTH_PX,
  je as MOBILE_LAYOUT_QUERY,
  $o as NumericKeypad,
  Le as Spinner,
  ko as Text,
  Co as TextArea,
  jo as TextField,
  xo as Tooltip,
  Zn as applyKeypadBackspace,
  Pn as applyKeypadDecimal,
  On as applyKeypadDigit,
  No as applyKeypadKey,
  qn as formatAmountInputDisplay,
  Un as hasActiveAmount,
  Eo as incompleteCtaShakeClass,
  Vn as sanitizeAmountEdit,
  z as sanitizeAmountInput,
  Jn as useAmountEntryMode,
  Gn as useMobileLayout,
  Ho as useNudgeShake
};
