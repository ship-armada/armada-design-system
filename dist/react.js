import { jsx as r, jsxs as v, Fragment as re } from "react/jsx-runtime";
import * as I from "react";
import { useMemo as Me, forwardRef as _e, useId as W, useSyncExternalStore as me, useRef as L, useState as M, useEffect as T, isValidElement as He, cloneElement as Re, useCallback as se, useLayoutEffect as ie } from "react";
import { useFloating as Te, autoUpdate as Ae, offset as Fe, flip as qe, shift as De } from "@floating-ui/react";
import { createPortal as Oe } from "react-dom";
const We = "_shake_1hdv3_2", xe = {
  shake: We
}, ze = "_spinner_1ijdj_3", Pe = "_ring_1ijdj_10", Ve = "_md_1ijdj_14", Ue = "_sm_1ijdj_24", Ze = "_lavender_1ijdj_34", Ke = "_current_1ijdj_38", Xe = "_tick_1ijdj_42", Ye = "_tickSweep_1ijdj_1", D = {
  spinner: ze,
  ring: Pe,
  md: Ve,
  sm: Ue,
  lavender: Ze,
  current: Ke,
  tick: Xe,
  tickSweep: Ye,
  static: "_static_1ijdj_92"
}, Ge = { sm: 12, md: 24 };
function Se({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ge[e], s = Me(() => Array.from({ length: o }, (l, a) => a), [o]), i = [D.spinner, D[e], D[t], n === "static" ? D.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: D.ring, children: s.map((l) => /* @__PURE__ */ r("span", { className: D.tick, style: { "--i": l } }, l)) })
    }
  );
}
const Qe = "_btn_1gxj9_4", Je = "_sm_1gxj9_28", et = "_md_1gxj9_35", tt = "_lg_1gxj9_42", nt = "_leading_1gxj9_49", ot = "_trailing_1gxj9_52", rt = "_icon_1gxj9_56", st = "_primary_1gxj9_80", it = "_hero_1gxj9_85", lt = "_secondary_1gxj9_95", at = "_panel_1gxj9_100", ct = "_ghost_1gxj9_105", dt = "_loading_1gxj9_110", ut = "_notReady_1gxj9_115", _t = "_disabled_1gxj9_120", B = {
  btn: Qe,
  sm: Je,
  md: et,
  lg: tt,
  leading: nt,
  trailing: ot,
  icon: rt,
  primary: st,
  hero: it,
  secondary: lt,
  panel: at,
  ghost: ct,
  loading: dt,
  notReady: ut,
  disabled: _t
};
function J({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: i,
  loading: l = !1,
  disabled: a = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: m,
  target: g,
  rel: f,
  onClick: k,
  type: u = "button",
  className: S
}) {
  const h = i != null || l, b = c && !a, y = [
    B.btn,
    B[e],
    B[t],
    n === "panel" && B.panel,
    s != null && B.leading,
    h && B.trailing,
    l && B.loading,
    a && B.disabled,
    b && !l && B.notReady,
    S ?? ""
  ].filter(Boolean).join(" "), p = (N) => {
    if (l || a) {
      N.preventDefault();
      return;
    }
    if (c) {
      N.preventDefault(), d?.();
      return;
    }
    k?.();
  }, x = /* @__PURE__ */ v(re, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: B.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    h ? /* @__PURE__ */ r("span", { className: B.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ r(Se, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: y,
      href: a ? void 0 : m,
      target: g,
      rel: f,
      "aria-disabled": a || b ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: p,
      children: x
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: u,
      className: y,
      disabled: a,
      "aria-disabled": b ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      onClick: p,
      children: x
    }
  );
}
const mt = "_button_2bqdl_4", ft = "_circle_2bqdl_22", pt = "_sm_2bqdl_36", ht = "_md_2bqdl_52", gt = "_lg_2bqdl_57", vt = "_icon_2bqdl_62", bt = "_label_2bqdl_87", yt = "_primary_2bqdl_91", wt = "_hero_2bqdl_96", kt = "_secondary_2bqdl_106", xt = "_panel_2bqdl_111", St = "_ghost_2bqdl_116", Et = "_loading_2bqdl_121", Ct = "_notReady_2bqdl_126", Lt = "_disabled_2bqdl_131", j = {
  button: mt,
  circle: ft,
  sm: pt,
  md: ht,
  lg: gt,
  icon: vt,
  label: bt,
  primary: yt,
  hero: wt,
  secondary: kt,
  panel: xt,
  ghost: St,
  loading: Et,
  notReady: Ct,
  disabled: Lt
}, Nt = _e(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: i,
  "aria-label": l,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: g,
  type: f = "button",
  className: k
}, u) {
  const S = d && !c, h = [
    j.button,
    j[t],
    j[n],
    o === "panel" && j.panel,
    a && j.loading,
    c && j.disabled,
    S && !a && j.notReady,
    k ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v(
    "button",
    {
      ref: u,
      type: f,
      className: h,
      onClick: (y) => {
        if (a || c) {
          y.preventDefault();
          return;
        }
        if (d) {
          y.preventDefault(), m?.();
          return;
        }
        g?.();
      },
      disabled: c,
      "aria-label": l,
      "aria-disabled": S ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: j.circle, children: /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Se, { size: "sm", tone: "current" }) : s }) }),
        i !== void 0 ? /* @__PURE__ */ r("span", { className: `${j.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function $t(e) {
  return `armada-text-${e}`;
}
const It = "_root_14vmn_3", Bt = "_primary_14vmn_7", jt = "_secondary_14vmn_11", Mt = "_muted_14vmn_15", ge = {
  root: It,
  primary: Bt,
  secondary: jt,
  muted: Mt
};
function Rr({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const i = [$t(e), ge.root, ge[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: i, ...s });
}
const Ht = "_gem_11k5t_3", Rt = "_deep_11k5t_10", Tt = "_current_11k5t_17", At = "_auto_11k5t_24", Ft = "_wordmark_11k5t_31", ve = {
  gem: Ht,
  deep: Rt,
  current: Tt,
  auto: At,
  wordmark: Ft
}, qt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Dt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Ot({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const i = `${W().replace(/:/g, "")}-sunrise`, l = `url(#${i})`, a = [ve[t], o].filter(Boolean).join(" ");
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
        qt.map((d) => /* @__PURE__ */ r("path", { d, fill: l }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Dt, className: ve.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ v("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ee = "(hover: hover) and (pointer: fine)";
function Wt(e) {
  const t = window.matchMedia(Ee);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function zt() {
  return window.matchMedia(Ee).matches;
}
function Pt() {
  return !0;
}
function Vt() {
  return me(Wt, zt, Pt);
}
const Ut = "_wrapper_g3fmr_4", Zt = "_tooltip_g3fmr_10", Kt = "_enter_g3fmr_30", Xt = "_centered_g3fmr_47", Yt = "_centeredText_g3fmr_58", Gt = "_rich_g3fmr_69", Qt = "_title_g3fmr_77", Jt = "_description_g3fmr_85", en = "_bulletList_g3fmr_94", tn = "_bulletItem_g3fmr_103", nn = "_bulletDot_g3fmr_109", on = "_bulletText_g3fmr_118", rn = "_action_g3fmr_126", sn = "_actionText_g3fmr_142", ln = "_tail_g3fmr_154", E = {
  wrapper: Ut,
  tooltip: Zt,
  enter: Kt,
  centered: Xt,
  centeredText: Yt,
  rich: Gt,
  title: Qt,
  description: Jt,
  bulletList: en,
  bulletItem: tn,
  bulletDot: nn,
  bulletText: on,
  action: rn,
  actionText: sn,
  tail: ln
}, de = 8;
function Tr(e) {
  const t = W(), n = L(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, i = e.open !== void 0, l = Vt(), [a, c] = M(!1), d = i ? !!e.open : a, m = () => c(!0), g = () => c(!1), { refs: f, floatingStyles: k, isPositioned: u, placement: S } = Te({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Fe(de), qe({ padding: de }), De({ padding: de })],
    whileElementsMounted: Ae
  });
  T(() => {
    if (i || l || !d) return;
    function p(x) {
      const N = n.current;
      N && (x.target instanceof Node && N.contains(x.target) || c(!1));
    }
    return document.addEventListener("pointerdown", p), () => document.removeEventListener("pointerdown", p);
  }, [i, l, d]);
  const [h, b = "center"] = S.split("-"), y = (p) => {
    p.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ v(
    "div",
    {
      className: E.wrapper,
      onMouseEnter: !i && l ? m : void 0,
      onMouseLeave: !i && l ? g : void 0,
      onClick: !i && !l ? () => c((p) => !p) : void 0,
      onFocus: !i && l && !o ? m : void 0,
      onBlur: !i && l && !o ? g : void 0,
      onFocusCapture: !i && l && o ? m : void 0,
      onBlurCapture: !i && l && o ? g : void 0,
      onKeyDown: o ? void 0 : y,
      ref: (p) => {
        n.current = p;
        const x = p?.querySelector("[data-tooltip-anchor]");
        f.setReference(x ?? p);
      },
      children: [
        an(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ v(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ...k, visibility: u ? "visible" : "hidden" },
            className: [
              E.tooltip,
              E.tail,
              u && E.enter,
              e.variant === "centered" && E.centered,
              e.variant === "rich" && E.rich,
              e.variant === "action" && E.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": h,
            "data-align": b,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: E.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: E.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ v(re, { children: [
                /* @__PURE__ */ r("p", { className: E.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: E.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: E.bulletList, children: e.bullets.map((p, x) => /* @__PURE__ */ v("li", { className: E.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: E.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: E.bulletText, children: p })
                ] }, x)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function an(e, t) {
  if (!He(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Re(n, { "aria-describedby": o || void 0 });
}
function cn({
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
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const dn = /* @__PURE__ */ I.forwardRef(cn);
function un({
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
const _n = /* @__PURE__ */ I.forwardRef(un);
function mn({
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
const Ce = /* @__PURE__ */ I.forwardRef(mn), fn = "_clear_1qww1_3", pn = "_hidden_1qww1_22", hn = "_wash_1qww1_28", gn = "_panel_1qww1_33", vn = "_icon_1qww1_48", Z = {
  clear: fn,
  hidden: pn,
  wash: hn,
  panel: gn,
  icon: vn
};
function bn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: i,
  className: l,
  disabled: a,
  ...c
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...c,
      type: "button",
      className: [
        Z.clear,
        e === "panel" ? Z.panel : Z.wash,
        n ? Z.hidden : "",
        l
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || a,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), i?.(d);
      },
      children: /* @__PURE__ */ r(Ce, { className: Z.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const yn = "_field_x0w5g_3", wn = "_input_x0w5g_28", kn = "_slot_x0w5g_35", xn = "_label_x0w5g_36", Sn = "_labelled_x0w5g_42", En = "_sizeMd_x0w5g_46", Cn = "_sizeLg_x0w5g_51", Ln = "_insetEnd_x0w5g_58", Nn = "_surfaceWash_x0w5g_70", $n = "_surfacePanel_x0w5g_74", In = "_inputUi_x0w5g_115", Bn = "_inputMono_x0w5g_122", jn = "_control_x0w5g_162", Mn = "_floating_x0w5g_183", C = {
  field: yn,
  input: wn,
  slot: kn,
  label: xn,
  labelled: Sn,
  sizeMd: En,
  sizeLg: Cn,
  insetEnd: Ln,
  surfaceWash: Nn,
  surfacePanel: $n,
  inputUi: In,
  inputMono: Bn,
  control: jn,
  floating: Mn
}, Hn = {
  wash: C.surfaceWash,
  panel: C.surfacePanel
}, Ar = _e(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: i,
  clearable: l = !1,
  clearAriaLabel: a = "Clear",
  onClear: c,
  className: d,
  id: m,
  type: g = "text",
  value: f,
  defaultValue: k,
  label: u,
  onInput: S,
  disabled: h,
  "aria-label": b,
  ...y
}, p) {
  const x = W(), N = m ?? (u ? x : void 0), G = String(f ?? "").length > 0, [P, ae] = M(
    () => String(k ?? "").length > 0
  ), A = f !== void 0 ? G : P, q = /* @__PURE__ */ r(
    "input",
    {
      ...y,
      ref: p,
      id: N,
      type: g,
      value: f,
      defaultValue: k,
      disabled: h,
      "aria-label": u ? void 0 : b,
      onInput: (F) => {
        f === void 0 && ae(F.currentTarget.value.length > 0), S?.(F);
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
        Hn[n],
        u ? C.labelled : "",
        u && A ? C.floating : "",
        l && !h || i ? C.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: s }) : null,
        u ? /* @__PURE__ */ v("span", { className: C.control, children: [
          q,
          /* @__PURE__ */ r("label", { className: C.label, htmlFor: N, children: u })
        ] }) : q,
        l && !h ? /* @__PURE__ */ r(bn, { surface: n, label: a, hidden: !G, onClear: c }) : null,
        i ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), Rn = "_root_k3c5z_3", Tn = "_input_k3c5z_10", An = "_surfaceWash_k3c5z_27", Fn = "_surfacePanel_k3c5z_31", qn = "_count_k3c5z_71", K = {
  root: Rn,
  input: Tn,
  surfaceWash: An,
  surfacePanel: Fn,
  count: qn
};
function Fr({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: i,
  "aria-describedby": l,
  ...a
}) {
  const c = W(), d = o ?? c, m = W(), g = String(i ?? "").length, f = t && s != null, k = [l, f ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ v("div", { className: [K.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...a,
        id: d,
        value: i,
        maxLength: s,
        "aria-describedby": k,
        className: [K.input, e === "panel" ? K.surfacePanel : K.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ v("p", { id: m, className: K.count, children: [
      g,
      "/",
      s
    ] }) : null
  ] });
}
const Dn = "_root_dxxim_3", On = "_rootFullWidth_dxxim_13", Wn = "_key_dxxim_17", zn = "_keyBackspace_dxxim_54", Pn = "_backspaceIcon_dxxim_58", X = {
  root: Dn,
  rootFullWidth: On,
  key: Wn,
  keyBackspace: zn,
  backspaceIcon: Pn
}, Vn = [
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
function qr({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [X.root, n && X.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Vn.map((s) => {
    const i = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [X.key, i && X.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": i ? "Delete" : s === "." ? "Decimal point" : s,
        children: i ? /* @__PURE__ */ r(_n, { className: X.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function z(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const i of t) {
    if (i >= "0" && i <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += i;
      continue;
    }
    i === "." && !o && (o = !0, n += i);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Un(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Zn(e, t) {
  const n = Un(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const i = e.split(",").length - 1, l = e.slice(o + 1).replace(/\D/g, "").length;
  return i === 1 && l !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Kn(e, t) {
  return z(Zn(e, t));
}
function Xn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Yn(e, t) {
  return /^\d$/.test(t) ? z(`${e}${t}`) : z(e);
}
function Gn(e) {
  return e ? e.includes(".") ? z(e) : z(`${e}.`) : "0.";
}
function Qn(e) {
  return e ? z(e.slice(0, -1)) : "";
}
function Dr(e, t) {
  return t === "backspace" ? Qn(e) : t === "." ? Gn(e) : Yn(e, t);
}
function Jn(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const eo = 479, Le = `(max-width: ${eo}px)`;
function to(e) {
  const t = window.matchMedia(Le);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function no() {
  return window.matchMedia(Le).matches;
}
function oo() {
  return !1;
}
function ro() {
  return me(to, no, oo);
}
function so(e = typeof window > "u" ? "" : window.location.search) {
  const t = ro(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function io() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Or() {
  const [e, t] = M(!1), n = se(() => {
    io() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = se((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const lo = "_root_4e6qr_3", ao = "_keypad_4e6qr_10", co = "_field_4e6qr_16", uo = "_measure_4e6qr_31", _o = "_display_4e6qr_44", mo = "_input_4e6qr_45", fo = "_fieldHasValue_4e6qr_70", po = "_displayActive_4e6qr_74", ho = "_displayError_4e6qr_79", go = "_inputInert_4e6qr_100", vo = "_caret_4e6qr_104", bo = "_caretError_4e6qr_123", yo = "_describedBy_4e6qr_144", $ = {
  root: lo,
  keypad: ao,
  field: co,
  measure: uo,
  display: _o,
  input: mo,
  fieldHasValue: fo,
  displayActive: po,
  displayError: ho,
  inputInert: go,
  caret: vo,
  caretError: bo,
  describedBy: yo
};
function wo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const be = 2, ko = 2;
function xo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), i = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const g = e.value.slice(t) || "0", f = a.measureText(g);
    return c - f.actualBoundingBoxLeft - be - ko;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + be;
}
function ye(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Wr = _e(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: i = "auto",
  focusOnOpen: l = !0,
  inputRef: a,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, g) {
  const f = so(), u = (i === "auto" ? f : i) === "keypad", S = W(), h = L(null), b = L(null), y = L(null), [p, x] = M(!1), [N, G] = M(0), [P, ae] = M(null), A = Xn(t), q = Jn(t), F = !!s, $e = se(
    (w) => {
      h.current = w, ye(g, w), ye(a, w);
    },
    [g, a]
  ), ce = L(!1);
  T(() => {
    if (ce.current) return;
    if (!l || u) {
      ce.current = !0;
      return;
    }
    const w = window.setTimeout(() => {
      ce.current = !0;
      const H = h.current;
      H?.focus({ preventScroll: !0 }), H && document.activeElement === H && x(!0);
    }, 0);
    return () => window.clearTimeout(w);
  }, [l, u]);
  const V = se(() => {
    const w = h.current;
    if (!w) return;
    const H = xo(w);
    G((U) => Math.abs(U - H) < 0.5 ? U : H);
  }, []);
  return T(() => {
    if (!p) return;
    const w = () => {
      document.activeElement === h.current && V();
    };
    return document.addEventListener("selectionchange", w), () => document.removeEventListener("selectionchange", w);
  }, [p, V]), ie(() => {
    p && V();
  }, [p, A, P, V]), ie(() => {
    const w = b.current, H = y.current;
    if (!w || !H) return;
    const U = () => {
      const Q = getComputedStyle(w), Ie = (parseFloat(Q.paddingLeft) || 0) + (parseFloat(Q.paddingRight) || 0), Be = w.clientWidth - Ie, je = Number(Q.getPropertyValue("--semantic-component-amount-font-size")) || Number(Q.getPropertyValue("--primitives-fontSize-4xl")), pe = wo(H.scrollWidth, Be, je);
      ae((he) => he === pe ? he : pe);
    };
    U();
    const fe = new ResizeObserver(U);
    return fe.observe(w), () => fe.disconnect();
  }, [A]), /* @__PURE__ */ v(
    "div",
    {
      ref: b,
      className: [$.root, u ? $.keypad : "", c ? xe.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ v(
          "span",
          {
            className: [$.field, q ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: P === null ? void 0 : { "--amount-font-size": String(P) },
            children: [
              /* @__PURE__ */ r("span", { ref: y, className: $.measure, "aria-hidden": !0, children: A || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [$.display, q ? $.displayActive : "", F ? $.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: q ? A : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: $e,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, u ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (w) => n(Kn(w.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": F || void 0,
                  "aria-describedby": F ? S : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    x(!0), V();
                  },
                  onBlur: () => x(!1)
                }
              ),
              p && !u ? /* @__PURE__ */ r(
                "span",
                {
                  className: [$.caret, F ? $.caretError : ""].filter(Boolean).join(" "),
                  style: { left: N },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        F ? /* @__PURE__ */ r("span", { id: S, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), So = "_container_1w8ub_3", Eo = "_headerRow_1w8ub_10", Co = "_stepName_1w8ub_16", Lo = "_stepCount_1w8ub_25", No = "_progressBar_1w8ub_34", $o = "_segment_1w8ub_40", Io = "_active_1w8ub_47", Bo = "_error_1w8ub_51", jo = "_confirmed_1w8ub_55", R = {
  container: So,
  headerRow: Eo,
  stepName: Co,
  stepCount: Lo,
  progressBar: No,
  segment: $o,
  active: Io,
  error: Bo,
  confirmed: jo
};
function Mo({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const i = o ?? e[t - 1] ?? "", l = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ v("div", { className: R.container, children: [
    /* @__PURE__ */ v("div", { className: R.headerRow, children: [
      /* @__PURE__ */ r("span", { className: R.stepName, children: i }),
      s ? null : /* @__PURE__ */ r("span", { className: R.stepCount, children: l })
    ] }),
    /* @__PURE__ */ r("div", { className: R.progressBar, children: e.map((a, c) => {
      const d = c < t, m = [
        R.segment,
        n === "confirmed" && R.confirmed,
        n === "error" && d && R.error,
        n === "default" && d && R.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: m }, c);
    }) })
  ] });
}
const Ho = "_srOnly_1kuax_3", Ro = {
  srOnly: Ho
}, To = 220, Ao = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Fo = "_shell_1esmv_3", qo = "_shellSimple_1esmv_20", Do = "_shellImmersive_1esmv_29", Oo = "_headerImmersive_1esmv_34", Wo = "_headerSideSlot_1esmv_42", zo = "_back_1esmv_43", Po = "_headerCenter_1esmv_44", Vo = "_close_1esmv_48", Uo = "_contentImmersive_1esmv_54", Zo = "_contentExit_1esmv_60", Ko = "_stepBodyEnter_1esmv_67", Xo = "_actionRowEnter_1esmv_68", Yo = "_headerExit_1esmv_74", Go = "_header_1esmv_34", Qo = "_headerSimple_1esmv_116", Jo = "_headerTitle_1esmv_138", er = "_backIcon_1esmv_186", tr = "_headerNoSteps_1esmv_232", nr = "_logoSlot_1esmv_236", or = "_logo_1esmv_236", rr = "_stepsWrap_1esmv_247", sr = "_content_1esmv_54", ir = "_contentSimple_1esmv_263", lr = "_stepShell_1esmv_282", ar = "_stepShellFollowup_1esmv_290", cr = "_stepShellExit_1esmv_294", _ = {
  shell: Fo,
  shellSimple: qo,
  shellImmersive: Do,
  headerImmersive: Oo,
  headerSideSlot: Wo,
  back: zo,
  headerCenter: Po,
  close: Vo,
  contentImmersive: Uo,
  contentExit: Zo,
  stepBodyEnter: Ko,
  actionRowEnter: Xo,
  headerExit: Yo,
  header: Go,
  headerSimple: Qo,
  headerTitle: Jo,
  backIcon: er,
  headerNoSteps: tr,
  logoSlot: nr,
  logo: or,
  stepsWrap: rr,
  content: sr,
  contentSimple: ir,
  stepShell: lr,
  stepShellFollowup: ar,
  stepShellExit: cr
}, zr = _.actionRowEnter, Pr = _.stepBodyEnter;
function Vr({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: i = !1,
  chrome: l = "default",
  surface: a = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: g,
  closeButtonRef: f,
  children: k
}) {
  const u = L(null), S = f ?? u, h = l === "simple", b = a === "immersive", y = [
    _.header,
    (i || h) && _.headerNoSteps,
    h && _.headerSimple,
    b && _.headerImmersive,
    m && _.headerExit
  ].filter(Boolean).join(" "), p = [
    _.shell,
    h && _.shellSimple,
    b && _.shellImmersive
  ].filter(Boolean).join(" "), x = [
    _.content,
    h && _.contentSimple,
    b && _.contentImmersive,
    m && _.contentExit
  ].filter(Boolean).join(" "), N = /* @__PURE__ */ r(
    Nt,
    {
      ref: S,
      variant: b ? "secondary" : "ghost",
      size: "sm",
      className: b ? _.close : void 0,
      icon: /* @__PURE__ */ r(Ce, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: g
    }
  );
  return /* @__PURE__ */ v("div", { className: p, style: m ? Ao : void 0, children: [
    /* @__PURE__ */ r("header", { className: y, children: h ? /* @__PURE__ */ v(re, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: _.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(dn, { className: _.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: _.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: _.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: b ? Ro.srOnly : _.headerTitle, children: o }),
      N
    ] }) : /* @__PURE__ */ v(re, { children: [
      /* @__PURE__ */ r("div", { className: _.logoSlot, children: /* @__PURE__ */ r(Ot, { variant: "mark", tone: "auto", className: _.logo }) }),
      i ? null : /* @__PURE__ */ r("div", { className: _.stepsWrap, children: /* @__PURE__ */ r(
        Mo,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      N
    ] }) }),
    /* @__PURE__ */ r("div", { className: x, children: k })
  ] });
}
function dr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ur({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = L(t);
  o.current = t;
  const s = L(e), i = L(e), l = L("idle"), a = L(null), [c, d] = M(e), [m, g] = M(t), [f, k] = M("idle"), [u, S] = M(!1);
  function h(y) {
    s.current = y, i.current = y, l.current = "idle", d(y), g(o.current), k("idle");
  }
  ie(() => {
    if (n || dr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && S(!0), h(e);
      return;
    }
    e !== s.current && (i.current = e, l.current !== "exit" && (l.current = "exit", k("exit"), a.current = window.setTimeout(() => {
      a.current = null, S(!0), h(i.current);
    }, To)));
  }, [e, n]), ie(() => {
    f === "idle" && e === c && g(t);
  }, [t, f, e, c]), T(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const b = [
    _.stepShell,
    f === "exit" ? _.stepShellExit : "",
    u && f !== "exit" ? _.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: b,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: m
    }
  );
}
let Y = 0, ne = null;
function ur() {
  if (Y += 1, Y > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ne = {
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
function _r() {
  if (Y = Math.max(0, Y - 1), Y > 0 || ne === null) return;
  const { body: e, documentElement: t } = document, n = ne;
  ne = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function mr(e) {
  T(() => {
    if (e)
      return ur(), _r;
  }, [e]);
}
const O = [];
let le = !1;
function Ne(e) {
  if (e.key !== "Escape") return;
  const t = O[O.length - 1];
  t && (e.preventDefault(), t());
}
function fr() {
  le || (le = !0, document.addEventListener("keydown", Ne));
}
function pr() {
  O.length === 0 && le && (document.removeEventListener("keydown", Ne), le = !1);
}
function hr(e, t = !0) {
  const n = L(e);
  n.current = e, T(() => {
    if (!t) return;
    const o = () => n.current();
    return O.push(o), fr(), () => {
      const s = O.indexOf(o);
      s >= 0 && O.splice(s, 1), pr();
    };
  }, [t]);
}
const gr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function vr(e) {
  return Array.from(e.querySelectorAll(gr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function br(e, t = !0) {
  T(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const i = vr(e.current);
      if (i.length === 0) {
        s.preventDefault();
        return;
      }
      const l = i[0], a = i[i.length - 1], c = document.activeElement;
      if (s.shiftKey) {
        (c === l || !e.current.contains(c)) && (s.preventDefault(), a?.focus());
        return;
      }
      c === a && (s.preventDefault(), l?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let oe = 0;
const ue = /* @__PURE__ */ new Set();
function yr(e) {
  return ue.add(e), () => ue.delete(e);
}
function we() {
  return oe;
}
function ke() {
  ue.forEach((e) => e());
}
function Zr() {
  return oe += 1, ke(), () => {
    oe = Math.max(0, oe - 1), ke();
  };
}
function wr() {
  return me(yr, we, we);
}
function kr(e) {
  const t = L(null);
  T(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const xr = "_overlay_1mqtf_3", Sr = "_overlaySkipEnter_1mqtf_25", Er = "_overlayExiting_1mqtf_30", Cr = "_dialog_1mqtf_43", ee = {
  overlay: xr,
  overlaySkipEnter: Sr,
  overlayExiting: Er,
  dialog: Cr
};
function Kr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: i
}) {
  const l = L(null), a = wr(), c = a === 0;
  mr(!0), kr(!0), hr(n, !t), br(l, c && !t), T(() => {
    if (t || !c) return;
    (o?.current ?? l.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ee.overlay,
    s && ee.overlaySkipEnter,
    t && ee.overlayExiting
  ].filter(Boolean).join(" ");
  return Oe(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: l,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": a > 0 ? !0 : void 0,
        className: ee.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Lr = "_root_1cm69_4", Nr = "_left_1cm69_13", $r = "_right_1cm69_18", Ir = "_rootStack_1cm69_24", te = {
  root: Lr,
  left: Nr,
  right: $r,
  rootStack: Ir
};
function Xr({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [te.root, o === "stack" && te.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ v("footer", { className: s, children: [
    /* @__PURE__ */ r(
      J,
      {
        variant: e.variant ?? "primary",
        size: "md",
        label: e.label,
        showIcon: e.showIcon ?? !0,
        disabled: e.disabled,
        loading: e.loading,
        onClick: e.onClick,
        type: e.type ?? "button"
      }
    ),
    t ? /* @__PURE__ */ r(
      J,
      {
        variant: t.variant ?? "ghost",
        size: "md",
        label: t.label,
        showIcon: t.showIcon ?? !1,
        disabled: t.disabled,
        onClick: t.onClick,
        type: t.type ?? "button"
      }
    ) : null
  ] }) : /* @__PURE__ */ v("footer", { className: s, children: [
    /* @__PURE__ */ r("div", { className: te.left, children: t ? /* @__PURE__ */ r(
      J,
      {
        variant: t.variant ?? "secondary",
        size: "md",
        label: t.label,
        showIcon: t.showIcon ?? !1,
        disabled: t.disabled,
        onClick: t.onClick,
        type: t.type ?? "button"
      }
    ) : null }),
    /* @__PURE__ */ r("div", { className: te.right, children: /* @__PURE__ */ r(
      J,
      {
        variant: e.variant ?? "primary",
        size: "md",
        label: e.label,
        showIcon: e.showIcon ?? !0,
        disabled: e.disabled,
        loading: e.loading,
        onClick: e.onClick,
        type: e.type ?? "button"
      }
    ) })
  ] });
}
const Yr = xe.shake;
export {
  Wr as AmountInput,
  Ot as ArmadaLogo,
  J as Button,
  bn as ClearButton,
  Xr as FlowFooter,
  Kr as FlowModalOverlay,
  Nt as IconButton,
  eo as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Le as MOBILE_LAYOUT_QUERY,
  Vr as ModalShell,
  Ur as ModalStepSwitch,
  qr as NumericKeypad,
  Se as Spinner,
  Mo as Steps,
  Rr as Text,
  Fr as TextArea,
  Ar as TextField,
  Tr as Tooltip,
  Qn as applyKeypadBackspace,
  Gn as applyKeypadDecimal,
  Yn as applyKeypadDigit,
  Dr as applyKeypadKey,
  Xn as formatAmountInputDisplay,
  Jn as hasActiveAmount,
  Yr as incompleteCtaShakeClass,
  zr as modalActionRowEnter,
  Pr as modalStepBodyEnter,
  Zr as registerNestedDialog,
  Kn as sanitizeAmountEdit,
  z as sanitizeAmountInput,
  so as useAmountEntryMode,
  mr as useBodyScrollLock,
  hr as useEscapeKey,
  br as useFocusTrap,
  ro as useMobileLayout,
  wr as useNestedDialogCount,
  Or as useNudgeShake,
  kr as useRestoreFocus
};
