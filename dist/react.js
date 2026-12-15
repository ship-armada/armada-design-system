import { jsx as r, jsxs as k, Fragment as re } from "react/jsx-runtime";
import * as q from "react";
import { useMemo as Ue, forwardRef as be, useId as V, useSyncExternalStore as ye, useRef as E, useState as $, useEffect as R, isValidElement as Ze, cloneElement as Xe, useCallback as _e, useLayoutEffect as se } from "react";
import { useFloating as Ke, autoUpdate as Ye, offset as Ge, flip as Qe, shift as Je } from "@floating-ui/react";
import { createPortal as ge } from "react-dom";
const et = "_shake_1hdv3_2", qe = {
  shake: et
}, tt = "_spinner_1ijdj_3", nt = "_ring_1ijdj_10", ot = "_md_1ijdj_14", rt = "_sm_1ijdj_24", st = "_lavender_1ijdj_34", lt = "_current_1ijdj_38", at = "_tick_1ijdj_42", it = "_tickSweep_1ijdj_1", X = {
  spinner: tt,
  ring: nt,
  md: ot,
  sm: rt,
  lavender: st,
  current: lt,
  tick: at,
  tickSweep: it,
  static: "_static_1ijdj_92"
}, ct = { sm: 12, md: 24 };
function Ae({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = ct[e], s = Ue(() => Array.from({ length: o }, (a, i) => i), [o]), l = [X.spinner, X[e], X[t], n === "static" ? X.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: l,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: X.ring, children: s.map((a) => /* @__PURE__ */ r("span", { className: X.tick, style: { "--i": a } }, a)) })
    }
  );
}
const dt = "_btn_1gxj9_4", ut = "_sm_1gxj9_28", _t = "_md_1gxj9_35", ft = "_lg_1gxj9_42", mt = "_leading_1gxj9_49", ht = "_trailing_1gxj9_52", pt = "_icon_1gxj9_56", bt = "_primary_1gxj9_80", yt = "_hero_1gxj9_85", gt = "_secondary_1gxj9_95", vt = "_panel_1gxj9_100", wt = "_ghost_1gxj9_105", kt = "_loading_1gxj9_110", xt = "_notReady_1gxj9_115", St = "_disabled_1gxj9_120", D = {
  btn: dt,
  sm: ut,
  md: _t,
  lg: ft,
  leading: mt,
  trailing: ht,
  icon: pt,
  primary: bt,
  hero: yt,
  secondary: gt,
  panel: vt,
  ghost: wt,
  loading: kt,
  notReady: xt,
  disabled: St
};
function Et({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: l,
  loading: a = !1,
  disabled: i = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: f,
  target: h,
  rel: u,
  onClick: y,
  type: _ = "button",
  className: w
}) {
  const m = l != null || a, v = c && !i, p = [
    D.btn,
    D[e],
    D[t],
    n === "panel" && D.panel,
    s != null && D.leading,
    m && D.trailing,
    a && D.loading,
    i && D.disabled,
    v && !a && D.notReady,
    w ?? ""
  ].filter(Boolean).join(" "), b = (L) => {
    if (a || i) {
      L.preventDefault();
      return;
    }
    if (c) {
      L.preventDefault(), d?.();
      return;
    }
    y?.();
  }, S = /* @__PURE__ */ k(re, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    m ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Ae, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: p,
      href: i ? void 0 : f,
      target: h,
      rel: u,
      "aria-disabled": i || v ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: i ? -1 : void 0,
      onClick: b,
      children: S
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: _,
      className: p,
      disabled: i,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: b,
      children: S
    }
  );
}
const Nt = "_button_2bqdl_4", Ct = "_circle_2bqdl_22", Lt = "_sm_2bqdl_36", jt = "_md_2bqdl_52", $t = "_lg_2bqdl_57", Bt = "_icon_2bqdl_62", Mt = "_label_2bqdl_87", It = "_primary_2bqdl_91", Rt = "_hero_2bqdl_96", Ft = "_secondary_2bqdl_106", Tt = "_panel_2bqdl_111", Ht = "_ghost_2bqdl_116", qt = "_loading_2bqdl_121", At = "_notReady_2bqdl_126", Dt = "_disabled_2bqdl_131", W = {
  button: Nt,
  circle: Ct,
  sm: Lt,
  md: jt,
  lg: $t,
  icon: Bt,
  label: Mt,
  primary: It,
  hero: Rt,
  secondary: Ft,
  panel: Tt,
  ghost: Ht,
  loading: qt,
  notReady: At,
  disabled: Dt
}, ve = be(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: l,
  "aria-label": a,
  loading: i = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: f,
  onClick: h,
  type: u = "button",
  className: y
}, _) {
  const w = d && !c, m = [
    W.button,
    W[t],
    W[n],
    o === "panel" && W.panel,
    i && W.loading,
    c && W.disabled,
    w && !i && W.notReady,
    y ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: _,
      type: u,
      className: m,
      onClick: (p) => {
        if (i || c) {
          p.preventDefault();
          return;
        }
        if (d) {
          p.preventDefault(), f?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": w ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: W.circle, children: /* @__PURE__ */ r("span", { className: W.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(Ae, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${W.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function Wt(e) {
  return `armada-text-${e}`;
}
const Ot = "_root_14vmn_3", zt = "_primary_14vmn_7", Pt = "_secondary_14vmn_11", Vt = "_muted_14vmn_15", je = {
  root: Ot,
  primary: zt,
  secondary: Pt,
  muted: Vt
};
function Cs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [Wt(e), je.root, je[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Ut = "_gem_11k5t_3", Zt = "_deep_11k5t_10", Xt = "_current_11k5t_17", Kt = "_auto_11k5t_24", Yt = "_wordmark_11k5t_31", $e = {
  gem: Ut,
  deep: Zt,
  current: Xt,
  auto: Kt,
  wordmark: Yt
}, Gt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Qt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Jt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${V().replace(/:/g, "")}-sunrise`, a = `url(#${l})`, i = [$e[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "svg",
    {
      className: i,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Gt.map((d) => /* @__PURE__ */ r("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Qt, className: $e.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ k("linearGradient", { id: l, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const De = "(hover: hover) and (pointer: fine)";
function en(e) {
  const t = window.matchMedia(De);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function tn() {
  return window.matchMedia(De).matches;
}
function nn() {
  return !0;
}
function on() {
  return ye(en, tn, nn);
}
const rn = "_wrapper_g3fmr_4", sn = "_tooltip_g3fmr_10", ln = "_enter_g3fmr_30", an = "_centered_g3fmr_47", cn = "_centeredText_g3fmr_58", dn = "_rich_g3fmr_69", un = "_title_g3fmr_77", _n = "_description_g3fmr_85", fn = "_bulletList_g3fmr_94", mn = "_bulletItem_g3fmr_103", hn = "_bulletDot_g3fmr_109", pn = "_bulletText_g3fmr_118", bn = "_action_g3fmr_126", yn = "_actionText_g3fmr_142", gn = "_tail_g3fmr_154", B = {
  wrapper: rn,
  tooltip: sn,
  enter: ln,
  centered: an,
  centeredText: cn,
  rich: dn,
  title: un,
  description: _n,
  bulletList: fn,
  bulletItem: mn,
  bulletDot: hn,
  bulletText: pn,
  action: bn,
  actionText: yn,
  tail: gn
}, he = 8;
function Ls(e) {
  const t = V(), n = E(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, a = on(), [i, c] = $(!1), d = l ? !!e.open : i, f = () => c(!0), h = () => c(!1), { refs: u, floatingStyles: y, isPositioned: _, placement: w } = Ke({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Ge(he), Qe({ padding: he }), Je({ padding: he })],
    whileElementsMounted: Ye
  });
  R(() => {
    if (l || a || !d) return;
    function b(S) {
      const L = n.current;
      L && (S.target instanceof Node && L.contains(S.target) || c(!1));
    }
    return document.addEventListener("pointerdown", b), () => document.removeEventListener("pointerdown", b);
  }, [l, a, d]);
  const [m, v = "center"] = w.split("-"), p = (b) => {
    b.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: B.wrapper,
      onMouseEnter: !l && a ? f : void 0,
      onMouseLeave: !l && a ? h : void 0,
      onClick: !l && !a ? () => c((b) => !b) : void 0,
      onFocus: !l && a && !o ? f : void 0,
      onBlur: !l && a && !o ? h : void 0,
      onFocusCapture: !l && a && o ? f : void 0,
      onBlurCapture: !l && a && o ? h : void 0,
      onKeyDown: o ? void 0 : p,
      ref: (b) => {
        n.current = b;
        const S = b?.querySelector("[data-tooltip-anchor]");
        u.setReference(S ?? b);
      },
      children: [
        vn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ k(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...y, visibility: _ ? "visible" : "hidden" },
            className: [
              B.tooltip,
              B.tail,
              _ && B.enter,
              e.variant === "centered" && B.centered,
              e.variant === "rich" && B.rich,
              e.variant === "action" && B.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": m,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: B.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: B.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(re, { children: [
                /* @__PURE__ */ r("p", { className: B.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: B.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: B.bulletList, children: e.bullets.map((b, S) => /* @__PURE__ */ k("li", { className: B.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: B.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: B.bulletText, children: b })
                ] }, S)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function vn(e, t) {
  if (!Ze(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Xe(n, { "aria-describedby": o || void 0 });
}
function wn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ q.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ q.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ q.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const kn = /* @__PURE__ */ q.forwardRef(wn);
function xn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ q.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ q.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ q.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Sn = /* @__PURE__ */ q.forwardRef(xn);
function En({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ q.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ q.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ q.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const me = /* @__PURE__ */ q.forwardRef(En), Nn = "_clear_1qww1_3", Cn = "_hidden_1qww1_22", Ln = "_wash_1qww1_28", jn = "_panel_1qww1_33", $n = "_icon_1qww1_48", ee = {
  clear: Nn,
  hidden: Cn,
  wash: Ln,
  panel: jn,
  icon: $n
};
function Bn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: l,
  className: a,
  disabled: i,
  ...c
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...c,
      type: "button",
      className: [
        ee.clear,
        e === "panel" ? ee.panel : ee.wash,
        n ? ee.hidden : "",
        a
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || i,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), l?.(d);
      },
      children: /* @__PURE__ */ r(me, { className: ee.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Mn = "_field_x0w5g_3", In = "_input_x0w5g_28", Rn = "_slot_x0w5g_35", Fn = "_label_x0w5g_36", Tn = "_labelled_x0w5g_42", Hn = "_sizeMd_x0w5g_46", qn = "_sizeLg_x0w5g_51", An = "_insetEnd_x0w5g_58", Dn = "_surfaceWash_x0w5g_70", Wn = "_surfacePanel_x0w5g_74", On = "_inputUi_x0w5g_115", zn = "_inputMono_x0w5g_122", Pn = "_control_x0w5g_162", Vn = "_floating_x0w5g_183", M = {
  field: Mn,
  input: In,
  slot: Rn,
  label: Fn,
  labelled: Tn,
  sizeMd: Hn,
  sizeLg: qn,
  insetEnd: An,
  surfaceWash: Dn,
  surfacePanel: Wn,
  inputUi: On,
  inputMono: zn,
  control: Pn,
  floating: Vn
}, Un = {
  wash: M.surfaceWash,
  panel: M.surfacePanel
}, js = be(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: l,
  clearable: a = !1,
  clearAriaLabel: i = "Clear",
  onClear: c,
  className: d,
  id: f,
  type: h = "text",
  value: u,
  defaultValue: y,
  label: _,
  onInput: w,
  disabled: m,
  "aria-label": v,
  ...p
}, b) {
  const S = V(), L = f ?? (_ ? S : void 0), U = String(u ?? "").length > 0, [g, j] = $(
    () => String(y ?? "").length > 0
  ), I = u !== void 0 ? U : g, F = /* @__PURE__ */ r(
    "input",
    {
      ...p,
      ref: b,
      id: L,
      type: h,
      value: u,
      defaultValue: y,
      disabled: m,
      "aria-label": _ ? void 0 : v,
      onInput: (H) => {
        u === void 0 && j(H.currentTarget.value.length > 0), w?.(H);
      },
      className: [M.input, o === "mono" ? M.inputMono : M.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k(
    "span",
    {
      className: [
        M.field,
        t === "lg" ? M.sizeLg : M.sizeMd,
        Un[n],
        _ ? M.labelled : "",
        _ && I ? M.floating : "",
        a && !m || l ? M.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: M.slot, "aria-hidden": !0, children: s }) : null,
        _ ? /* @__PURE__ */ k("span", { className: M.control, children: [
          F,
          /* @__PURE__ */ r("label", { className: M.label, htmlFor: L, children: _ })
        ] }) : F,
        a && !m ? /* @__PURE__ */ r(Bn, { surface: n, label: i, hidden: !U, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: M.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), Zn = "_root_k3c5z_3", Xn = "_input_k3c5z_10", Kn = "_surfaceWash_k3c5z_27", Yn = "_surfacePanel_k3c5z_31", Gn = "_count_k3c5z_71", te = {
  root: Zn,
  input: Xn,
  surfaceWash: Kn,
  surfacePanel: Yn,
  count: Gn
};
function $s({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: l,
  "aria-describedby": a,
  ...i
}) {
  const c = V(), d = o ?? c, f = V(), h = String(l ?? "").length, u = t && s != null, y = [a, u ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [te.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...i,
        id: d,
        value: l,
        maxLength: s,
        "aria-describedby": y,
        className: [te.input, e === "panel" ? te.surfacePanel : te.surfaceWash].join(" ")
      }
    ),
    u ? /* @__PURE__ */ k("p", { id: f, className: te.count, children: [
      h,
      "/",
      s
    ] }) : null
  ] });
}
const Qn = "_root_dxxim_3", Jn = "_rootFullWidth_dxxim_13", eo = "_key_dxxim_17", to = "_keyBackspace_dxxim_54", no = "_backspaceIcon_dxxim_58", ne = {
  root: Qn,
  rootFullWidth: Jn,
  key: eo,
  keyBackspace: to,
  backspaceIcon: no
}, oo = [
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
function Bs({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ne.root, n && ne.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: oo.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [ne.key, l && ne.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(Sn, { className: ne.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function Y(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const l of t) {
    if (l >= "0" && l <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += l;
      continue;
    }
    l === "." && !o && (o = !0, n += l);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function ro(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function so(e, t) {
  const n = ro(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const l = e.split(",").length - 1, a = e.slice(o + 1).replace(/\D/g, "").length;
  return l === 1 && a !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function lo(e, t) {
  return Y(so(e, t));
}
function ao(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function io(e, t) {
  return /^\d$/.test(t) ? Y(`${e}${t}`) : Y(e);
}
function co(e) {
  return e ? e.includes(".") ? Y(e) : Y(`${e}.`) : "0.";
}
function uo(e) {
  return e ? Y(e.slice(0, -1)) : "";
}
function Ms(e, t) {
  return t === "backspace" ? uo(e) : t === "." ? co(e) : io(e, t);
}
function _o(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const fo = 479, We = `(max-width: ${fo}px)`;
function mo(e) {
  const t = window.matchMedia(We);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function ho() {
  return window.matchMedia(We).matches;
}
function po() {
  return !1;
}
function bo() {
  return ye(mo, ho, po);
}
function yo(e = typeof window > "u" ? "" : window.location.search) {
  const t = bo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function go() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Is() {
  const [e, t] = $(!1), n = _e(() => {
    go() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = _e((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const vo = "_root_4e6qr_3", wo = "_keypad_4e6qr_10", ko = "_field_4e6qr_16", xo = "_measure_4e6qr_31", So = "_display_4e6qr_44", Eo = "_input_4e6qr_45", No = "_fieldHasValue_4e6qr_70", Co = "_displayActive_4e6qr_74", Lo = "_displayError_4e6qr_79", jo = "_inputInert_4e6qr_100", $o = "_caret_4e6qr_104", Bo = "_caretError_4e6qr_123", Mo = "_describedBy_4e6qr_144", T = {
  root: vo,
  keypad: wo,
  field: ko,
  measure: xo,
  display: So,
  input: Eo,
  fieldHasValue: No,
  displayActive: Co,
  displayError: Lo,
  inputInert: jo,
  caret: $o,
  caretError: Bo,
  describedBy: Mo
};
function Io(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Be = 2, Ro = 2;
function Fo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, i = document.createElement("canvas").getContext("2d");
  if (!i) return n ? 0 : -4;
  i.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const h = e.value.slice(t) || "0", u = i.measureText(h);
    return c - u.actualBoundingBoxLeft - Be - Ro;
  }
  const d = i.measureText(n);
  return c + d.actualBoundingBoxRight + Be;
}
function Me(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Rs = be(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: l = "auto",
  focusOnOpen: a = !0,
  inputRef: i,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: f
}, h) {
  const u = yo(), _ = (l === "auto" ? u : l) === "keypad", w = V(), m = E(null), v = E(null), p = E(null), [b, S] = $(!1), [L, U] = $(0), [g, j] = $(null), I = ao(t), F = _o(t), H = !!s, A = _e(
    (N) => {
      m.current = N, Me(h, N), Me(i, N);
    },
    [h, i]
  ), G = E(!1);
  R(() => {
    if (G.current) return;
    if (!a || _) {
      G.current = !0;
      return;
    }
    const N = window.setTimeout(() => {
      G.current = !0;
      const O = m.current;
      O?.focus({ preventScroll: !0 }), O && document.activeElement === O && S(!0);
    }, 0);
    return () => window.clearTimeout(N);
  }, [a, _]);
  const Q = _e(() => {
    const N = m.current;
    if (!N) return;
    const O = Fo(N);
    U((J) => Math.abs(J - O) < 0.5 ? J : O);
  }, []);
  return R(() => {
    if (!b) return;
    const N = () => {
      document.activeElement === m.current && Q();
    };
    return document.addEventListener("selectionchange", N), () => document.removeEventListener("selectionchange", N);
  }, [b, Q]), se(() => {
    b && Q();
  }, [b, I, g, Q]), se(() => {
    const N = v.current, O = p.current;
    if (!N || !O) return;
    const J = () => {
      const le = getComputedStyle(N), ze = (parseFloat(le.paddingLeft) || 0) + (parseFloat(le.paddingRight) || 0), Pe = N.clientWidth - ze, Ve = Number(le.getPropertyValue("--semantic-component-amount-font-size")) || Number(le.getPropertyValue("--primitives-fontSize-4xl")), Ce = Io(O.scrollWidth, Pe, Ve);
      j((Le) => Le === Ce ? Le : Ce);
    };
    J();
    const Ne = new ResizeObserver(J);
    return Ne.observe(N), () => Ne.disconnect();
  }, [I]), /* @__PURE__ */ k(
    "div",
    {
      ref: v,
      className: [T.root, _ ? T.keypad : "", c ? qe.shake : "", f].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [T.field, F ? T.fieldHasValue : ""].filter(Boolean).join(" "),
            style: g === null ? void 0 : { "--amount-font-size": String(g) },
            children: [
              /* @__PURE__ */ r("span", { ref: p, className: T.measure, "aria-hidden": !0, children: I || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [T.display, F ? T.displayActive : "", H ? T.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: F ? I : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: A,
                  type: "text",
                  inputMode: _ ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [T.input, _ ? T.inputInert : ""].filter(Boolean).join(" "),
                  value: I,
                  onChange: (N) => n(lo(N.target.value, I)),
                  "aria-label": o,
                  "aria-invalid": H || void 0,
                  "aria-describedby": H ? w : void 0,
                  readOnly: _,
                  tabIndex: _ ? -1 : void 0,
                  onFocus: () => {
                    S(!0), Q();
                  },
                  onBlur: () => S(!1)
                }
              ),
              b && !_ ? /* @__PURE__ */ r(
                "span",
                {
                  className: [T.caret, H ? T.caretError : ""].filter(Boolean).join(" "),
                  style: { left: L },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        H ? /* @__PURE__ */ r("span", { id: w, className: T.describedBy, children: s }) : null
      ]
    }
  );
}), To = "_container_1w8ub_3", Ho = "_headerRow_1w8ub_10", qo = "_stepName_1w8ub_16", Ao = "_stepCount_1w8ub_25", Do = "_progressBar_1w8ub_34", Wo = "_segment_1w8ub_40", Oo = "_active_1w8ub_47", zo = "_error_1w8ub_51", Po = "_confirmed_1w8ub_55", z = {
  container: To,
  headerRow: Ho,
  stepName: qo,
  stepCount: Ao,
  progressBar: Do,
  segment: Wo,
  active: Oo,
  error: zo,
  confirmed: Po
};
function Vo({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const l = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ k("div", { className: z.container, children: [
    /* @__PURE__ */ k("div", { className: z.headerRow, children: [
      /* @__PURE__ */ r("span", { className: z.stepName, children: l }),
      s ? null : /* @__PURE__ */ r("span", { className: z.stepCount, children: a })
    ] }),
    /* @__PURE__ */ r("div", { className: z.progressBar, children: e.map((i, c) => {
      const d = c < t, f = [
        z.segment,
        n === "confirmed" && z.confirmed,
        n === "error" && d && z.error,
        n === "default" && d && z.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: f }, c);
    }) })
  ] });
}
const Uo = "_srOnly_1kuax_3", Zo = {
  srOnly: Uo
}, Xo = 220, Ko = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Yo = "_shell_1blb6_3", Go = "_shellSimple_1blb6_20", Qo = "_shellImmersive_1blb6_29", Jo = "_headerImmersive_1blb6_34", er = "_headerSideSlot_1blb6_42", tr = "_back_1blb6_43", nr = "_headerCenter_1blb6_44", or = "_close_1blb6_48", rr = "_contentImmersive_1blb6_54", sr = "_contentExit_1blb6_60", lr = "_stepBodyEnter_1blb6_67", ar = "_actionRowEnter_1blb6_68", ir = "_headerExit_1blb6_74", cr = "_header_1blb6_34", dr = "_headerSimple_1blb6_116", ur = "_headerTitle_1blb6_138", _r = "_backIcon_1blb6_186", fr = "_headerNoSteps_1blb6_232", mr = "_logoSlot_1blb6_236", hr = "_logo_1blb6_236", pr = "_stepsWrap_1blb6_247", br = "_content_1blb6_54", yr = "_contentSimple_1blb6_263", gr = "_stepShell_1blb6_282", vr = "_stepShellFollowup_1blb6_290", wr = "_stepShellExit_1blb6_294", x = {
  shell: Yo,
  shellSimple: Go,
  shellImmersive: Qo,
  headerImmersive: Jo,
  headerSideSlot: er,
  back: tr,
  headerCenter: nr,
  close: or,
  contentImmersive: rr,
  contentExit: sr,
  stepBodyEnter: lr,
  actionRowEnter: ar,
  headerExit: ir,
  header: cr,
  headerSimple: dr,
  headerTitle: ur,
  backIcon: _r,
  headerNoSteps: fr,
  logoSlot: mr,
  logo: hr,
  stepsWrap: pr,
  content: br,
  contentSimple: yr,
  stepShell: gr,
  stepShellFollowup: vr,
  stepShellExit: wr
}, Fs = x.actionRowEnter, Ts = x.stepBodyEnter;
function kr({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: l = !1,
  chrome: a = "default",
  surface: i = "default",
  headerCenter: c,
  onBack: d,
  exiting: f = !1,
  onClose: h,
  closeButtonRef: u,
  children: y
}) {
  const _ = E(null), w = u ?? _, m = a === "simple", v = i === "immersive", p = [
    x.header,
    (l || m) && x.headerNoSteps,
    m && x.headerSimple,
    v && x.headerImmersive,
    f && x.headerExit
  ].filter(Boolean).join(" "), b = [
    x.shell,
    m && x.shellSimple,
    v && x.shellImmersive
  ].filter(Boolean).join(" "), S = [
    x.content,
    m && x.contentSimple,
    v && x.contentImmersive,
    f && x.contentExit
  ].filter(Boolean).join(" "), L = /* @__PURE__ */ r(
    ve,
    {
      ref: w,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? x.close : void 0,
      icon: /* @__PURE__ */ r(me, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ k("div", { className: b, style: f ? Ko : void 0, children: [
    /* @__PURE__ */ r("header", { className: p, children: m ? /* @__PURE__ */ k(re, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: x.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(kn, { className: x.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: x.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: x.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: v ? Zo.srOnly : x.headerTitle, children: o }),
      L
    ] }) : /* @__PURE__ */ k(re, { children: [
      /* @__PURE__ */ r("div", { className: x.logoSlot, children: /* @__PURE__ */ r(Jt, { variant: "mark", tone: "auto", className: x.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: x.stepsWrap, children: /* @__PURE__ */ r(
        Vo,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      L
    ] }) }),
    /* @__PURE__ */ r("div", { className: S, children: y })
  ] });
}
function xr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = E(t);
  o.current = t;
  const s = E(e), l = E(e), a = E("idle"), i = E(null), [c, d] = $(e), [f, h] = $(t), [u, y] = $("idle"), [_, w] = $(!1);
  function m(p) {
    s.current = p, l.current = p, a.current = "idle", d(p), h(o.current), y("idle");
  }
  se(() => {
    if (n || xr()) {
      i.current != null && (window.clearTimeout(i.current), i.current = null), e !== s.current && w(!0), m(e);
      return;
    }
    e !== s.current && (l.current = e, a.current !== "exit" && (a.current = "exit", y("exit"), i.current = window.setTimeout(() => {
      i.current = null, w(!0), m(l.current);
    }, Xo)));
  }, [e, n]), se(() => {
    u === "idle" && e === c && h(t);
  }, [t, u, e, c]), R(
    () => () => {
      i.current != null && window.clearTimeout(i.current);
    },
    []
  );
  const v = [
    x.stepShell,
    u === "exit" ? x.stepShellExit : "",
    _ && u !== "exit" ? x.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: v,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: f
    }
  );
}
let oe = 0, de = null;
function Er() {
  if (oe += 1, oe > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  de = {
    scrollY: n,
    bodyOverflow: e.style.overflow,
    bodyPosition: e.style.position,
    bodyTop: e.style.top,
    bodyLeft: e.style.left,
    bodyRight: e.style.right,
    bodyWidth: e.style.width,
    htmlOverflow: t.style.overflow
  }, e.style.overflow = "hidden", e.style.position = "fixed", e.style.top = `-${n}px`, e.style.left = "0", e.style.right = "0", e.style.width = "100%", t.style.overflow = "hidden";
}
function Nr() {
  if (oe = Math.max(0, oe - 1), oe > 0 || de === null) return;
  const { body: e, documentElement: t } = document, n = de;
  de = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function we(e) {
  R(() => {
    if (e)
      return Er(), Nr;
  }, [e]);
}
const K = [];
let fe = !1;
function Oe(e) {
  if (e.key !== "Escape") return;
  const t = K[K.length - 1];
  t && (e.preventDefault(), t());
}
function Cr() {
  fe || (fe = !0, document.addEventListener("keydown", Oe));
}
function Lr() {
  K.length === 0 && fe && (document.removeEventListener("keydown", Oe), fe = !1);
}
function ke(e, t = !0) {
  const n = E(e);
  n.current = e, R(() => {
    if (!t) return;
    const o = () => n.current();
    return K.push(o), Cr(), () => {
      const s = K.indexOf(o);
      s >= 0 && K.splice(s, 1), Lr();
    };
  }, [t]);
}
const jr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function $r(e) {
  return Array.from(e.querySelectorAll(jr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function xe(e, t = !0) {
  R(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const l = $r(e.current);
      if (l.length === 0) {
        s.preventDefault();
        return;
      }
      const a = l[0], i = l[l.length - 1], c = document.activeElement, d = c === e.current;
      if (s.shiftKey) {
        (d || c === a || !e.current.contains(c)) && (s.preventDefault(), i?.focus());
        return;
      }
      (d || c === i) && (s.preventDefault(), a?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let ue = 0;
const pe = /* @__PURE__ */ new Set();
function Br(e) {
  return pe.add(e), () => pe.delete(e);
}
function Ie() {
  return ue;
}
function Re() {
  pe.forEach((e) => e());
}
function Hs() {
  return ue += 1, Re(), () => {
    ue = Math.max(0, ue - 1), Re();
  };
}
function Se() {
  return ye(Br, Ie, Ie);
}
function Ee(e) {
  const t = E(null);
  R(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Mr = "_overlay_1mqtf_3", Ir = "_overlaySkipEnter_1mqtf_25", Rr = "_overlayExiting_1mqtf_30", Fr = "_dialog_1mqtf_43", ae = {
  overlay: Mr,
  overlaySkipEnter: Ir,
  overlayExiting: Rr,
  dialog: Fr
};
function Tr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const a = E(null), i = Se(), c = i === 0;
  we(!0), Ee(!0), ke(n, !t), xe(a, c && !t), R(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ae.overlay,
    s && ae.overlaySkipEnter,
    t && ae.overlayExiting
  ].filter(Boolean).join(" ");
  return ge(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": i > 0 ? !0 : void 0,
        className: ae.dialog,
        tabIndex: -1,
        children: l
      }
    ) }),
    document.body
  );
}
const Hr = "_root_r2z1w_4", qr = "_slot_r2z1w_11", Ar = "_rootStack_r2z1w_18", ie = {
  root: Hr,
  slot: qr,
  rootStack: Ar
};
function ce({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    Et,
    {
      variant: e.variant ?? t,
      size: "md",
      label: e.label,
      trailingIcon: e.trailingIcon,
      disabled: e.disabled,
      loading: e.loading,
      notReady: e.notReady,
      onNotReadyClick: e.onNotReadyClick,
      onClick: e.onClick,
      type: e.type ?? "button"
    }
  );
}
function qs({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ie.root, o === "stack" && ie.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: s, children: [
    /* @__PURE__ */ r(ce, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(ce, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ie.slot, children: /* @__PURE__ */ r(ce, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ie.slot, children: /* @__PURE__ */ r(ce, { action: e, fallback: "primary" }) })
  ] });
}
const Dr = "_stepColumn_1wf9x_4", Wr = "_stepColumnFill_1wf9x_13", Fe = {
  stepColumn: Dr,
  stepColumnFill: Wr
};
function As({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: s,
  status: l = "default",
  hideSteps: a = !1,
  exiting: i = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: f,
  onBack: h,
  fill: u = !1,
  children: y
}) {
  if (!e && !i) return null;
  const _ = [Fe.stepColumn, u && Fe.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Tr, { label: n, exiting: i, onClose: t, children: /* @__PURE__ */ r(
    kr,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: a,
      exiting: i,
      chrome: d,
      headerCenter: f,
      onBack: h,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(Sr, { stepKey: c, skipExit: i, children: /* @__PURE__ */ r("div", { className: _, children: y }) }) : /* @__PURE__ */ r("div", { className: _, children: y })
    }
  ) });
}
const Or = "_scrim_wkdda_3", zr = "_scrimExit_wkdda_13", Pr = "_panel_wkdda_17", Vr = "_panelExit_wkdda_40", Ur = "_header_wkdda_44", Zr = "_title_wkdda_56", Xr = "_body_wkdda_70", Z = {
  scrim: Or,
  scrimExit: zr,
  panel: Pr,
  panelExit: Vr,
  header: Ur,
  title: Zr,
  body: Xr
}, Te = 240;
function Kr() {
  return typeof window > "u" ? Te : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Te;
}
function Ds({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: l,
  bodyClassName: a,
  children: i
}) {
  const c = V(), d = E(null), [f, h] = $(e), [u, y] = $(!1), _ = Se(), w = _ === 0;
  if (we(e || u), Ee(f), ke(t, f && !u), xe(d, f && w), R(() => {
    if (e) {
      h(!0), y(!1);
      return;
    }
    if (!f) return;
    const v = Kr();
    if (v === 0) {
      h(!1), y(!1);
      return;
    }
    y(!0);
    const p = window.setTimeout(() => {
      h(!1), y(!1);
    }, v);
    return () => window.clearTimeout(p);
  }, [e, f]), R(() => {
    !f || u || !e || !w || d.current?.focus({ preventScroll: !0 });
  }, [f, u, e, w]), !f) return null;
  const m = [Z.panel, s, u && Z.panelExit].filter(Boolean).join(" ");
  return ge(
    /* @__PURE__ */ r(
      "div",
      {
        className: [Z.scrim, u && Z.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": _ > 0 ? !0 : void 0,
            className: m,
            tabIndex: -1,
            ref: d,
            onClick: (v) => v.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ k("div", { className: [Z.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: c, className: Z.title, children: n }),
                /* @__PURE__ */ r(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(me, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [Z.body, a].filter(Boolean).join(" "), children: i })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Yr = "_scrim_8iwa4_3", Gr = "_scrimExit_8iwa4_17", Qr = "_sheet_8iwa4_21", Jr = "_sheetExit_8iwa4_41", es = "_handleRow_8iwa4_45", ts = "_handle_8iwa4_45", ns = "_header_8iwa4_59", os = "_title_8iwa4_69", rs = "_body_8iwa4_83", P = {
  scrim: Yr,
  scrimExit: Gr,
  sheet: Qr,
  sheetExit: Jr,
  handleRow: es,
  handle: ts,
  header: ns,
  title: os,
  body: rs
}, He = 320;
function ss() {
  return typeof window > "u" ? He : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : He;
}
function Ws({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: s,
  showClose: l = !0,
  sheetClassName: a,
  headerClassName: i,
  bodyClassName: c,
  children: d
}) {
  const f = V(), h = E(null), [u, y] = $(e), [_, w] = $(!1), m = E(n);
  m.current = n;
  const v = Se(), p = v === 0;
  if (we(e || _), Ee(u), ke(t, u && !_), xe(h, u && p), R(() => {
    if (e) {
      y(!0), w(!1);
      return;
    }
    if (!u) return;
    const S = ss();
    if (S === 0) {
      y(!1), w(!1), m.current?.();
      return;
    }
    w(!0);
    const L = window.setTimeout(() => {
      y(!1), w(!1), m.current?.();
    }, S);
    return () => window.clearTimeout(L);
  }, [e, u]), R(() => {
    !u || _ || !e || !p || h.current?.focus({ preventScroll: !0 });
  }, [u, _, e, p]), !u) return null;
  const b = [P.sheet, a, _ && P.sheetExit].filter(Boolean).join(" ");
  return ge(
    /* @__PURE__ */ r(
      "div",
      {
        className: [P.scrim, _ && P.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? f : void 0,
            "aria-label": o ? void 0 : s,
            "aria-hidden": v > 0 ? !0 : void 0,
            className: b,
            tabIndex: -1,
            ref: h,
            onClick: (S) => S.stopPropagation(),
            children: [
              /* @__PURE__ */ r("div", { className: P.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: P.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [P.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: f, className: P.title, children: o }),
                l ? /* @__PURE__ */ r(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(me, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [P.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const ls = "_track_jqtfc_4", as = "_trackFrost_jqtfc_14", is = "_trackRaised_jqtfc_18", cs = "_trackSm_jqtfc_22", ds = "_trackMd_jqtfc_27", us = "_trackScroll_jqtfc_31", _s = "_scroller_jqtfc_37", fs = "_scrollerFadeEnd_jqtfc_48", ms = "_scrollerFadeStart_jqtfc_49", hs = "_scrollerFadeBoth_jqtfc_50", ps = "_scrollRow_jqtfc_101", bs = "_indicator_jqtfc_108", ys = "_indicatorScroll_jqtfc_120", gs = "_tab_jqtfc_135", vs = "_tabScroll_jqtfc_155", ws = "_tabSm_jqtfc_160", ks = "_tabMd_jqtfc_170", C = {
  track: ls,
  trackFrost: as,
  trackRaised: is,
  trackSm: cs,
  trackMd: ds,
  trackScroll: us,
  scroller: _s,
  scrollerFadeEnd: fs,
  scrollerFadeStart: ms,
  scrollerFadeBoth: hs,
  scrollRow: ps,
  indicator: bs,
  indicatorScroll: ys,
  tab: gs,
  tabScroll: vs,
  tabSm: ws,
  tabMd: ks
};
function Os({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  layout: s = "equal",
  surface: l = "frost",
  "aria-label": a,
  className: i
}) {
  const c = E(null), d = E(null), f = E(null), h = E([]), [u, y] = $({ left: 0, width: 0 }), [_, w] = $({ start: !1, end: !1 }), m = Math.max(
    0,
    e.findIndex((g) => g.id === t)
  ), v = Math.max(e.length, 1), p = s === "scroll";
  se(() => {
    if (!p) return;
    function g() {
      const A = h.current[m];
      A && y({ left: A.offsetLeft, width: A.offsetWidth });
    }
    function j() {
      const A = d.current;
      if (!A) return;
      const G = A.scrollWidth - A.clientWidth;
      w({
        start: A.scrollLeft > 1,
        end: G - A.scrollLeft > 1
      });
    }
    g(), j();
    const I = f.current, F = d.current;
    if (!I || !F || typeof ResizeObserver > "u") return;
    const H = new ResizeObserver(() => {
      g(), j();
    });
    return H.observe(I), H.observe(F), F.addEventListener("scroll", j, { passive: !0 }), () => {
      H.disconnect(), F.removeEventListener("scroll", j);
    };
  }, [p, e, m, o]), R(() => {
    const g = c.current, j = h.current[m];
    !g || !j || g.contains(document.activeElement) && (j.focus(), p && j.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [p, m]);
  function b(g) {
    const j = e[g];
    j && n(j.id);
  }
  function S(g) {
    if (e.length !== 0) {
      if (g.key === "ArrowRight" || g.key === "ArrowDown") {
        g.preventDefault(), b((m + 1) % e.length);
        return;
      }
      if (g.key === "ArrowLeft" || g.key === "ArrowUp") {
        g.preventDefault(), b((m - 1 + e.length) % e.length);
        return;
      }
      if (g.key === "Home") {
        g.preventDefault(), b(0);
        return;
      }
      g.key === "End" && (g.preventDefault(), b(e.length - 1));
    }
  }
  const L = [
    C.track,
    l === "raised" ? C.trackRaised : C.trackFrost,
    p ? C.trackScroll : o === "sm" ? C.trackSm : C.trackMd,
    i
  ].filter(Boolean).join(" "), U = e.map((g, j) => {
    const I = g.id === t;
    return /* @__PURE__ */ r(
      "button",
      {
        ref: (F) => {
          h.current[j] = F;
        },
        type: "button",
        role: "tab",
        "aria-selected": I,
        tabIndex: I ? 0 : -1,
        className: [
          C.tab,
          o === "sm" ? C.tabSm : C.tabMd,
          p && C.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(g.id),
        children: g.label
      },
      g.id
    );
  });
  return /* @__PURE__ */ r(
    "div",
    {
      ref: c,
      className: L,
      role: "tablist",
      "aria-label": a,
      onKeyDown: S,
      style: { "--segment-count": v },
      children: p ? /* @__PURE__ */ r(
        "div",
        {
          ref: d,
          className: [
            C.scroller,
            _.start && _.end && C.scrollerFadeBoth,
            _.start && !_.end && C.scrollerFadeStart,
            !_.start && _.end && C.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ k("div", { ref: f, className: C.scrollRow, children: [
            /* @__PURE__ */ r(
              "span",
              {
                className: [C.indicator, C.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${u.left}px)`,
                  width: u.width
                },
                "aria-hidden": !0
              }
            ),
            U
          ] })
        }
      ) : /* @__PURE__ */ k(re, { children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: C.indicator,
            style: { transform: `translateX(${m * 100}%)` },
            "aria-hidden": !0
          }
        ),
        U
      ] })
    }
  );
}
const zs = qe.shake;
export {
  Rs as AmountInput,
  Jt as ArmadaLogo,
  He as BOTTOM_SHEET_EXIT_MS,
  Ws as BottomSheet,
  Et as Button,
  Bn as ClearButton,
  qs as FlowFooter,
  Tr as FlowModalOverlay,
  As as FlowShell,
  ve as IconButton,
  fo as MOBILE_LAYOUT_MAX_WIDTH_PX,
  We as MOBILE_LAYOUT_QUERY,
  kr as ModalShell,
  Sr as ModalStepSwitch,
  Bs as NumericKeypad,
  Te as SIDE_PANEL_EXIT_MS,
  Os as SegmentedControl,
  Ds as SidePanel,
  Ae as Spinner,
  Vo as Steps,
  Cs as Text,
  $s as TextArea,
  js as TextField,
  Ls as Tooltip,
  uo as applyKeypadBackspace,
  co as applyKeypadDecimal,
  io as applyKeypadDigit,
  Ms as applyKeypadKey,
  ss as bottomSheetExitMs,
  ao as formatAmountInputDisplay,
  _o as hasActiveAmount,
  zs as incompleteCtaShakeClass,
  Fs as modalActionRowEnter,
  Ts as modalStepBodyEnter,
  Hs as registerNestedDialog,
  lo as sanitizeAmountEdit,
  Y as sanitizeAmountInput,
  Kr as sidePanelExitMs,
  yo as useAmountEntryMode,
  we as useBodyScrollLock,
  ke as useEscapeKey,
  xe as useFocusTrap,
  bo as useMobileLayout,
  Se as useNestedDialogCount,
  Is as useNudgeShake,
  Ee as useRestoreFocus
};
