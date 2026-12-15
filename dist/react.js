import { jsx as r, jsxs as v, Fragment as le } from "react/jsx-runtime";
import * as j from "react";
import { useMemo as qe, forwardRef as he, useId as O, useSyncExternalStore as pe, useRef as N, useState as L, useEffect as I, isValidElement as De, cloneElement as Oe, useCallback as ie, useLayoutEffect as ae } from "react";
import { useFloating as We, autoUpdate as Pe, offset as ze, flip as Ve, shift as Ue } from "@floating-ui/react";
import { createPortal as be } from "react-dom";
const Ze = "_shake_1hdv3_2", $e = {
  shake: Ze
}, Xe = "_spinner_1ijdj_3", Ke = "_ring_1ijdj_10", Ye = "_md_1ijdj_14", Ge = "_sm_1ijdj_24", Qe = "_lavender_1ijdj_34", Je = "_current_1ijdj_38", et = "_tick_1ijdj_42", tt = "_tickSweep_1ijdj_1", P = {
  spinner: Xe,
  ring: Ke,
  md: Ye,
  sm: Ge,
  lavender: Qe,
  current: Je,
  tick: et,
  tickSweep: tt,
  static: "_static_1ijdj_92"
}, nt = { sm: 12, md: 24 };
function je({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = nt[e], s = qe(() => Array.from({ length: o }, (i, a) => a), [o]), l = [P.spinner, P[e], P[t], n === "static" ? P.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: l,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: P.ring, children: s.map((i) => /* @__PURE__ */ r("span", { className: P.tick, style: { "--i": i } }, i)) })
    }
  );
}
const ot = "_btn_1gxj9_4", rt = "_sm_1gxj9_28", st = "_md_1gxj9_35", lt = "_lg_1gxj9_42", it = "_leading_1gxj9_49", at = "_trailing_1gxj9_52", ct = "_icon_1gxj9_56", dt = "_primary_1gxj9_80", ut = "_hero_1gxj9_85", _t = "_secondary_1gxj9_95", mt = "_panel_1gxj9_100", ft = "_ghost_1gxj9_105", ht = "_loading_1gxj9_110", pt = "_notReady_1gxj9_115", bt = "_disabled_1gxj9_120", M = {
  btn: ot,
  sm: rt,
  md: st,
  lg: lt,
  leading: it,
  trailing: at,
  icon: ct,
  primary: dt,
  hero: ut,
  secondary: _t,
  panel: mt,
  ghost: ft,
  loading: ht,
  notReady: pt,
  disabled: bt
};
function yt({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: l,
  loading: i = !1,
  disabled: a = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: f,
  target: m,
  rel: _,
  onClick: h,
  type: u = "button",
  className: x
}) {
  const p = l != null || i, g = c && !a, w = [
    M.btn,
    M[e],
    M[t],
    n === "panel" && M.panel,
    s != null && M.leading,
    p && M.trailing,
    i && M.loading,
    a && M.disabled,
    g && !i && M.notReady,
    x ?? ""
  ].filter(Boolean).join(" "), b = (B) => {
    if (i || a) {
      B.preventDefault();
      return;
    }
    if (c) {
      B.preventDefault(), d?.();
      return;
    }
    h?.();
  }, k = /* @__PURE__ */ v(le, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: M.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    p ? /* @__PURE__ */ r("span", { className: M.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(je, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: w,
      href: a ? void 0 : f,
      target: m,
      rel: _,
      "aria-disabled": a || g ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: b,
      children: k
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: u,
      className: w,
      disabled: a,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: b,
      children: k
    }
  );
}
const gt = "_button_2bqdl_4", vt = "_circle_2bqdl_22", wt = "_sm_2bqdl_36", xt = "_md_2bqdl_52", kt = "_lg_2bqdl_57", Et = "_icon_2bqdl_62", Nt = "_label_2bqdl_87", St = "_primary_2bqdl_91", Ct = "_hero_2bqdl_96", Lt = "_secondary_2bqdl_106", Bt = "_panel_2bqdl_111", $t = "_ghost_2bqdl_116", jt = "_loading_2bqdl_121", It = "_notReady_2bqdl_126", Mt = "_disabled_2bqdl_131", R = {
  button: gt,
  circle: vt,
  sm: wt,
  md: xt,
  lg: kt,
  icon: Et,
  label: Nt,
  primary: St,
  hero: Ct,
  secondary: Lt,
  panel: Bt,
  ghost: $t,
  loading: jt,
  notReady: It,
  disabled: Mt
}, Rt = he(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: l,
  "aria-label": i,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: f,
  onClick: m,
  type: _ = "button",
  className: h
}, u) {
  const x = d && !c, p = [
    R.button,
    R[t],
    R[n],
    o === "panel" && R.panel,
    a && R.loading,
    c && R.disabled,
    x && !a && R.notReady,
    h ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v(
    "button",
    {
      ref: u,
      type: _,
      className: p,
      onClick: (w) => {
        if (a || c) {
          w.preventDefault();
          return;
        }
        if (d) {
          w.preventDefault(), f?.();
          return;
        }
        m?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": x ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: R.circle, children: /* @__PURE__ */ r("span", { className: R.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(je, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${R.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function Tt(e) {
  return `armada-text-${e}`;
}
const Ht = "_root_14vmn_3", Ft = "_primary_14vmn_7", At = "_secondary_14vmn_11", qt = "_muted_14vmn_15", ke = {
  root: Ht,
  primary: Ft,
  secondary: At,
  muted: qt
};
function cs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [Tt(e), ke.root, ke[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Dt = "_gem_11k5t_3", Ot = "_deep_11k5t_10", Wt = "_current_11k5t_17", Pt = "_auto_11k5t_24", zt = "_wordmark_11k5t_31", Ee = {
  gem: Dt,
  deep: Ot,
  current: Wt,
  auto: Pt,
  wordmark: zt
}, Vt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ut = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Zt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${O().replace(/:/g, "")}-sunrise`, i = `url(#${l})`, a = [Ee[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ v(
    "svg",
    {
      className: a,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Vt.map((d) => /* @__PURE__ */ r("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Ut, className: Ee.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ v("linearGradient", { id: l, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ie = "(hover: hover) and (pointer: fine)";
function Xt(e) {
  const t = window.matchMedia(Ie);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Kt() {
  return window.matchMedia(Ie).matches;
}
function Yt() {
  return !0;
}
function Gt() {
  return pe(Xt, Kt, Yt);
}
const Qt = "_wrapper_g3fmr_4", Jt = "_tooltip_g3fmr_10", en = "_enter_g3fmr_30", tn = "_centered_g3fmr_47", nn = "_centeredText_g3fmr_58", on = "_rich_g3fmr_69", rn = "_title_g3fmr_77", sn = "_description_g3fmr_85", ln = "_bulletList_g3fmr_94", an = "_bulletItem_g3fmr_103", cn = "_bulletDot_g3fmr_109", dn = "_bulletText_g3fmr_118", un = "_action_g3fmr_126", _n = "_actionText_g3fmr_142", mn = "_tail_g3fmr_154", S = {
  wrapper: Qt,
  tooltip: Jt,
  enter: en,
  centered: tn,
  centeredText: nn,
  rich: on,
  title: rn,
  description: sn,
  bulletList: ln,
  bulletItem: an,
  bulletDot: cn,
  bulletText: dn,
  action: un,
  actionText: _n,
  tail: mn
}, me = 8;
function ds(e) {
  const t = O(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, i = Gt(), [a, c] = L(!1), d = l ? !!e.open : a, f = () => c(!0), m = () => c(!1), { refs: _, floatingStyles: h, isPositioned: u, placement: x } = We({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [ze(me), Ve({ padding: me }), Ue({ padding: me })],
    whileElementsMounted: Pe
  });
  I(() => {
    if (l || i || !d) return;
    function b(k) {
      const B = n.current;
      B && (k.target instanceof Node && B.contains(k.target) || c(!1));
    }
    return document.addEventListener("pointerdown", b), () => document.removeEventListener("pointerdown", b);
  }, [l, i, d]);
  const [p, g = "center"] = x.split("-"), w = (b) => {
    b.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ v(
    "div",
    {
      className: S.wrapper,
      onMouseEnter: !l && i ? f : void 0,
      onMouseLeave: !l && i ? m : void 0,
      onClick: !l && !i ? () => c((b) => !b) : void 0,
      onFocus: !l && i && !o ? f : void 0,
      onBlur: !l && i && !o ? m : void 0,
      onFocusCapture: !l && i && o ? f : void 0,
      onBlurCapture: !l && i && o ? m : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (b) => {
        n.current = b;
        const k = b?.querySelector("[data-tooltip-anchor]");
        _.setReference(k ?? b);
      },
      children: [
        fn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ v(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...h, visibility: u ? "visible" : "hidden" },
            className: [
              S.tooltip,
              S.tail,
              u && S.enter,
              e.variant === "centered" && S.centered,
              e.variant === "rich" && S.rich,
              e.variant === "action" && S.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": p,
            "data-align": g,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: S.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: S.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ v(le, { children: [
                /* @__PURE__ */ r("p", { className: S.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: S.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: S.bulletList, children: e.bullets.map((b, k) => /* @__PURE__ */ v("li", { className: S.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: S.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: S.bulletText, children: b })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function fn(e, t) {
  if (!De(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Oe(n, { "aria-describedby": o || void 0 });
}
function hn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ j.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ j.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ j.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const pn = /* @__PURE__ */ j.forwardRef(hn);
function bn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ j.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ j.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ j.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const yn = /* @__PURE__ */ j.forwardRef(bn);
function gn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ j.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ j.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ j.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const de = /* @__PURE__ */ j.forwardRef(gn), vn = "_clear_1qww1_3", wn = "_hidden_1qww1_22", xn = "_wash_1qww1_28", kn = "_panel_1qww1_33", En = "_icon_1qww1_48", K = {
  clear: vn,
  hidden: wn,
  wash: xn,
  panel: kn,
  icon: En
};
function Nn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: l,
  className: i,
  disabled: a,
  ...c
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...c,
      type: "button",
      className: [
        K.clear,
        e === "panel" ? K.panel : K.wash,
        n ? K.hidden : "",
        i
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || a,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), l?.(d);
      },
      children: /* @__PURE__ */ r(de, { className: K.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Sn = "_field_x0w5g_3", Cn = "_input_x0w5g_28", Ln = "_slot_x0w5g_35", Bn = "_label_x0w5g_36", $n = "_labelled_x0w5g_42", jn = "_sizeMd_x0w5g_46", In = "_sizeLg_x0w5g_51", Mn = "_insetEnd_x0w5g_58", Rn = "_surfaceWash_x0w5g_70", Tn = "_surfacePanel_x0w5g_74", Hn = "_inputUi_x0w5g_115", Fn = "_inputMono_x0w5g_122", An = "_control_x0w5g_162", qn = "_floating_x0w5g_183", C = {
  field: Sn,
  input: Cn,
  slot: Ln,
  label: Bn,
  labelled: $n,
  sizeMd: jn,
  sizeLg: In,
  insetEnd: Mn,
  surfaceWash: Rn,
  surfacePanel: Tn,
  inputUi: Hn,
  inputMono: Fn,
  control: An,
  floating: qn
}, Dn = {
  wash: C.surfaceWash,
  panel: C.surfacePanel
}, us = he(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: l,
  clearable: i = !1,
  clearAriaLabel: a = "Clear",
  onClear: c,
  className: d,
  id: f,
  type: m = "text",
  value: _,
  defaultValue: h,
  label: u,
  onInput: x,
  disabled: p,
  "aria-label": g,
  ...w
}, b) {
  const k = O(), B = f ?? (u ? k : void 0), J = String(_ ?? "").length > 0, [U, ue] = L(
    () => String(h ?? "").length > 0
  ), A = _ !== void 0 ? J : U, W = /* @__PURE__ */ r(
    "input",
    {
      ...w,
      ref: b,
      id: B,
      type: m,
      value: _,
      defaultValue: h,
      disabled: p,
      "aria-label": u ? void 0 : g,
      onInput: (q) => {
        _ === void 0 && ue(q.currentTarget.value.length > 0), x?.(q);
      },
      className: [C.input, o === "mono" ? C.inputMono : C.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ v(
    "span",
    {
      className: [
        C.field,
        t === "lg" ? C.sizeLg : C.sizeMd,
        Dn[n],
        u ? C.labelled : "",
        u && A ? C.floating : "",
        i && !p || l ? C.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: s }) : null,
        u ? /* @__PURE__ */ v("span", { className: C.control, children: [
          W,
          /* @__PURE__ */ r("label", { className: C.label, htmlFor: B, children: u })
        ] }) : W,
        i && !p ? /* @__PURE__ */ r(Nn, { surface: n, label: a, hidden: !J, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), On = "_root_k3c5z_3", Wn = "_input_k3c5z_10", Pn = "_surfaceWash_k3c5z_27", zn = "_surfacePanel_k3c5z_31", Vn = "_count_k3c5z_71", Y = {
  root: On,
  input: Wn,
  surfaceWash: Pn,
  surfacePanel: zn,
  count: Vn
};
function _s({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: l,
  "aria-describedby": i,
  ...a
}) {
  const c = O(), d = o ?? c, f = O(), m = String(l ?? "").length, _ = t && s != null, h = [i, _ ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ v("div", { className: [Y.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...a,
        id: d,
        value: l,
        maxLength: s,
        "aria-describedby": h,
        className: [Y.input, e === "panel" ? Y.surfacePanel : Y.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ v("p", { id: f, className: Y.count, children: [
      m,
      "/",
      s
    ] }) : null
  ] });
}
const Un = "_root_dxxim_3", Zn = "_rootFullWidth_dxxim_13", Xn = "_key_dxxim_17", Kn = "_keyBackspace_dxxim_54", Yn = "_backspaceIcon_dxxim_58", G = {
  root: Un,
  rootFullWidth: Zn,
  key: Xn,
  keyBackspace: Kn,
  backspaceIcon: Yn
}, Gn = [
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
function ms({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [G.root, n && G.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Gn.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [G.key, l && G.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(yn, { className: G.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function V(e) {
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
function Qn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Jn(e, t) {
  const n = Qn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const l = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return l === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function eo(e, t) {
  return V(Jn(e, t));
}
function to(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function no(e, t) {
  return /^\d$/.test(t) ? V(`${e}${t}`) : V(e);
}
function oo(e) {
  return e ? e.includes(".") ? V(e) : V(`${e}.`) : "0.";
}
function ro(e) {
  return e ? V(e.slice(0, -1)) : "";
}
function fs(e, t) {
  return t === "backspace" ? ro(e) : t === "." ? oo(e) : no(e, t);
}
function so(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const lo = 479, Me = `(max-width: ${lo}px)`;
function io(e) {
  const t = window.matchMedia(Me);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function ao() {
  return window.matchMedia(Me).matches;
}
function co() {
  return !1;
}
function uo() {
  return pe(io, ao, co);
}
function _o(e = typeof window > "u" ? "" : window.location.search) {
  const t = uo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function mo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hs() {
  const [e, t] = L(!1), n = ie(() => {
    mo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = ie((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const fo = "_root_4e6qr_3", ho = "_keypad_4e6qr_10", po = "_field_4e6qr_16", bo = "_measure_4e6qr_31", yo = "_display_4e6qr_44", go = "_input_4e6qr_45", vo = "_fieldHasValue_4e6qr_70", wo = "_displayActive_4e6qr_74", xo = "_displayError_4e6qr_79", ko = "_inputInert_4e6qr_100", Eo = "_caret_4e6qr_104", No = "_caretError_4e6qr_123", So = "_describedBy_4e6qr_144", $ = {
  root: fo,
  keypad: ho,
  field: po,
  measure: bo,
  display: yo,
  input: go,
  fieldHasValue: vo,
  displayActive: wo,
  displayError: xo,
  inputInert: ko,
  caret: Eo,
  caretError: No,
  describedBy: So
};
function Co(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ne = 2, Lo = 2;
function Bo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const m = e.value.slice(t) || "0", _ = a.measureText(m);
    return c - _.actualBoundingBoxLeft - Ne - Lo;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + Ne;
}
function Se(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const ps = he(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: l = "auto",
  focusOnOpen: i = !0,
  inputRef: a,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: f
}, m) {
  const _ = _o(), u = (l === "auto" ? _ : l) === "keypad", x = O(), p = N(null), g = N(null), w = N(null), [b, k] = L(!1), [B, J] = L(0), [U, ue] = L(null), A = to(t), W = so(t), q = !!s, Te = ie(
    (E) => {
      p.current = E, Se(m, E), Se(a, E);
    },
    [m, a]
  ), _e = N(!1);
  I(() => {
    if (_e.current) return;
    if (!i || u) {
      _e.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      _e.current = !0;
      const H = p.current;
      H?.focus({ preventScroll: !0 }), H && document.activeElement === H && k(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [i, u]);
  const Z = ie(() => {
    const E = p.current;
    if (!E) return;
    const H = Bo(E);
    J((X) => Math.abs(X - H) < 0.5 ? X : H);
  }, []);
  return I(() => {
    if (!b) return;
    const E = () => {
      document.activeElement === p.current && Z();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [b, Z]), ae(() => {
    b && Z();
  }, [b, A, U, Z]), ae(() => {
    const E = g.current, H = w.current;
    if (!E || !H) return;
    const X = () => {
      const ee = getComputedStyle(E), He = (parseFloat(ee.paddingLeft) || 0) + (parseFloat(ee.paddingRight) || 0), Fe = E.clientWidth - He, Ae = Number(ee.getPropertyValue("--semantic-component-amount-font-size")) || Number(ee.getPropertyValue("--primitives-fontSize-4xl")), we = Co(H.scrollWidth, Fe, Ae);
      ue((xe) => xe === we ? xe : we);
    };
    X();
    const ve = new ResizeObserver(X);
    return ve.observe(E), () => ve.disconnect();
  }, [A]), /* @__PURE__ */ v(
    "div",
    {
      ref: g,
      className: [$.root, u ? $.keypad : "", c ? $e.shake : "", f].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ v(
          "span",
          {
            className: [$.field, W ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: U === null ? void 0 : { "--amount-font-size": String(U) },
            children: [
              /* @__PURE__ */ r("span", { ref: w, className: $.measure, "aria-hidden": !0, children: A || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [$.display, W ? $.displayActive : "", q ? $.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? A : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: Te,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, u ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (E) => n(eo(E.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": q || void 0,
                  "aria-describedby": q ? x : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    k(!0), Z();
                  },
                  onBlur: () => k(!1)
                }
              ),
              b && !u ? /* @__PURE__ */ r(
                "span",
                {
                  className: [$.caret, q ? $.caretError : ""].filter(Boolean).join(" "),
                  style: { left: B },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        q ? /* @__PURE__ */ r("span", { id: x, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), $o = "_container_1w8ub_3", jo = "_headerRow_1w8ub_10", Io = "_stepName_1w8ub_16", Mo = "_stepCount_1w8ub_25", Ro = "_progressBar_1w8ub_34", To = "_segment_1w8ub_40", Ho = "_active_1w8ub_47", Fo = "_error_1w8ub_51", Ao = "_confirmed_1w8ub_55", F = {
  container: $o,
  headerRow: jo,
  stepName: Io,
  stepCount: Mo,
  progressBar: Ro,
  segment: To,
  active: Ho,
  error: Fo,
  confirmed: Ao
};
function qo({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const l = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ v("div", { className: F.container, children: [
    /* @__PURE__ */ v("div", { className: F.headerRow, children: [
      /* @__PURE__ */ r("span", { className: F.stepName, children: l }),
      s ? null : /* @__PURE__ */ r("span", { className: F.stepCount, children: i })
    ] }),
    /* @__PURE__ */ r("div", { className: F.progressBar, children: e.map((a, c) => {
      const d = c < t, f = [
        F.segment,
        n === "confirmed" && F.confirmed,
        n === "error" && d && F.error,
        n === "default" && d && F.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: f }, c);
    }) })
  ] });
}
const Do = "_srOnly_1kuax_3", Oo = {
  srOnly: Do
}, Wo = 220, Po = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, zo = "_shell_1blb6_3", Vo = "_shellSimple_1blb6_20", Uo = "_shellImmersive_1blb6_29", Zo = "_headerImmersive_1blb6_34", Xo = "_headerSideSlot_1blb6_42", Ko = "_back_1blb6_43", Yo = "_headerCenter_1blb6_44", Go = "_close_1blb6_48", Qo = "_contentImmersive_1blb6_54", Jo = "_contentExit_1blb6_60", er = "_stepBodyEnter_1blb6_67", tr = "_actionRowEnter_1blb6_68", nr = "_headerExit_1blb6_74", or = "_header_1blb6_34", rr = "_headerSimple_1blb6_116", sr = "_headerTitle_1blb6_138", lr = "_backIcon_1blb6_186", ir = "_headerNoSteps_1blb6_232", ar = "_logoSlot_1blb6_236", cr = "_logo_1blb6_236", dr = "_stepsWrap_1blb6_247", ur = "_content_1blb6_54", _r = "_contentSimple_1blb6_263", mr = "_stepShell_1blb6_282", fr = "_stepShellFollowup_1blb6_290", hr = "_stepShellExit_1blb6_294", y = {
  shell: zo,
  shellSimple: Vo,
  shellImmersive: Uo,
  headerImmersive: Zo,
  headerSideSlot: Xo,
  back: Ko,
  headerCenter: Yo,
  close: Go,
  contentImmersive: Qo,
  contentExit: Jo,
  stepBodyEnter: er,
  actionRowEnter: tr,
  headerExit: nr,
  header: or,
  headerSimple: rr,
  headerTitle: sr,
  backIcon: lr,
  headerNoSteps: ir,
  logoSlot: ar,
  logo: cr,
  stepsWrap: dr,
  content: ur,
  contentSimple: _r,
  stepShell: mr,
  stepShellFollowup: fr,
  stepShellExit: hr
}, bs = y.actionRowEnter, ys = y.stepBodyEnter;
function pr({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: l = !1,
  chrome: i = "default",
  surface: a = "default",
  headerCenter: c,
  onBack: d,
  exiting: f = !1,
  onClose: m,
  closeButtonRef: _,
  children: h
}) {
  const u = N(null), x = _ ?? u, p = i === "simple", g = a === "immersive", w = [
    y.header,
    (l || p) && y.headerNoSteps,
    p && y.headerSimple,
    g && y.headerImmersive,
    f && y.headerExit
  ].filter(Boolean).join(" "), b = [
    y.shell,
    p && y.shellSimple,
    g && y.shellImmersive
  ].filter(Boolean).join(" "), k = [
    y.content,
    p && y.contentSimple,
    g && y.contentImmersive,
    f && y.contentExit
  ].filter(Boolean).join(" "), B = /* @__PURE__ */ r(
    Rt,
    {
      ref: x,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? y.close : void 0,
      icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: m
    }
  );
  return /* @__PURE__ */ v("div", { className: b, style: f ? Po : void 0, children: [
    /* @__PURE__ */ r("header", { className: w, children: p ? /* @__PURE__ */ v(le, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: y.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(pn, { className: y.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: y.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: y.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: g ? Oo.srOnly : y.headerTitle, children: o }),
      B
    ] }) : /* @__PURE__ */ v(le, { children: [
      /* @__PURE__ */ r("div", { className: y.logoSlot, children: /* @__PURE__ */ r(Zt, { variant: "mark", tone: "auto", className: y.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: y.stepsWrap, children: /* @__PURE__ */ r(
        qo,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      B
    ] }) }),
    /* @__PURE__ */ r("div", { className: k, children: h })
  ] });
}
function br() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function yr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), l = N(e), i = N("idle"), a = N(null), [c, d] = L(e), [f, m] = L(t), [_, h] = L("idle"), [u, x] = L(!1);
  function p(w) {
    s.current = w, l.current = w, i.current = "idle", d(w), m(o.current), h("idle");
  }
  ae(() => {
    if (n || br()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && x(!0), p(e);
      return;
    }
    e !== s.current && (l.current = e, i.current !== "exit" && (i.current = "exit", h("exit"), a.current = window.setTimeout(() => {
      a.current = null, x(!0), p(l.current);
    }, Wo)));
  }, [e, n]), ae(() => {
    _ === "idle" && e === c && m(t);
  }, [t, _, e, c]), I(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const g = [
    y.stepShell,
    _ === "exit" ? y.stepShellExit : "",
    u && _ !== "exit" ? y.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: g,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: f
    }
  );
}
let Q = 0, re = null;
function gr() {
  if (Q += 1, Q > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  re = {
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
function vr() {
  if (Q = Math.max(0, Q - 1), Q > 0 || re === null) return;
  const { body: e, documentElement: t } = document, n = re;
  re = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ye(e) {
  I(() => {
    if (e)
      return gr(), vr;
  }, [e]);
}
const z = [];
let ce = !1;
function Re(e) {
  if (e.key !== "Escape") return;
  const t = z[z.length - 1];
  t && (e.preventDefault(), t());
}
function wr() {
  ce || (ce = !0, document.addEventListener("keydown", Re));
}
function xr() {
  z.length === 0 && ce && (document.removeEventListener("keydown", Re), ce = !1);
}
function ge(e, t = !0) {
  const n = N(e);
  n.current = e, I(() => {
    if (!t) return;
    const o = () => n.current();
    return z.push(o), wr(), () => {
      const s = z.indexOf(o);
      s >= 0 && z.splice(s, 1), xr();
    };
  }, [t]);
}
const kr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Er(e) {
  return Array.from(e.querySelectorAll(kr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Nr(e, t = !0) {
  I(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const l = Er(e.current);
      if (l.length === 0) {
        s.preventDefault();
        return;
      }
      const i = l[0], a = l[l.length - 1], c = document.activeElement;
      if (s.shiftKey) {
        (c === i || !e.current.contains(c)) && (s.preventDefault(), a?.focus());
        return;
      }
      c === a && (s.preventDefault(), i?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let se = 0;
const fe = /* @__PURE__ */ new Set();
function Sr(e) {
  return fe.add(e), () => fe.delete(e);
}
function Ce() {
  return se;
}
function Le() {
  fe.forEach((e) => e());
}
function gs() {
  return se += 1, Le(), () => {
    se = Math.max(0, se - 1), Le();
  };
}
function Cr() {
  return pe(Sr, Ce, Ce);
}
function Lr(e) {
  const t = N(null);
  I(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Br = "_overlay_1mqtf_3", $r = "_overlaySkipEnter_1mqtf_25", jr = "_overlayExiting_1mqtf_30", Ir = "_dialog_1mqtf_43", te = {
  overlay: Br,
  overlaySkipEnter: $r,
  overlayExiting: jr,
  dialog: Ir
};
function Mr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const i = N(null), a = Cr(), c = a === 0;
  ye(!0), Lr(!0), ge(n, !t), Nr(i, c && !t), I(() => {
    if (t || !c) return;
    (o?.current ?? i.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    te.overlay,
    s && te.overlaySkipEnter,
    t && te.overlayExiting
  ].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": a > 0 ? !0 : void 0,
        className: te.dialog,
        tabIndex: -1,
        children: l
      }
    ) }),
    document.body
  );
}
const Rr = "_root_r2z1w_4", Tr = "_slot_r2z1w_11", Hr = "_rootStack_r2z1w_18", ne = {
  root: Rr,
  slot: Tr,
  rootStack: Hr
};
function oe({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    yt,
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
function vs({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ne.root, o === "stack" && ne.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ v("footer", { className: s, children: [
    /* @__PURE__ */ r(oe, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(oe, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ v("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ne.slot, children: /* @__PURE__ */ r(oe, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ne.slot, children: /* @__PURE__ */ r(oe, { action: e, fallback: "primary" }) })
  ] });
}
const Fr = "_stepColumn_1wf9x_4", Ar = "_stepColumnFill_1wf9x_13", Be = {
  stepColumn: Fr,
  stepColumnFill: Ar
};
function ws({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: s,
  status: l = "default",
  hideSteps: i = !1,
  exiting: a = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: f,
  onBack: m,
  fill: _ = !1,
  children: h
}) {
  if (!e && !a) return null;
  const u = [Be.stepColumn, _ && Be.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Mr, { label: n, exiting: a, onClose: t, children: /* @__PURE__ */ r(
    pr,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: i,
      exiting: a,
      chrome: d,
      headerCenter: f,
      onBack: m,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(yr, { stepKey: c, skipExit: a, children: /* @__PURE__ */ r("div", { className: u, children: h }) }) : /* @__PURE__ */ r("div", { className: u, children: h })
    }
  ) });
}
const qr = "_scrim_1b9os_4", Dr = "_scrimExit_1b9os_14", Or = "_panel_1b9os_18", Wr = "_panelExit_1b9os_38", Pr = "_header_1b9os_42", zr = "_title_1b9os_54", Vr = "_closeButton_1b9os_63", Ur = "_body_1b9os_83", D = {
  scrim: qr,
  scrimExit: Dr,
  panel: Or,
  panelExit: Wr,
  header: Pr,
  title: zr,
  closeButton: Vr,
  body: Ur
}, Zr = 240;
function xs({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: l,
  bodyClassName: i,
  scrimClassName: a,
  children: c
}) {
  const d = O(), f = N(null), [m, _] = L(e), [h, u] = L(!1), x = N(t);
  if (x.current = t, ye(e || h), ge(t, m && !h), I(() => {
    if (e) {
      _(!0), u(!1);
      return;
    }
    if (!m) return;
    u(!0);
    const w = window.setTimeout(() => {
      _(!1), u(!1);
    }, Zr);
    return () => window.clearTimeout(w);
  }, [e, m]), I(() => {
    !m || h || !e || f.current?.focus();
  }, [m, h, e]), !m) return null;
  const p = [D.scrim, a, h && D.scrimExit].filter(Boolean).join(" "), g = [D.panel, s, h && D.panelExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r("div", { className: p, role: "presentation", onClick: t, children: /* @__PURE__ */ v(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": n ? d : void 0,
        "aria-label": n ? void 0 : o,
        className: g,
        tabIndex: -1,
        ref: f,
        onClick: (w) => w.stopPropagation(),
        children: [
          n ? /* @__PURE__ */ v("div", { className: [D.header, l].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ r("h2", { id: d, className: D.title, children: n }),
            /* @__PURE__ */ r("button", { type: "button", className: D.closeButton, "aria-label": "Close", onClick: t, children: /* @__PURE__ */ r(de, { width: 20, height: 20, strokeWidth: 2 }) })
          ] }) : null,
          /* @__PURE__ */ r("div", { className: [D.body, i].filter(Boolean).join(" "), children: c })
        ]
      }
    ) }),
    document.body
  );
}
const Xr = "_scrim_cjc45_3", Kr = "_scrimExit_cjc45_17", Yr = "_sheet_cjc45_21", Gr = "_sheetExit_cjc45_38", Qr = "_handleRow_cjc45_42", Jr = "_handle_cjc45_42", es = "_header_cjc45_56", ts = "_title_cjc45_66", ns = "_closeButton_cjc45_75", os = "_body_cjc45_95", T = {
  scrim: Xr,
  scrimExit: Kr,
  sheet: Yr,
  sheetExit: Gr,
  handleRow: Qr,
  handle: Jr,
  header: es,
  title: ts,
  closeButton: ns,
  body: os
}, rs = 320;
function ks({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: s,
  showClose: l = !0,
  sheetClassName: i,
  headerClassName: a,
  bodyClassName: c,
  scrimClassName: d,
  children: f
}) {
  const m = O(), [_, h] = L(e), [u, x] = L(!1), p = N(t), g = N(n);
  if (p.current = t, g.current = n, ye(e || u), ge(t, _ && !u), I(() => {
    if (e) {
      h(!0), x(!1);
      return;
    }
    if (!_) return;
    x(!0);
    const k = window.setTimeout(() => {
      h(!1), x(!1), g.current?.();
    }, rs);
    return () => window.clearTimeout(k);
  }, [e, _]), !_) return null;
  const w = [T.scrim, d, u && T.scrimExit].filter(Boolean).join(" "), b = [T.sheet, i, u && T.sheetExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r("div", { className: w, role: "presentation", onClick: t, children: /* @__PURE__ */ v(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": o ? m : void 0,
        "aria-label": o ? void 0 : s,
        className: b,
        onClick: (k) => k.stopPropagation(),
        children: [
          /* @__PURE__ */ r("div", { className: T.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: T.handle }) }),
          o ? /* @__PURE__ */ v("div", { className: [T.header, a].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ r("h2", { id: m, className: T.title, children: o }),
            l ? /* @__PURE__ */ r("button", { type: "button", className: T.closeButton, "aria-label": "Close", onClick: t, children: /* @__PURE__ */ r(de, { width: 20, height: 20, strokeWidth: 2 }) }) : null
          ] }) : null,
          /* @__PURE__ */ r("div", { className: [T.body, c].filter(Boolean).join(" "), children: f })
        ]
      }
    ) }),
    document.body
  );
}
const Es = $e.shake;
export {
  ps as AmountInput,
  Zt as ArmadaLogo,
  rs as BOTTOM_SHEET_EXIT_MS,
  ks as BottomSheet,
  yt as Button,
  Nn as ClearButton,
  vs as FlowFooter,
  Mr as FlowModalOverlay,
  ws as FlowShell,
  Rt as IconButton,
  lo as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Me as MOBILE_LAYOUT_QUERY,
  pr as ModalShell,
  yr as ModalStepSwitch,
  ms as NumericKeypad,
  Zr as SIDE_PANEL_EXIT_MS,
  xs as SidePanel,
  je as Spinner,
  qo as Steps,
  cs as Text,
  _s as TextArea,
  us as TextField,
  ds as Tooltip,
  ro as applyKeypadBackspace,
  oo as applyKeypadDecimal,
  no as applyKeypadDigit,
  fs as applyKeypadKey,
  to as formatAmountInputDisplay,
  so as hasActiveAmount,
  Es as incompleteCtaShakeClass,
  bs as modalActionRowEnter,
  ys as modalStepBodyEnter,
  gs as registerNestedDialog,
  eo as sanitizeAmountEdit,
  V as sanitizeAmountInput,
  _o as useAmountEntryMode,
  ye as useBodyScrollLock,
  ge as useEscapeKey,
  Nr as useFocusTrap,
  uo as useMobileLayout,
  Cr as useNestedDialogCount,
  hs as useNudgeShake,
  Lr as useRestoreFocus
};
