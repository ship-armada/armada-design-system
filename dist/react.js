import { jsx as s, jsxs as b, Fragment as ne } from "react/jsx-runtime";
import * as I from "react";
import { useMemo as Re, forwardRef as ue, useId as z, useSyncExternalStore as _e, useRef as N, useState as j, useEffect as R, isValidElement as He, cloneElement as De, useCallback as oe, useLayoutEffect as re } from "react";
import { useFloating as Fe, autoUpdate as Oe, offset as qe, flip as We, shift as ze } from "@floating-ui/react";
import { createPortal as Pe } from "react-dom";
const Ve = "_shake_1hdv3_2", Le = {
  shake: Ve
}, Ue = "_spinner_1ijdj_3", Ze = "_ring_1ijdj_10", Xe = "_md_1ijdj_14", Ye = "_sm_1ijdj_24", Ge = "_lavender_1ijdj_34", Ke = "_current_1ijdj_38", Qe = "_tick_1ijdj_42", Je = "_tickSweep_1ijdj_1", q = {
  spinner: Ue,
  ring: Ze,
  md: Xe,
  sm: Ye,
  lavender: Ge,
  current: Ke,
  tick: Qe,
  tickSweep: Je,
  static: "_static_1ijdj_92"
}, et = { sm: 12, md: 24 };
function Se({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = et[e], l = Re(() => Array.from({ length: o }, (i, a) => a), [o]), r = [q.spinner, q[e], q[t], n === "static" ? q.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: r,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: q.ring, children: l.map((i) => /* @__PURE__ */ s("span", { className: q.tick, style: { "--i": i } }, i)) })
    }
  );
}
const tt = "_btn_1gxj9_4", nt = "_sm_1gxj9_28", ot = "_md_1gxj9_35", rt = "_lg_1gxj9_42", st = "_leading_1gxj9_49", lt = "_trailing_1gxj9_52", it = "_icon_1gxj9_56", at = "_primary_1gxj9_80", ct = "_hero_1gxj9_85", dt = "_secondary_1gxj9_95", ut = "_panel_1gxj9_100", _t = "_ghost_1gxj9_105", mt = "_loading_1gxj9_110", ft = "_notReady_1gxj9_115", pt = "_disabled_1gxj9_120", M = {
  btn: tt,
  sm: nt,
  md: ot,
  lg: rt,
  leading: st,
  trailing: lt,
  icon: it,
  primary: at,
  hero: ct,
  secondary: dt,
  panel: ut,
  ghost: _t,
  loading: mt,
  notReady: ft,
  disabled: pt
};
function Dr({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: l,
  trailingIcon: r,
  loading: i = !1,
  disabled: a = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: f,
  target: h,
  rel: _,
  onClick: x,
  type: m = "button",
  className: E
}) {
  const g = r != null || i, v = c && !a, y = [
    M.btn,
    M[e],
    M[t],
    n === "panel" && M.panel,
    l != null && M.leading,
    g && M.trailing,
    i && M.loading,
    a && M.disabled,
    v && !i && M.notReady,
    E ?? ""
  ].filter(Boolean).join(" "), p = ($) => {
    if (i || a) {
      $.preventDefault();
      return;
    }
    if (c) {
      $.preventDefault(), d?.();
      return;
    }
    x?.();
  }, k = /* @__PURE__ */ b(ne, { children: [
    l != null ? /* @__PURE__ */ s("span", { className: M.icon, "aria-hidden": "true", children: l }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    g ? /* @__PURE__ */ s("span", { className: M.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ s(Se, { size: "sm", tone: "current" }) : r }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: y,
      href: a ? void 0 : f,
      target: h,
      rel: _,
      "aria-disabled": a || v ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: p,
      children: k
    }
  ) : /* @__PURE__ */ s(
    "button",
    {
      type: m,
      className: y,
      disabled: a,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: p,
      children: k
    }
  );
}
const ht = "_button_2bqdl_4", yt = "_circle_2bqdl_22", gt = "_sm_2bqdl_36", vt = "_md_2bqdl_52", bt = "_lg_2bqdl_57", wt = "_icon_2bqdl_62", xt = "_label_2bqdl_87", kt = "_primary_2bqdl_91", Et = "_hero_2bqdl_96", Lt = "_secondary_2bqdl_106", St = "_panel_2bqdl_111", Nt = "_ghost_2bqdl_116", Ct = "_loading_2bqdl_121", $t = "_notReady_2bqdl_126", It = "_disabled_2bqdl_131", B = {
  button: ht,
  circle: yt,
  sm: gt,
  md: vt,
  lg: bt,
  icon: wt,
  label: xt,
  primary: kt,
  hero: Et,
  secondary: Lt,
  panel: St,
  ghost: Nt,
  loading: Ct,
  notReady: $t,
  disabled: It
}, he = ue(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: l,
  label: r,
  "aria-label": i,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: f,
  onClick: h,
  type: _ = "button",
  className: x
}, m) {
  const E = d && !c, g = [
    B.button,
    B[t],
    B[n],
    o === "panel" && B.panel,
    a && B.loading,
    c && B.disabled,
    E && !a && B.notReady,
    x ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: m,
      type: _,
      className: g,
      onClick: (y) => {
        if (a || c) {
          y.preventDefault();
          return;
        }
        if (d) {
          y.preventDefault(), f?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": E ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: B.circle, children: /* @__PURE__ */ s("span", { className: B.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(Se, { size: "sm", tone: "current" }) : l }) }),
        r !== void 0 ? /* @__PURE__ */ s("span", { className: `${B.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
});
function Mt(e) {
  return `armada-text-${e}`;
}
const Bt = "_root_14vmn_3", jt = "_primary_14vmn_7", Tt = "_secondary_14vmn_11", At = "_muted_14vmn_15", ye = {
  root: Bt,
  primary: jt,
  secondary: Tt,
  muted: At
};
function Fr({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...l
}) {
  const r = [Mt(e), ye.root, ye[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: r, ...l });
}
const Rt = "_gem_11k5t_3", Ht = "_deep_11k5t_10", Dt = "_current_11k5t_17", Ft = "_auto_11k5t_24", Ot = "_wordmark_11k5t_31", ge = {
  gem: Rt,
  deep: Ht,
  current: Dt,
  auto: Ft,
  wordmark: Ot
}, qt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Wt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function ve({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: l = !1
}) {
  const r = `${z().replace(/:/g, "")}-sunrise`, i = `url(#${r})`, a = [ge[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "svg",
    {
      className: a,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...l ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        qt.map((d) => /* @__PURE__ */ s("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: Wt, className: ge.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ b("linearGradient", { id: r, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ne = "(hover: hover) and (pointer: fine)";
function zt(e) {
  const t = window.matchMedia(Ne);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Pt() {
  return window.matchMedia(Ne).matches;
}
function Vt() {
  return !0;
}
function Ut() {
  return _e(zt, Pt, Vt);
}
const Zt = "_wrapper_g3fmr_4", Xt = "_tooltip_g3fmr_10", Yt = "_enter_g3fmr_30", Gt = "_centered_g3fmr_47", Kt = "_centeredText_g3fmr_58", Qt = "_rich_g3fmr_69", Jt = "_title_g3fmr_77", en = "_description_g3fmr_85", tn = "_bulletList_g3fmr_94", nn = "_bulletItem_g3fmr_103", on = "_bulletDot_g3fmr_109", rn = "_bulletText_g3fmr_118", sn = "_action_g3fmr_126", ln = "_actionText_g3fmr_142", an = "_tail_g3fmr_154", L = {
  wrapper: Zt,
  tooltip: Xt,
  enter: Yt,
  centered: Gt,
  centeredText: Kt,
  rich: Qt,
  title: Jt,
  description: en,
  bulletList: tn,
  bulletItem: nn,
  bulletDot: on,
  bulletText: rn,
  action: sn,
  actionText: ln,
  tail: an
}, ae = 8;
function Or(e) {
  const t = z(), n = N(null), o = e.variant === "action", l = e.variant === "centered" && e.announce, r = e.open !== void 0, i = Ut(), [a, c] = j(!1), d = r ? !!e.open : a, f = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: x, isPositioned: m, placement: E } = Fe({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [qe(ae), We({ padding: ae }), ze({ padding: ae })],
    whileElementsMounted: Oe
  });
  R(() => {
    if (r || i || !d) return;
    function p(k) {
      const $ = n.current;
      $ && (k.target instanceof Node && $.contains(k.target) || c(!1));
    }
    return document.addEventListener("pointerdown", p), () => document.removeEventListener("pointerdown", p);
  }, [r, i, d]);
  const [g, v = "center"] = E.split("-"), y = (p) => {
    p.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ b(
    "div",
    {
      className: L.wrapper,
      onMouseEnter: !r && i ? f : void 0,
      onMouseLeave: !r && i ? h : void 0,
      onClick: !r && !i ? () => c((p) => !p) : void 0,
      onFocus: !r && i && !o ? f : void 0,
      onBlur: !r && i && !o ? h : void 0,
      onFocusCapture: !r && i && o ? f : void 0,
      onBlurCapture: !r && i && o ? h : void 0,
      onKeyDown: o ? void 0 : y,
      ref: (p) => {
        n.current = p;
        const k = p?.querySelector("[data-tooltip-anchor]");
        _.setReference(k ?? p);
      },
      children: [
        cn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ b(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...x, visibility: m ? "visible" : "hidden" },
            className: [
              L.tooltip,
              L.tail,
              m && L.enter,
              e.variant === "centered" && L.centered,
              e.variant === "rich" && L.rich,
              e.variant === "action" && L.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": l ? "polite" : void 0,
            "data-side": g,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ s("p", { className: L.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ s("p", { className: L.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ b(ne, { children: [
                /* @__PURE__ */ s("p", { className: L.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: L.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: L.bulletList, children: e.bullets.map((p, k) => /* @__PURE__ */ b("li", { className: L.bulletItem, children: [
                  /* @__PURE__ */ s("span", { className: L.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { className: L.bulletText, children: p })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function cn(e, t) {
  if (!He(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return De(n, { "aria-describedby": o || void 0 });
}
function dn({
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
const un = /* @__PURE__ */ I.forwardRef(dn);
function _n({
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
const mn = /* @__PURE__ */ I.forwardRef(_n);
function fn({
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
const ce = /* @__PURE__ */ I.forwardRef(fn), pn = "_clear_1qww1_3", hn = "_hidden_1qww1_22", yn = "_wash_1qww1_28", gn = "_panel_1qww1_33", vn = "_icon_1qww1_48", X = {
  clear: pn,
  hidden: hn,
  wash: yn,
  panel: gn,
  icon: vn
};
function bn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: l,
  onClick: r,
  className: i,
  disabled: a,
  ...c
}) {
  return /* @__PURE__ */ s(
    "button",
    {
      ...c,
      type: "button",
      className: [
        X.clear,
        e === "panel" ? X.panel : X.wash,
        n ? X.hidden : "",
        i
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || a,
      onMouseDown: (d) => {
        d.preventDefault(), l?.(d);
      },
      onClick: (d) => {
        o?.(), r?.(d);
      },
      children: /* @__PURE__ */ s(ce, { className: X.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const wn = "_field_x0w5g_3", xn = "_input_x0w5g_28", kn = "_slot_x0w5g_35", En = "_label_x0w5g_36", Ln = "_labelled_x0w5g_42", Sn = "_sizeMd_x0w5g_46", Nn = "_sizeLg_x0w5g_51", Cn = "_insetEnd_x0w5g_58", $n = "_surfaceWash_x0w5g_70", In = "_surfacePanel_x0w5g_74", Mn = "_inputUi_x0w5g_115", Bn = "_inputMono_x0w5g_122", jn = "_control_x0w5g_162", Tn = "_floating_x0w5g_183", S = {
  field: wn,
  input: xn,
  slot: kn,
  label: En,
  labelled: Ln,
  sizeMd: Sn,
  sizeLg: Nn,
  insetEnd: Cn,
  surfaceWash: $n,
  surfacePanel: In,
  inputUi: Mn,
  inputMono: Bn,
  control: jn,
  floating: Tn
}, An = {
  wash: S.surfaceWash,
  panel: S.surfacePanel
}, qr = ue(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: l,
  trailing: r,
  clearable: i = !1,
  clearAriaLabel: a = "Clear",
  onClear: c,
  className: d,
  id: f,
  type: h = "text",
  value: _,
  defaultValue: x,
  label: m,
  onInput: E,
  disabled: g,
  "aria-label": v,
  ...y
}, p) {
  const k = z(), $ = f ?? (m ? k : void 0), F = String(_ ?? "").length > 0, [V, le] = j(
    () => String(x ?? "").length > 0
  ), H = _ !== void 0 ? F : V, O = /* @__PURE__ */ s(
    "input",
    {
      ...y,
      ref: p,
      id: $,
      type: h,
      value: _,
      defaultValue: x,
      disabled: g,
      "aria-label": m ? void 0 : v,
      onInput: (D) => {
        _ === void 0 && le(D.currentTarget.value.length > 0), E?.(D);
      },
      className: [S.input, o === "mono" ? S.inputMono : S.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ b(
    "span",
    {
      className: [
        S.field,
        t === "lg" ? S.sizeLg : S.sizeMd,
        An[n],
        m ? S.labelled : "",
        m && H ? S.floating : "",
        i && !g || r ? S.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        l ? /* @__PURE__ */ s("span", { className: S.slot, "aria-hidden": !0, children: l }) : null,
        m ? /* @__PURE__ */ b("span", { className: S.control, children: [
          O,
          /* @__PURE__ */ s("label", { className: S.label, htmlFor: $, children: m })
        ] }) : O,
        i && !g ? /* @__PURE__ */ s(bn, { surface: n, label: a, hidden: !F, onClear: c }) : null,
        r ? /* @__PURE__ */ s("span", { className: S.slot, "aria-hidden": !0, children: r }) : null
      ]
    }
  );
}), Rn = "_root_k3c5z_3", Hn = "_input_k3c5z_10", Dn = "_surfaceWash_k3c5z_27", Fn = "_surfacePanel_k3c5z_31", On = "_count_k3c5z_71", Y = {
  root: Rn,
  input: Hn,
  surfaceWash: Dn,
  surfacePanel: Fn,
  count: On
};
function Wr({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: l,
  value: r,
  "aria-describedby": i,
  ...a
}) {
  const c = z(), d = o ?? c, f = z(), h = String(r ?? "").length, _ = t && l != null, x = [i, _ ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ b("div", { className: [Y.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...a,
        id: d,
        value: r,
        maxLength: l,
        "aria-describedby": x,
        className: [Y.input, e === "panel" ? Y.surfacePanel : Y.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ b("p", { id: f, className: Y.count, children: [
      h,
      "/",
      l
    ] }) : null
  ] });
}
const qn = "_root_dxxim_3", Wn = "_rootFullWidth_dxxim_13", zn = "_key_dxxim_17", Pn = "_keyBackspace_dxxim_54", Vn = "_backspaceIcon_dxxim_58", G = {
  root: qn,
  rootFullWidth: Wn,
  key: zn,
  keyBackspace: Pn,
  backspaceIcon: Vn
}, Un = [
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
function zr({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [G.root, n && G.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Un.map((l) => {
    const r = l === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [G.key, r && G.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(l),
        "aria-label": r ? "Delete" : l === "." ? "Decimal point" : l,
        children: r ? /* @__PURE__ */ s(mn, { className: G.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : l
      },
      l
    );
  }) });
}
function P(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, l = 0;
  for (const r of t) {
    if (r >= "0" && r <= "9") {
      if (o) {
        if (l >= 6) continue;
        l += 1;
      }
      n += r;
      continue;
    }
    r === "." && !o && (o = !0, n += r);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Zn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Xn(e, t) {
  const n = Zn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const l = e.lastIndexOf(".");
  if (l !== -1)
    return o < l ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const r = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return r === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Yn(e, t) {
  return P(Xn(e, t));
}
function Gn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Kn(e, t) {
  return /^\d$/.test(t) ? P(`${e}${t}`) : P(e);
}
function Qn(e) {
  return e ? e.includes(".") ? P(e) : P(`${e}.`) : "0.";
}
function Jn(e) {
  return e ? P(e.slice(0, -1)) : "";
}
function Pr(e, t) {
  return t === "backspace" ? Jn(e) : t === "." ? Qn(e) : Kn(e, t);
}
function eo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const to = 479, Ce = `(max-width: ${to}px)`;
function no(e) {
  const t = window.matchMedia(Ce);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function oo() {
  return window.matchMedia(Ce).matches;
}
function ro() {
  return !1;
}
function so() {
  return _e(no, oo, ro);
}
function lo(e = typeof window > "u" ? "" : window.location.search) {
  const t = so(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function io() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Vr() {
  const [e, t] = j(!1), n = oe(() => {
    io() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = oe((l) => {
    l.target === l.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const ao = "_root_4e6qr_3", co = "_keypad_4e6qr_10", uo = "_field_4e6qr_16", _o = "_measure_4e6qr_31", mo = "_display_4e6qr_44", fo = "_input_4e6qr_45", po = "_fieldHasValue_4e6qr_70", ho = "_displayActive_4e6qr_74", yo = "_displayError_4e6qr_79", go = "_inputInert_4e6qr_100", vo = "_caret_4e6qr_104", bo = "_caretError_4e6qr_123", wo = "_describedBy_4e6qr_144", C = {
  root: ao,
  keypad: co,
  field: uo,
  measure: _o,
  display: mo,
  input: fo,
  fieldHasValue: po,
  displayActive: ho,
  displayError: yo,
  inputInert: go,
  caret: vo,
  caretError: bo,
  describedBy: wo
};
function xo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const be = 2, ko = 2;
function Eo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), l = Number.parseFloat(o.fontSize), r = Number.isFinite(l) ? l * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -r;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = a.measureText(h);
    return c - _.actualBoundingBoxLeft - be - ko;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + be;
}
function we(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Ur = ue(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: l,
  mode: r = "auto",
  focusOnOpen: i = !0,
  inputRef: a,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: f
}, h) {
  const _ = lo(), m = (r === "auto" ? _ : r) === "keypad", E = z(), g = N(null), v = N(null), y = N(null), [p, k] = j(!1), [$, F] = j(0), [V, le] = j(null), H = Gn(t), O = eo(t), D = !!l, Be = oe(
    (w) => {
      g.current = w, we(h, w), we(a, w);
    },
    [h, a]
  ), ie = N(!1);
  R(() => {
    if (ie.current) return;
    if (!i || m) {
      ie.current = !0;
      return;
    }
    const w = window.setTimeout(() => {
      ie.current = !0;
      const T = g.current;
      T?.focus({ preventScroll: !0 }), T && document.activeElement === T && k(!0);
    }, 0);
    return () => window.clearTimeout(w);
  }, [i, m]);
  const U = oe(() => {
    const w = g.current;
    if (!w) return;
    const T = Eo(w);
    F((Z) => Math.abs(Z - T) < 0.5 ? Z : T);
  }, []);
  return R(() => {
    if (!p) return;
    const w = () => {
      document.activeElement === g.current && U();
    };
    return document.addEventListener("selectionchange", w), () => document.removeEventListener("selectionchange", w);
  }, [p, U]), re(() => {
    p && U();
  }, [p, H, V, U]), re(() => {
    const w = v.current, T = y.current;
    if (!w || !T) return;
    const Z = () => {
      const Q = getComputedStyle(w), je = (parseFloat(Q.paddingLeft) || 0) + (parseFloat(Q.paddingRight) || 0), Te = w.clientWidth - je, Ae = Number(Q.getPropertyValue("--semantic-component-amount-font-size")) || Number(Q.getPropertyValue("--primitives-fontSize-4xl")), fe = xo(T.scrollWidth, Te, Ae);
      le((pe) => pe === fe ? pe : fe);
    };
    Z();
    const me = new ResizeObserver(Z);
    return me.observe(w), () => me.disconnect();
  }, [H]), /* @__PURE__ */ b(
    "div",
    {
      ref: v,
      className: [C.root, m ? C.keypad : "", c ? Le.shake : "", f].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ b(
          "span",
          {
            className: [C.field, O ? C.fieldHasValue : ""].filter(Boolean).join(" "),
            style: V === null ? void 0 : { "--amount-font-size": String(V) },
            children: [
              /* @__PURE__ */ s("span", { ref: y, className: C.measure, "aria-hidden": !0, children: H || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [C.display, O ? C.displayActive : "", D ? C.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: O ? H : "0"
                }
              ),
              /* @__PURE__ */ s(
                "input",
                {
                  ref: Be,
                  type: "text",
                  inputMode: m ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [C.input, m ? C.inputInert : ""].filter(Boolean).join(" "),
                  value: H,
                  onChange: (w) => n(Yn(w.target.value, H)),
                  "aria-label": o,
                  "aria-invalid": D || void 0,
                  "aria-describedby": D ? E : void 0,
                  readOnly: m,
                  tabIndex: m ? -1 : void 0,
                  onFocus: () => {
                    k(!0), U();
                  },
                  onBlur: () => k(!1)
                }
              ),
              p && !m ? /* @__PURE__ */ s(
                "span",
                {
                  className: [C.caret, D ? C.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        D ? /* @__PURE__ */ s("span", { id: E, className: C.describedBy, children: l }) : null
      ]
    }
  );
}), Lo = "_container_xcv1g_3", So = "_headerRow_xcv1g_10", No = "_stepName_xcv1g_16", Co = "_stepCount_xcv1g_25", $o = "_progressBar_xcv1g_34", Io = "_segment_xcv1g_40", Mo = "_active_xcv1g_47", Bo = "_error_xcv1g_51", jo = "_confirmed_xcv1g_55", A = {
  container: Lo,
  headerRow: So,
  stepName: No,
  stepCount: Co,
  progressBar: $o,
  segment: Io,
  active: Mo,
  error: Bo,
  confirmed: jo
};
function To({
  steps: e,
  currentStep: t,
  status: n = "default",
  flowLabel: o,
  hideStepCount: l = !1
}) {
  const r = o ? o.toUpperCase() : n === "confirmed" ? "CONFIRMATION" : e[t - 1]?.toUpperCase() ?? "", i = n === "confirmed" ? `STEP ${e.length} OF ${e.length}` : `STEP ${t} OF ${e.length}`;
  return /* @__PURE__ */ b("div", { className: A.container, children: [
    /* @__PURE__ */ b("div", { className: A.headerRow, children: [
      /* @__PURE__ */ s("span", { className: A.stepName, children: r }),
      l ? null : /* @__PURE__ */ s("span", { className: A.stepCount, children: i })
    ] }),
    /* @__PURE__ */ s("div", { className: A.progressBar, children: e.map((a, c) => {
      const d = c < t, f = [
        A.segment,
        n === "confirmed" && A.confirmed,
        n === "error" && d && A.error,
        n === "default" && d && A.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: f }, c);
    }) })
  ] });
}
const Ao = "_srOnly_1kuax_3", Ro = {
  srOnly: Ao
}, xe = 220, Ho = 260, $e = 260, Ie = 180, Do = 180, Fo = Ie + $e, Oo = "cubic-bezier(0.22, 1, 0.36, 1)", qo = {
  "--modal-content-exit-ms": `${Ho}ms`,
  "--modal-header-exit-ms": `${$e}ms`,
  "--modal-header-exit-delay": `${Ie}ms`,
  "--modal-overlay-exit-ms": `${Do}ms`,
  "--modal-overlay-exit-delay": `${Fo}ms`,
  "--modal-exit-easing": Oo
}, Wo = "_shell_ynml1_3", zo = "_shellSimple_ynml1_18", Po = "_shellImmersive_ynml1_28", Vo = "_headerImmersive_ynml1_41", Uo = "_headerSideSlot_ynml1_49", Zo = "_back_ynml1_50", Xo = "_headerCenter_ynml1_51", Yo = "_headerTitle_ynml1_55", Go = "_closeImmersive_ynml1_57", Ko = "_closeGhost_ynml1_61", Qo = "_contentImmersive_ynml1_68", Jo = "_contentExit_ynml1_74", er = "_stepBodyEnter_ynml1_81", tr = "_actionRowEnter_ynml1_82", nr = "_headerExit_ynml1_88", or = "_header_ynml1_41", rr = "_headerSimple_ynml1_129", sr = "_backIcon_ynml1_199", lr = "_headerNoSteps_ynml1_245", ir = "_logoSlot_ynml1_249", ar = "_logo_ynml1_249", cr = "_logoLight_ynml1_261", dr = "_logoDark_ynml1_269", ur = "_stepsWrap_ynml1_273", _r = "_content_ynml1_68", mr = "_contentSimple_ynml1_299", fr = "_stepShell_ynml1_319", pr = "_stepShellFollowup_ynml1_327", hr = "_stepShellExit_ynml1_331", u = {
  shell: Wo,
  shellSimple: zo,
  shellImmersive: Po,
  headerImmersive: Vo,
  headerSideSlot: Uo,
  back: Zo,
  headerCenter: Xo,
  headerTitle: Yo,
  closeImmersive: Go,
  closeGhost: Ko,
  contentImmersive: Qo,
  contentExit: Jo,
  stepBodyEnter: er,
  actionRowEnter: tr,
  headerExit: nr,
  header: or,
  headerSimple: rr,
  backIcon: sr,
  headerNoSteps: lr,
  logoSlot: ir,
  logo: ar,
  logoLight: cr,
  logoDark: dr,
  stepsWrap: ur,
  content: _r,
  contentSimple: mr,
  stepShell: fr,
  stepShellFollowup: pr,
  stepShellExit: hr
}, Zr = u.actionRowEnter, Xr = u.stepBodyEnter;
function Yr({
  steps: e,
  currentStep: t,
  status: n = "default",
  flowLabel: o = "Deposit",
  hideStepCount: l = !1,
  hideSteps: r = !1,
  chrome: i = "default",
  surface: a = "default",
  headerTitle: c,
  headerCenter: d,
  onBack: f,
  exiting: h = !1,
  onClose: _,
  closeButtonRef: x,
  children: m
}) {
  const E = N(null), g = x ?? E, v = i === "simple", y = a === "immersive", p = [
    u.header,
    (r || v) && u.headerNoSteps,
    v && u.headerSimple,
    y && u.headerImmersive,
    h && u.headerExit
  ].filter(Boolean).join(" "), k = [
    u.shell,
    v && u.shellSimple,
    y && u.shellImmersive
  ].filter(Boolean).join(" "), $ = [
    u.content,
    v && u.contentSimple,
    y && u.contentImmersive,
    h && u.contentExit
  ].filter(Boolean).join(" "), F = [v && u.closeGhost, y && u.closeImmersive].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { className: k, style: h ? qo : void 0, children: [
    /* @__PURE__ */ s("header", { className: p, children: v ? /* @__PURE__ */ b(ne, { children: [
      f ? /* @__PURE__ */ s("button", { type: "button", className: u.back, onClick: f, "aria-label": "Back", children: /* @__PURE__ */ s(un, { className: u.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: u.headerSideSlot, "aria-hidden": !0 }),
      d ? /* @__PURE__ */ s("div", { className: u.headerCenter, children: d }) : /* @__PURE__ */ s("h1", { className: y ? Ro.srOnly : u.headerTitle, children: c !== void 0 ? c : o }),
      /* @__PURE__ */ s(
        he,
        {
          ref: g,
          variant: "frosted",
          size: "md",
          className: F,
          icon: /* @__PURE__ */ s(ce, { strokeWidth: 1.5, "aria-hidden": !0 }),
          "aria-label": "Close",
          onClick: _
        }
      )
    ] }) : /* @__PURE__ */ b(ne, { children: [
      /* @__PURE__ */ b("div", { className: u.logoSlot, children: [
        /* @__PURE__ */ s(ve, { variant: "mark", markTone: "brand", className: `${u.logo} ${u.logoDark}` }),
        /* @__PURE__ */ s(ve, { variant: "mark", markTone: "deep", className: `${u.logo} ${u.logoLight}` })
      ] }),
      r ? null : /* @__PURE__ */ s("div", { className: u.stepsWrap, children: /* @__PURE__ */ s(
        To,
        {
          steps: e,
          currentStep: t,
          status: n,
          flowLabel: n === "confirmed" ? void 0 : o,
          hideStepCount: l
        }
      ) }),
      /* @__PURE__ */ s(
        he,
        {
          ref: g,
          variant: "frosted",
          size: "md",
          icon: /* @__PURE__ */ s(ce, { strokeWidth: 1.5, "aria-hidden": !0 }),
          "aria-label": "Close",
          onClick: _
        }
      )
    ] }) }),
    /* @__PURE__ */ s("div", { className: $, children: m })
  ] });
}
function yr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Gr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const l = N(e), r = N(e), i = N("idle"), a = N(null), [c, d] = j(e), [f, h] = j(t), [_, x] = j("idle"), [m, E] = j(!1);
  function g(y) {
    l.current = y, r.current = y, i.current = "idle", d(y), h(o.current), x("idle");
  }
  re(() => {
    if (n || yr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== l.current && E(!0), g(e);
      return;
    }
    e !== l.current && (r.current = e, i.current !== "exit" && (i.current = "exit", x("exit"), a.current = window.setTimeout(() => {
      a.current = null, E(!0), g(r.current);
    }, xe)));
  }, [e, n]), re(() => {
    _ === "idle" && e === c && h(t);
  }, [t, _, e, c]), R(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const v = [
    u.stepShell,
    _ === "exit" ? u.stepShellExit : "",
    m && _ !== "exit" ? u.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "div",
    {
      className: v,
      style: { "--modal-step-exit-ms": `${xe}ms` },
      children: f
    }
  );
}
let K = 0, ee = null;
function gr() {
  if (K += 1, K > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ee = {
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
  if (K = Math.max(0, K - 1), K > 0 || ee === null) return;
  const { body: e, documentElement: t } = document, n = ee;
  ee = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function br(e) {
  R(() => {
    if (e)
      return gr(), vr;
  }, [e]);
}
const W = [];
let se = !1;
function Me(e) {
  if (e.key !== "Escape") return;
  const t = W[W.length - 1];
  t && (e.preventDefault(), t());
}
function wr() {
  se || (se = !0, document.addEventListener("keydown", Me));
}
function xr() {
  W.length === 0 && se && (document.removeEventListener("keydown", Me), se = !1);
}
function kr(e, t = !0) {
  const n = N(e);
  n.current = e, R(() => {
    if (!t) return;
    const o = () => n.current();
    return W.push(o), wr(), () => {
      const l = W.indexOf(o);
      l >= 0 && W.splice(l, 1), xr();
    };
  }, [t]);
}
const Er = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Lr(e) {
  return Array.from(e.querySelectorAll(Er)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Sr(e, t = !0) {
  R(() => {
    if (!t || !e.current) return;
    function o(l) {
      if (l.key !== "Tab" || !e.current) return;
      const r = Lr(e.current);
      if (r.length === 0) {
        l.preventDefault();
        return;
      }
      const i = r[0], a = r[r.length - 1], c = document.activeElement;
      if (l.shiftKey) {
        (c === i || !e.current.contains(c)) && (l.preventDefault(), a?.focus());
        return;
      }
      c === a && (l.preventDefault(), i?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let te = 0;
const de = /* @__PURE__ */ new Set();
function Nr(e) {
  return de.add(e), () => de.delete(e);
}
function ke() {
  return te;
}
function Ee() {
  de.forEach((e) => e());
}
function Kr() {
  return te += 1, Ee(), () => {
    te = Math.max(0, te - 1), Ee();
  };
}
function Cr() {
  return _e(Nr, ke, ke);
}
function $r(e) {
  const t = N(null);
  R(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ir = "_overlay_rq9zr_3", Mr = "_overlaySkipEnter_rq9zr_24", Br = "_overlayExiting_rq9zr_29", jr = "_dialog_rq9zr_34", J = {
  overlay: Ir,
  overlaySkipEnter: Mr,
  overlayExiting: Br,
  dialog: jr
};
function Qr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: l = !1,
  style: r,
  children: i
}) {
  const a = N(null), c = Cr(), d = c === 0;
  br(!0), $r(!0), kr(n, !t), Sr(a, d && !t), R(() => {
    if (t || !d) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, d, o]);
  const f = [
    J.overlay,
    l && J.overlaySkipEnter,
    t && J.overlayExiting
  ].filter(Boolean).join(" ");
  return Pe(
    /* @__PURE__ */ s("div", { className: f, style: r, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": c > 0 ? !0 : void 0,
        className: J.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Jr = Le.shake;
export {
  Ur as AmountInput,
  ve as ArmadaLogo,
  Dr as Button,
  bn as ClearButton,
  Qr as FlowModalOverlay,
  he as IconButton,
  to as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Ce as MOBILE_LAYOUT_QUERY,
  Yr as ModalShell,
  Gr as ModalStepSwitch,
  zr as NumericKeypad,
  Se as Spinner,
  To as Steps,
  Fr as Text,
  Wr as TextArea,
  qr as TextField,
  Or as Tooltip,
  Jn as applyKeypadBackspace,
  Qn as applyKeypadDecimal,
  Kn as applyKeypadDigit,
  Pr as applyKeypadKey,
  Gn as formatAmountInputDisplay,
  eo as hasActiveAmount,
  Jr as incompleteCtaShakeClass,
  Zr as modalActionRowEnter,
  Xr as modalStepBodyEnter,
  Kr as registerNestedDialog,
  Yn as sanitizeAmountEdit,
  P as sanitizeAmountInput,
  lo as useAmountEntryMode,
  br as useBodyScrollLock,
  kr as useEscapeKey,
  Sr as useFocusTrap,
  so as useMobileLayout,
  Cr as useNestedDialogCount,
  Vr as useNudgeShake,
  $r as useRestoreFocus
};
