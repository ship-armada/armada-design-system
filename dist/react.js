import { jsx as r, jsxs as w, Fragment as se } from "react/jsx-runtime";
import * as H from "react";
import { useMemo as Xe, forwardRef as ge, useId as U, useSyncExternalStore as ve, useRef as E, useState as $, useEffect as F, isValidElement as Ke, cloneElement as Ye, useCallback as fe, useLayoutEffect as le } from "react";
import { useFloating as Ge, autoUpdate as Qe, offset as Je, flip as et, shift as tt } from "@floating-ui/react";
import { createPortal as we } from "react-dom";
const nt = "_shake_1hdv3_2", qe = {
  shake: nt
}, ot = "_spinner_1ijdj_3", rt = "_ring_1ijdj_10", st = "_md_1ijdj_14", lt = "_sm_1ijdj_24", at = "_lavender_1ijdj_34", it = "_current_1ijdj_38", ct = "_tick_1ijdj_42", dt = "_tickSweep_1ijdj_1", Y = {
  spinner: ot,
  ring: rt,
  md: st,
  sm: lt,
  lavender: at,
  current: it,
  tick: ct,
  tickSweep: dt,
  static: "_static_1ijdj_92"
}, ut = { sm: 12, md: 24 };
function Pe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = ut[e], s = Xe(() => Array.from({ length: o }, (a, i) => i), [o]), l = [Y.spinner, Y[e], Y[t], n === "static" ? Y.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: l,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: Y.ring, children: s.map((a) => /* @__PURE__ */ r("span", { className: Y.tick, style: { "--i": a } }, a)) })
    }
  );
}
const _t = "_btn_1gxj9_4", ft = "_sm_1gxj9_28", mt = "_md_1gxj9_35", ht = "_lg_1gxj9_42", pt = "_leading_1gxj9_49", bt = "_trailing_1gxj9_52", yt = "_icon_1gxj9_56", gt = "_primary_1gxj9_80", vt = "_hero_1gxj9_85", wt = "_secondary_1gxj9_95", kt = "_panel_1gxj9_100", xt = "_ghost_1gxj9_105", St = "_loading_1gxj9_110", Et = "_notReady_1gxj9_115", Nt = "_disabled_1gxj9_120", D = {
  btn: _t,
  sm: ft,
  md: mt,
  lg: ht,
  leading: pt,
  trailing: bt,
  icon: yt,
  primary: gt,
  hero: vt,
  secondary: wt,
  panel: kt,
  ghost: xt,
  loading: St,
  notReady: Et,
  disabled: Nt
};
function Ct({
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
  href: _,
  target: b,
  rel: u,
  onClick: y,
  type: f = "button",
  className: g
}) {
  const v = l != null || a, m = c && !i, x = [
    D.btn,
    D[e],
    D[t],
    n === "panel" && D.panel,
    s != null && D.leading,
    v && D.trailing,
    a && D.loading,
    i && D.disabled,
    m && !a && D.notReady,
    g ?? ""
  ].filter(Boolean).join(" "), h = (j) => {
    if (a || i) {
      j.preventDefault();
      return;
    }
    if (c) {
      j.preventDefault(), d?.();
      return;
    }
    y?.();
  }, k = /* @__PURE__ */ w(se, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    v ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Pe, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: i ? void 0 : _,
      target: b,
      rel: u,
      "aria-disabled": i || m ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: i ? -1 : void 0,
      onClick: h,
      children: k
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: f,
      className: x,
      disabled: i,
      "aria-disabled": m ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: h,
      children: k
    }
  );
}
const Lt = "_button_2bqdl_4", jt = "_circle_2bqdl_22", $t = "_sm_2bqdl_36", Bt = "_md_2bqdl_52", Mt = "_lg_2bqdl_57", It = "_icon_2bqdl_62", Rt = "_label_2bqdl_87", Ft = "_primary_2bqdl_91", Tt = "_hero_2bqdl_96", Ht = "_secondary_2bqdl_106", At = "_panel_2bqdl_111", Dt = "_ghost_2bqdl_116", qt = "_loading_2bqdl_121", Pt = "_notReady_2bqdl_126", Wt = "_disabled_2bqdl_131", P = {
  button: Lt,
  circle: jt,
  sm: $t,
  md: Bt,
  lg: Mt,
  icon: It,
  label: Rt,
  primary: Ft,
  hero: Tt,
  secondary: Ht,
  panel: At,
  ghost: Dt,
  loading: qt,
  notReady: Pt,
  disabled: Wt
}, ke = ge(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: l,
  "aria-label": a,
  loading: i = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: _,
  onClick: b,
  type: u = "button",
  className: y
}, f) {
  const g = d && !c, v = [
    P.button,
    P[t],
    P[n],
    o === "panel" && P.panel,
    i && P.loading,
    c && P.disabled,
    g && !i && P.notReady,
    y ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "button",
    {
      ref: f,
      type: u,
      className: v,
      onClick: (x) => {
        if (i || c) {
          x.preventDefault();
          return;
        }
        if (d) {
          x.preventDefault(), _?.();
          return;
        }
        b?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: P.circle, children: /* @__PURE__ */ r("span", { className: P.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(Pe, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${P.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function zt(e) {
  return `armada-text-${e}`;
}
const Ot = "_root_14vmn_3", Vt = "_primary_14vmn_7", Ut = "_secondary_14vmn_11", Zt = "_muted_14vmn_15", Be = {
  root: Ot,
  primary: Vt,
  secondary: Ut,
  muted: Zt
};
function Os({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [zt(e), Be.root, Be[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Xt = "_gem_11k5t_3", Kt = "_deep_11k5t_10", Yt = "_current_11k5t_17", Gt = "_auto_11k5t_24", Qt = "_wordmark_11k5t_31", Me = {
  gem: Xt,
  deep: Kt,
  current: Yt,
  auto: Gt,
  wordmark: Qt
}, Jt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], en = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function tn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${U().replace(/:/g, "")}-sunrise`, a = `url(#${l})`, i = [Me[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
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
        Jt.map((d) => /* @__PURE__ */ r("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: en, className: Me.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ w("linearGradient", { id: l, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const We = "(hover: hover) and (pointer: fine)";
function nn(e) {
  const t = window.matchMedia(We);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function on() {
  return window.matchMedia(We).matches;
}
function rn() {
  return !0;
}
function sn() {
  return ve(nn, on, rn);
}
const ln = "_wrapper_g3fmr_4", an = "_tooltip_g3fmr_10", cn = "_enter_g3fmr_30", dn = "_centered_g3fmr_47", un = "_centeredText_g3fmr_58", _n = "_rich_g3fmr_69", fn = "_title_g3fmr_77", mn = "_description_g3fmr_85", hn = "_bulletList_g3fmr_94", pn = "_bulletItem_g3fmr_103", bn = "_bulletDot_g3fmr_109", yn = "_bulletText_g3fmr_118", gn = "_action_g3fmr_126", vn = "_actionText_g3fmr_142", wn = "_tail_g3fmr_154", I = {
  wrapper: ln,
  tooltip: an,
  enter: cn,
  centered: dn,
  centeredText: un,
  rich: _n,
  title: fn,
  description: mn,
  bulletList: hn,
  bulletItem: pn,
  bulletDot: bn,
  bulletText: yn,
  action: gn,
  actionText: vn,
  tail: wn
}, pe = 8;
function Vs(e) {
  const t = U(), n = E(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, a = sn(), [i, c] = $(!1), d = l ? !!e.open : i, _ = () => c(!0), b = () => c(!1), { refs: u, floatingStyles: y, isPositioned: f, placement: g } = Ge({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Je(pe), et({ padding: pe }), tt({ padding: pe })],
    whileElementsMounted: Qe
  });
  F(() => {
    if (l || a || !d) return;
    function h(k) {
      const j = n.current;
      j && (k.target instanceof Node && j.contains(k.target) || c(!1));
    }
    return document.addEventListener("pointerdown", h), () => document.removeEventListener("pointerdown", h);
  }, [l, a, d]);
  const [v, m = "center"] = g.split("-"), x = (h) => {
    h.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ w(
    "div",
    {
      className: I.wrapper,
      onMouseEnter: !l && a ? _ : void 0,
      onMouseLeave: !l && a ? b : void 0,
      onClick: !l && !a ? () => c((h) => !h) : void 0,
      onFocus: !l && a && !o ? _ : void 0,
      onBlur: !l && a && !o ? b : void 0,
      onFocusCapture: !l && a && o ? _ : void 0,
      onBlurCapture: !l && a && o ? b : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (h) => {
        n.current = h;
        const k = h?.querySelector("[data-tooltip-anchor]");
        u.setReference(k ?? h);
      },
      children: [
        kn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ w(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...y, visibility: f ? "visible" : "hidden" },
            className: [
              I.tooltip,
              I.tail,
              f && I.enter,
              e.variant === "centered" && I.centered,
              e.variant === "rich" && I.rich,
              e.variant === "action" && I.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": v,
            "data-align": m,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: I.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: I.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ w(se, { children: [
                /* @__PURE__ */ r("p", { className: I.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: I.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: I.bulletList, children: e.bullets.map((h, k) => /* @__PURE__ */ w("li", { className: I.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: I.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: I.bulletText, children: h })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function kn(e, t) {
  if (!Ke(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ye(n, { "aria-describedby": o || void 0 });
}
function xn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ H.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ H.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ H.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const Sn = /* @__PURE__ */ H.forwardRef(xn);
function En({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ H.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ H.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ H.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Nn = /* @__PURE__ */ H.forwardRef(En);
function Cn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ H.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ H.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ H.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const he = /* @__PURE__ */ H.forwardRef(Cn), Ln = "_clear_1qww1_3", jn = "_hidden_1qww1_22", $n = "_wash_1qww1_28", Bn = "_panel_1qww1_33", Mn = "_icon_1qww1_48", ee = {
  clear: Ln,
  hidden: jn,
  wash: $n,
  panel: Bn,
  icon: Mn
};
function In({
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
      children: /* @__PURE__ */ r(he, { className: ee.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Rn = "_field_x0w5g_3", Fn = "_input_x0w5g_28", Tn = "_slot_x0w5g_35", Hn = "_label_x0w5g_36", An = "_labelled_x0w5g_42", Dn = "_sizeMd_x0w5g_46", qn = "_sizeLg_x0w5g_51", Pn = "_insetEnd_x0w5g_58", Wn = "_surfaceWash_x0w5g_70", zn = "_surfacePanel_x0w5g_74", On = "_inputUi_x0w5g_115", Vn = "_inputMono_x0w5g_122", Un = "_control_x0w5g_162", Zn = "_floating_x0w5g_183", R = {
  field: Rn,
  input: Fn,
  slot: Tn,
  label: Hn,
  labelled: An,
  sizeMd: Dn,
  sizeLg: qn,
  insetEnd: Pn,
  surfaceWash: Wn,
  surfacePanel: zn,
  inputUi: On,
  inputMono: Vn,
  control: Un,
  floating: Zn
}, Xn = {
  wash: R.surfaceWash,
  panel: R.surfacePanel
}, Us = ge(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: l,
  clearable: a = !1,
  clearAriaLabel: i = "Clear",
  onClear: c,
  className: d,
  id: _,
  type: b = "text",
  value: u,
  defaultValue: y,
  label: f,
  onInput: g,
  disabled: v,
  "aria-label": m,
  ...x
}, h) {
  const k = U(), j = _ ?? (f ? k : void 0), X = String(u ?? "").length > 0, [A, K] = $(
    () => String(y ?? "").length > 0
  ), p = u !== void 0 ? X : A, N = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: h,
      id: j,
      type: b,
      value: u,
      defaultValue: y,
      disabled: v,
      "aria-label": f ? void 0 : m,
      onInput: (B) => {
        u === void 0 && K(B.currentTarget.value.length > 0), g?.(B);
      },
      className: [R.input, o === "mono" ? R.inputMono : R.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ w(
    "span",
    {
      className: [
        R.field,
        t === "lg" ? R.sizeLg : R.sizeMd,
        Xn[n],
        f ? R.labelled : "",
        f && p ? R.floating : "",
        a && !v || l ? R.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: R.slot, "aria-hidden": !0, children: s }) : null,
        f ? /* @__PURE__ */ w("span", { className: R.control, children: [
          N,
          /* @__PURE__ */ r("label", { className: R.label, htmlFor: j, children: f })
        ] }) : N,
        a && !v ? /* @__PURE__ */ r(In, { surface: n, label: i, hidden: !X, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: R.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), Kn = "_root_k3c5z_3", Yn = "_input_k3c5z_10", Gn = "_surfaceWash_k3c5z_27", Qn = "_surfacePanel_k3c5z_31", Jn = "_count_k3c5z_71", te = {
  root: Kn,
  input: Yn,
  surfaceWash: Gn,
  surfacePanel: Qn,
  count: Jn
};
function Zs({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: l,
  "aria-describedby": a,
  ...i
}) {
  const c = U(), d = o ?? c, _ = U(), b = String(l ?? "").length, u = t && s != null, y = [a, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ w("div", { className: [te.root, n].filter(Boolean).join(" "), children: [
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
    u ? /* @__PURE__ */ w("p", { id: _, className: te.count, children: [
      b,
      "/",
      s
    ] }) : null
  ] });
}
const eo = "_root_dxxim_3", to = "_rootFullWidth_dxxim_13", no = "_key_dxxim_17", oo = "_keyBackspace_dxxim_54", ro = "_backspaceIcon_dxxim_58", ne = {
  root: eo,
  rootFullWidth: to,
  key: no,
  keyBackspace: oo,
  backspaceIcon: ro
}, so = [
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
function Xs({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ne.root, n && ne.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: so.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [ne.key, l && ne.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(Nn, { className: ne.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function Q(e) {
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
function lo(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function ao(e, t) {
  const n = lo(e, t);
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
function io(e, t) {
  return Q(ao(e, t));
}
function co(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function uo(e, t) {
  return /^\d$/.test(t) ? Q(`${e}${t}`) : Q(e);
}
function _o(e) {
  return e ? e.includes(".") ? Q(e) : Q(`${e}.`) : "0.";
}
function fo(e) {
  return e ? Q(e.slice(0, -1)) : "";
}
function Ks(e, t) {
  return t === "backspace" ? fo(e) : t === "." ? _o(e) : uo(e, t);
}
function mo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const ho = 479, ze = `(max-width: ${ho}px)`;
function po(e) {
  const t = window.matchMedia(ze);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function bo() {
  return window.matchMedia(ze).matches;
}
function yo() {
  return !1;
}
function go() {
  return ve(po, bo, yo);
}
function vo(e = typeof window > "u" ? "" : window.location.search) {
  const t = go(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function wo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ys() {
  const [e, t] = $(!1), n = fe(() => {
    wo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = fe((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const ko = "_root_4e6qr_3", xo = "_keypad_4e6qr_10", So = "_field_4e6qr_16", Eo = "_measure_4e6qr_31", No = "_display_4e6qr_44", Co = "_input_4e6qr_45", Lo = "_fieldHasValue_4e6qr_70", jo = "_displayActive_4e6qr_74", $o = "_displayError_4e6qr_79", Bo = "_inputInert_4e6qr_100", Mo = "_caret_4e6qr_104", Io = "_caretError_4e6qr_123", Ro = "_describedBy_4e6qr_144", T = {
  root: ko,
  keypad: xo,
  field: So,
  measure: Eo,
  display: No,
  input: Co,
  fieldHasValue: Lo,
  displayActive: jo,
  displayError: $o,
  inputInert: Bo,
  caret: Mo,
  caretError: Io,
  describedBy: Ro
};
function Fo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ie = 2, To = 2;
function Ho(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, i = document.createElement("canvas").getContext("2d");
  if (!i) return n ? 0 : -4;
  i.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const b = e.value.slice(t) || "0", u = i.measureText(b);
    return c - u.actualBoundingBoxLeft - Ie - To;
  }
  const d = i.measureText(n);
  return c + d.actualBoundingBoxRight + Ie;
}
function Re(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Gs = ge(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: l = "auto",
  focusOnOpen: a = !0,
  inputRef: i,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: _
}, b) {
  const u = vo(), f = (l === "auto" ? u : l) === "keypad", g = U(), v = E(null), m = E(null), x = E(null), [h, k] = $(!1), [j, X] = $(0), [A, K] = $(null), p = co(t), N = mo(t), B = !!s, q = fe(
    (C) => {
      v.current = C, Re(b, C), Re(i, C);
    },
    [b, i]
  ), W = E(!1);
  F(() => {
    if (W.current) return;
    if (!a || f) {
      W.current = !0;
      return;
    }
    const C = window.setTimeout(() => {
      W.current = !0;
      const z = v.current;
      z?.focus({ preventScroll: !0 }), z && document.activeElement === z && k(!0);
    }, 0);
    return () => window.clearTimeout(C);
  }, [a, f]);
  const M = fe(() => {
    const C = v.current;
    if (!C) return;
    const z = Ho(C);
    X((J) => Math.abs(J - z) < 0.5 ? J : z);
  }, []);
  return F(() => {
    if (!h) return;
    const C = () => {
      document.activeElement === v.current && M();
    };
    return document.addEventListener("selectionchange", C), () => document.removeEventListener("selectionchange", C);
  }, [h, M]), le(() => {
    h && M();
  }, [h, p, A, M]), le(() => {
    const C = m.current, z = x.current;
    if (!C || !z) return;
    const J = () => {
      const ae = getComputedStyle(C), Ve = (parseFloat(ae.paddingLeft) || 0) + (parseFloat(ae.paddingRight) || 0), Ue = C.clientWidth - Ve, Ze = Number(ae.getPropertyValue("--semantic-component-amount-font-size")) || Number(ae.getPropertyValue("--primitives-fontSize-4xl")), je = Fo(z.scrollWidth, Ue, Ze);
      K(($e) => $e === je ? $e : je);
    };
    J();
    const Le = new ResizeObserver(J);
    return Le.observe(C), () => Le.disconnect();
  }, [p]), /* @__PURE__ */ w(
    "div",
    {
      ref: m,
      className: [T.root, f ? T.keypad : "", c ? qe.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ w(
          "span",
          {
            className: [T.field, N ? T.fieldHasValue : ""].filter(Boolean).join(" "),
            style: A === null ? void 0 : { "--amount-font-size": String(A) },
            children: [
              /* @__PURE__ */ r("span", { ref: x, className: T.measure, "aria-hidden": !0, children: p || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [T.display, N ? T.displayActive : "", B ? T.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: N ? p : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: q,
                  type: "text",
                  inputMode: f ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [T.input, f ? T.inputInert : ""].filter(Boolean).join(" "),
                  value: p,
                  onChange: (C) => n(io(C.target.value, p)),
                  "aria-label": o,
                  "aria-invalid": B || void 0,
                  "aria-describedby": B ? g : void 0,
                  readOnly: f,
                  tabIndex: f ? -1 : void 0,
                  onFocus: () => {
                    k(!0), M();
                  },
                  onBlur: () => k(!1)
                }
              ),
              h && !f ? /* @__PURE__ */ r(
                "span",
                {
                  className: [T.caret, B ? T.caretError : ""].filter(Boolean).join(" "),
                  style: { left: j },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        B ? /* @__PURE__ */ r("span", { id: g, className: T.describedBy, children: s }) : null
      ]
    }
  );
}), Ao = "_container_1w8ub_3", Do = "_headerRow_1w8ub_10", qo = "_stepName_1w8ub_16", Po = "_stepCount_1w8ub_25", Wo = "_progressBar_1w8ub_34", zo = "_segment_1w8ub_40", Oo = "_active_1w8ub_47", Vo = "_error_1w8ub_51", Uo = "_confirmed_1w8ub_55", O = {
  container: Ao,
  headerRow: Do,
  stepName: qo,
  stepCount: Po,
  progressBar: Wo,
  segment: zo,
  active: Oo,
  error: Vo,
  confirmed: Uo
};
function Zo({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const l = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ w("div", { className: O.container, children: [
    /* @__PURE__ */ w("div", { className: O.headerRow, children: [
      /* @__PURE__ */ r("span", { className: O.stepName, children: l }),
      s ? null : /* @__PURE__ */ r("span", { className: O.stepCount, children: a })
    ] }),
    /* @__PURE__ */ r("div", { className: O.progressBar, children: e.map((i, c) => {
      const d = c < t, _ = [
        O.segment,
        n === "confirmed" && O.confirmed,
        n === "error" && d && O.error,
        n === "default" && d && O.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: _ }, c);
    }) })
  ] });
}
const Xo = "_srOnly_1kuax_3", Ko = {
  srOnly: Xo
}, Yo = 220, Go = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Qo = "_shell_1blb6_3", Jo = "_shellSimple_1blb6_20", er = "_shellImmersive_1blb6_29", tr = "_headerImmersive_1blb6_34", nr = "_headerSideSlot_1blb6_42", or = "_back_1blb6_43", rr = "_headerCenter_1blb6_44", sr = "_close_1blb6_48", lr = "_contentImmersive_1blb6_54", ar = "_contentExit_1blb6_60", ir = "_stepBodyEnter_1blb6_67", cr = "_actionRowEnter_1blb6_68", dr = "_headerExit_1blb6_74", ur = "_header_1blb6_34", _r = "_headerSimple_1blb6_116", fr = "_headerTitle_1blb6_138", mr = "_backIcon_1blb6_186", hr = "_headerNoSteps_1blb6_232", pr = "_logoSlot_1blb6_236", br = "_logo_1blb6_236", yr = "_stepsWrap_1blb6_247", gr = "_content_1blb6_54", vr = "_contentSimple_1blb6_263", wr = "_stepShell_1blb6_282", kr = "_stepShellFollowup_1blb6_290", xr = "_stepShellExit_1blb6_294", S = {
  shell: Qo,
  shellSimple: Jo,
  shellImmersive: er,
  headerImmersive: tr,
  headerSideSlot: nr,
  back: or,
  headerCenter: rr,
  close: sr,
  contentImmersive: lr,
  contentExit: ar,
  stepBodyEnter: ir,
  actionRowEnter: cr,
  headerExit: dr,
  header: ur,
  headerSimple: _r,
  headerTitle: fr,
  backIcon: mr,
  headerNoSteps: hr,
  logoSlot: pr,
  logo: br,
  stepsWrap: yr,
  content: gr,
  contentSimple: vr,
  stepShell: wr,
  stepShellFollowup: kr,
  stepShellExit: xr
}, Qs = S.actionRowEnter, Js = S.stepBodyEnter;
function Sr({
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
  exiting: _ = !1,
  onClose: b,
  closeButtonRef: u,
  children: y
}) {
  const f = E(null), g = u ?? f, v = a === "simple", m = i === "immersive", x = [
    S.header,
    (l || v) && S.headerNoSteps,
    v && S.headerSimple,
    m && S.headerImmersive,
    _ && S.headerExit
  ].filter(Boolean).join(" "), h = [
    S.shell,
    v && S.shellSimple,
    m && S.shellImmersive
  ].filter(Boolean).join(" "), k = [
    S.content,
    v && S.contentSimple,
    m && S.contentImmersive,
    _ && S.contentExit
  ].filter(Boolean).join(" "), j = /* @__PURE__ */ r(
    ke,
    {
      ref: g,
      variant: m ? "secondary" : "ghost",
      size: "sm",
      className: m ? S.close : void 0,
      icon: /* @__PURE__ */ r(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: b
    }
  );
  return /* @__PURE__ */ w("div", { className: h, style: _ ? Go : void 0, children: [
    /* @__PURE__ */ r("header", { className: x, children: v ? /* @__PURE__ */ w(se, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(Sn, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: m ? Ko.srOnly : S.headerTitle, children: o }),
      j
    ] }) : /* @__PURE__ */ w(se, { children: [
      /* @__PURE__ */ r("div", { className: S.logoSlot, children: /* @__PURE__ */ r(tn, { variant: "mark", tone: "auto", className: S.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: S.stepsWrap, children: /* @__PURE__ */ r(
        Zo,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      j
    ] }) }),
    /* @__PURE__ */ r("div", { className: k, children: y })
  ] });
}
function Er() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Nr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = E(t);
  o.current = t;
  const s = E(e), l = E(e), a = E("idle"), i = E(null), [c, d] = $(e), [_, b] = $(t), [u, y] = $("idle"), [f, g] = $(!1);
  function v(x) {
    s.current = x, l.current = x, a.current = "idle", d(x), b(o.current), y("idle");
  }
  le(() => {
    if (n || Er()) {
      i.current != null && (window.clearTimeout(i.current), i.current = null), e !== s.current && g(!0), v(e);
      return;
    }
    e !== s.current && (l.current = e, a.current !== "exit" && (a.current = "exit", y("exit"), i.current = window.setTimeout(() => {
      i.current = null, g(!0), v(l.current);
    }, Yo)));
  }, [e, n]), le(() => {
    u === "idle" && e === c && b(t);
  }, [t, u, e, c]), F(
    () => () => {
      i.current != null && window.clearTimeout(i.current);
    },
    []
  );
  const m = [
    S.stepShell,
    u === "exit" ? S.stepShellExit : "",
    f && u !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: m,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let re = 0, ue = null;
function Cr() {
  if (re += 1, re > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ue = {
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
function Lr() {
  if (re = Math.max(0, re - 1), re > 0 || ue === null) return;
  const { body: e, documentElement: t } = document, n = ue;
  ue = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function xe(e) {
  F(() => {
    if (e)
      return Cr(), Lr;
  }, [e]);
}
const G = [];
let me = !1;
function Oe(e) {
  if (e.key !== "Escape") return;
  const t = G[G.length - 1];
  t && (e.preventDefault(), t());
}
function jr() {
  me || (me = !0, document.addEventListener("keydown", Oe));
}
function $r() {
  G.length === 0 && me && (document.removeEventListener("keydown", Oe), me = !1);
}
function Se(e, t = !0) {
  const n = E(e);
  n.current = e, F(() => {
    if (!t) return;
    const o = () => n.current();
    return G.push(o), jr(), () => {
      const s = G.indexOf(o);
      s >= 0 && G.splice(s, 1), $r();
    };
  }, [t]);
}
const Br = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Mr(e) {
  return Array.from(e.querySelectorAll(Br)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Ee(e, t = !0) {
  F(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const l = Mr(e.current);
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
let _e = 0;
const ye = /* @__PURE__ */ new Set();
function Ir(e) {
  return ye.add(e), () => ye.delete(e);
}
function Fe() {
  return _e;
}
function Te() {
  ye.forEach((e) => e());
}
function el() {
  return _e += 1, Te(), () => {
    _e = Math.max(0, _e - 1), Te();
  };
}
function Ne() {
  return ve(Ir, Fe, Fe);
}
function Ce(e) {
  const t = E(null);
  F(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Rr = "_overlay_1mqtf_3", Fr = "_overlaySkipEnter_1mqtf_25", Tr = "_overlayExiting_1mqtf_30", Hr = "_dialog_1mqtf_43", ie = {
  overlay: Rr,
  overlaySkipEnter: Fr,
  overlayExiting: Tr,
  dialog: Hr
};
function Ar({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const a = E(null), i = Ne(), c = i === 0;
  xe(!0), Ce(!0), Se(n, !t), Ee(a, c && !t), F(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ie.overlay,
    s && ie.overlaySkipEnter,
    t && ie.overlayExiting
  ].filter(Boolean).join(" ");
  return we(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": i > 0 ? !0 : void 0,
        className: ie.dialog,
        tabIndex: -1,
        children: l
      }
    ) }),
    document.body
  );
}
const Dr = "_root_r2z1w_4", qr = "_slot_r2z1w_11", Pr = "_rootStack_r2z1w_18", ce = {
  root: Dr,
  slot: qr,
  rootStack: Pr
};
function de({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    Ct,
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
function tl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ce.root, o === "stack" && ce.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ w("footer", { className: s, children: [
    /* @__PURE__ */ r(de, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(de, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ w("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ce.slot, children: /* @__PURE__ */ r(de, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ce.slot, children: /* @__PURE__ */ r(de, { action: e, fallback: "primary" }) })
  ] });
}
const Wr = "_stepColumn_1wf9x_4", zr = "_stepColumnFill_1wf9x_13", He = {
  stepColumn: Wr,
  stepColumnFill: zr
};
function nl({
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
  headerCenter: _,
  onBack: b,
  fill: u = !1,
  children: y
}) {
  if (!e && !i) return null;
  const f = [He.stepColumn, u && He.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Ar, { label: n, exiting: i, onClose: t, children: /* @__PURE__ */ r(
    Sr,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: a,
      exiting: i,
      chrome: d,
      headerCenter: _,
      onBack: b,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(Nr, { stepKey: c, skipExit: i, children: /* @__PURE__ */ r("div", { className: f, children: y }) }) : /* @__PURE__ */ r("div", { className: f, children: y })
    }
  ) });
}
const Or = "_scrim_wkdda_3", Vr = "_scrimExit_wkdda_13", Ur = "_panel_wkdda_17", Zr = "_panelExit_wkdda_40", Xr = "_header_wkdda_44", Kr = "_title_wkdda_56", Yr = "_body_wkdda_70", Z = {
  scrim: Or,
  scrimExit: Vr,
  panel: Ur,
  panelExit: Zr,
  header: Xr,
  title: Kr,
  body: Yr
}, Ae = 240;
function Gr() {
  return typeof window > "u" ? Ae : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Ae;
}
function ol({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: l,
  bodyClassName: a,
  children: i
}) {
  const c = U(), d = E(null), [_, b] = $(e), [u, y] = $(!1), f = Ne(), g = f === 0;
  if (xe(e || u), Ce(_), Se(t, _ && !u), Ee(d, _ && g), F(() => {
    if (e) {
      b(!0), y(!1);
      return;
    }
    if (!_) return;
    const m = Gr();
    if (m === 0) {
      b(!1), y(!1);
      return;
    }
    y(!0);
    const x = window.setTimeout(() => {
      b(!1), y(!1);
    }, m);
    return () => window.clearTimeout(x);
  }, [e, _]), F(() => {
    !_ || u || !e || !g || d.current?.focus({ preventScroll: !0 });
  }, [_, u, e, g]), !_) return null;
  const v = [Z.panel, s, u && Z.panelExit].filter(Boolean).join(" ");
  return we(
    /* @__PURE__ */ r(
      "div",
      {
        className: [Z.scrim, u && Z.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ w(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": f > 0 ? !0 : void 0,
            className: v,
            tabIndex: -1,
            ref: d,
            onClick: (m) => m.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ w("div", { className: [Z.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: c, className: Z.title, children: n }),
                /* @__PURE__ */ r(
                  ke,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Qr = "_scrim_8iwa4_3", Jr = "_scrimExit_8iwa4_17", es = "_sheet_8iwa4_21", ts = "_sheetExit_8iwa4_41", ns = "_handleRow_8iwa4_45", os = "_handle_8iwa4_45", rs = "_header_8iwa4_59", ss = "_title_8iwa4_69", ls = "_body_8iwa4_83", V = {
  scrim: Qr,
  scrimExit: Jr,
  sheet: es,
  sheetExit: ts,
  handleRow: ns,
  handle: os,
  header: rs,
  title: ss,
  body: ls
}, De = 320;
function as() {
  return typeof window > "u" ? De : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : De;
}
function rl({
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
  const _ = U(), b = E(null), [u, y] = $(e), [f, g] = $(!1), v = E(n);
  v.current = n;
  const m = Ne(), x = m === 0;
  if (xe(e || f), Ce(u), Se(t, u && !f), Ee(b, u && x), F(() => {
    if (e) {
      y(!0), g(!1);
      return;
    }
    if (!u) return;
    const k = as();
    if (k === 0) {
      y(!1), g(!1), v.current?.();
      return;
    }
    g(!0);
    const j = window.setTimeout(() => {
      y(!1), g(!1), v.current?.();
    }, k);
    return () => window.clearTimeout(j);
  }, [e, u]), F(() => {
    !u || f || !e || !x || b.current?.focus({ preventScroll: !0 });
  }, [u, f, e, x]), !u) return null;
  const h = [V.sheet, a, f && V.sheetExit].filter(Boolean).join(" ");
  return we(
    /* @__PURE__ */ r(
      "div",
      {
        className: [V.scrim, f && V.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ w(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? _ : void 0,
            "aria-label": o ? void 0 : s,
            "aria-hidden": m > 0 ? !0 : void 0,
            className: h,
            tabIndex: -1,
            ref: b,
            onClick: (k) => k.stopPropagation(),
            children: [
              /* @__PURE__ */ r("div", { className: V.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: V.handle }) }),
              o ? /* @__PURE__ */ w("div", { className: [V.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: _, className: V.title, children: o }),
                l ? /* @__PURE__ */ r(
                  ke,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [V.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const is = "_surface_18vhj_1", cs = "_hero_18vhj_5", ds = "_featured_18vhj_15", us = "_subtle_18vhj_21", _s = "_item_18vhj_27", fs = "_subtlePanel_18vhj_33", ms = "_itemPanel_18vhj_37", hs = "_nested_18vhj_44", oe = {
  surface: is,
  hero: cs,
  featured: ds,
  subtle: us,
  item: _s,
  subtlePanel: fs,
  itemPanel: ms,
  nested: hs
};
function sl({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  ...s
}) {
  const l = t === "panel", a = [
    oe.surface,
    oe[e],
    l && e === "subtle" && oe.subtlePanel,
    l && e === "item" && oe.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(n, { className: a, ...s });
}
const ll = oe.nested, ps = "_tag_8jmbz_1", bs = "_dot_8jmbz_18", ys = "_active_8jmbz_25", gs = "_warning_8jmbz_26", vs = "_error_8jmbz_27", ws = "_neutral_8jmbz_28", ks = "_lavender_8jmbz_29", be = {
  tag: ps,
  dot: bs,
  active: ys,
  warning: gs,
  error: vs,
  neutral: ws,
  lavender: ks
};
function al({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ w("span", { className: [be.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ r("span", { className: [be.dot, be[t]].join(" ") }),
    e
  ] });
}
const xs = "_track_1tsp5_1", Ss = "_trackWash_1tsp5_11", Es = "_trackPanel_1tsp5_15", Ns = "_trackSm_1tsp5_19", Cs = "_trackMd_1tsp5_24", Ls = "_trackScroll_1tsp5_28", js = "_scroller_1tsp5_34", $s = "_scrollerFadeEnd_1tsp5_45", Bs = "_scrollerFadeStart_1tsp5_46", Ms = "_scrollerFadeBoth_1tsp5_47", Is = "_scrollRow_1tsp5_98", Rs = "_indicator_1tsp5_105", Fs = "_indicatorScroll_1tsp5_117", Ts = "_tab_1tsp5_133", Hs = "_tabScroll_1tsp5_153", As = "_tabSm_1tsp5_158", Ds = "_tabMd_1tsp5_168", L = {
  track: xs,
  trackWash: Ss,
  trackPanel: Es,
  trackSm: Ns,
  trackMd: Cs,
  trackScroll: Ls,
  scroller: js,
  scrollerFadeEnd: $s,
  scrollerFadeStart: Bs,
  scrollerFadeBoth: Ms,
  scrollRow: Is,
  indicator: Rs,
  indicatorScroll: Fs,
  tab: Ts,
  tabScroll: Hs,
  tabSm: As,
  tabMd: Ds
};
function il({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  layout: s = "equal",
  surface: l = "wash",
  panelIdPrefix: a,
  "aria-label": i,
  className: c
}) {
  const d = E(null), _ = E(null), b = E(null), u = E([]), [y, f] = $({ left: 0, width: 0 }), [g, v] = $({ start: !1, end: !1 }), m = Math.max(
    0,
    e.findIndex((p) => p.id === t)
  ), x = Math.max(e.length, 1), h = s === "scroll";
  le(() => {
    if (!h) return;
    function p() {
      const M = u.current[m];
      M && f({ left: M.offsetLeft, width: M.offsetWidth });
    }
    function N() {
      const M = _.current;
      if (!M) return;
      const C = M.scrollWidth - M.clientWidth;
      v({
        start: M.scrollLeft > 1,
        end: C - M.scrollLeft > 1
      });
    }
    p(), N();
    const B = b.current, q = _.current;
    if (!B || !q || typeof ResizeObserver > "u") return;
    const W = new ResizeObserver(() => {
      p(), N();
    });
    return W.observe(B), W.observe(q), q.addEventListener("scroll", N, { passive: !0 }), () => {
      W.disconnect(), q.removeEventListener("scroll", N);
    };
  }, [h, e, m, o]), F(() => {
    const p = d.current, N = u.current[m];
    !p || !N || p.contains(document.activeElement) && (N.focus(), h && N.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [h, m]);
  function k(p) {
    const N = e[p];
    N && n(N.id);
  }
  function j(p) {
    if (e.length !== 0) {
      if (p.key === "ArrowRight" || p.key === "ArrowDown") {
        p.preventDefault(), k((m + 1) % e.length);
        return;
      }
      if (p.key === "ArrowLeft" || p.key === "ArrowUp") {
        p.preventDefault(), k((m - 1 + e.length) % e.length);
        return;
      }
      if (p.key === "Home") {
        p.preventDefault(), k(0);
        return;
      }
      p.key === "End" && (p.preventDefault(), k(e.length - 1));
    }
  }
  const X = [
    L.track,
    l === "panel" ? L.trackPanel : L.trackWash,
    h ? L.trackScroll : o === "sm" ? L.trackSm : L.trackMd,
    c
  ].filter(Boolean).join(" "), A = a != null && a !== "", K = e.map((p, N) => {
    const B = p.id === t, q = A ? `${a}-${p.id}` : void 0;
    return /* @__PURE__ */ r(
      "button",
      {
        ref: (W) => {
          u.current[N] = W;
        },
        type: "button",
        role: A ? "tab" : "radio",
        id: q ? `${q}-tab` : void 0,
        "aria-selected": A ? B : void 0,
        "aria-checked": A ? void 0 : B,
        "aria-controls": q,
        tabIndex: B ? 0 : -1,
        className: [
          L.tab,
          o === "sm" ? L.tabSm : L.tabMd,
          h && L.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(p.id),
        children: p.label
      },
      p.id
    );
  });
  return /* @__PURE__ */ r(
    "div",
    {
      ref: d,
      className: X,
      role: A ? "tablist" : "radiogroup",
      "aria-label": i,
      onKeyDown: j,
      style: { "--segment-count": x },
      children: h ? /* @__PURE__ */ r(
        "div",
        {
          ref: _,
          className: [
            L.scroller,
            g.start && g.end && L.scrollerFadeBoth,
            g.start && !g.end && L.scrollerFadeStart,
            !g.start && g.end && L.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ w("div", { ref: b, className: L.scrollRow, children: [
            /* @__PURE__ */ r(
              "span",
              {
                className: [L.indicator, L.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${y.left}px)`,
                  width: y.width
                },
                "aria-hidden": !0
              }
            ),
            K
          ] })
        }
      ) : /* @__PURE__ */ w(se, { children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: L.indicator,
            style: { transform: `translateX(${m * 100}%)` },
            "aria-hidden": !0
          }
        ),
        K
      ] })
    }
  );
}
const cl = qe.shake;
export {
  Gs as AmountInput,
  tn as ArmadaLogo,
  De as BOTTOM_SHEET_EXIT_MS,
  rl as BottomSheet,
  Ct as Button,
  In as ClearButton,
  tl as FlowFooter,
  Ar as FlowModalOverlay,
  nl as FlowShell,
  ke as IconButton,
  ho as MOBILE_LAYOUT_MAX_WIDTH_PX,
  ze as MOBILE_LAYOUT_QUERY,
  Sr as ModalShell,
  Nr as ModalStepSwitch,
  Xs as NumericKeypad,
  Ae as SIDE_PANEL_EXIT_MS,
  il as SegmentedControl,
  ol as SidePanel,
  Pe as Spinner,
  Zo as Steps,
  sl as Surface,
  al as Tag,
  Os as Text,
  Zs as TextArea,
  Us as TextField,
  Vs as Tooltip,
  fo as applyKeypadBackspace,
  _o as applyKeypadDecimal,
  uo as applyKeypadDigit,
  Ks as applyKeypadKey,
  as as bottomSheetExitMs,
  co as formatAmountInputDisplay,
  mo as hasActiveAmount,
  cl as incompleteCtaShakeClass,
  Qs as modalActionRowEnter,
  Js as modalStepBodyEnter,
  el as registerNestedDialog,
  io as sanitizeAmountEdit,
  Q as sanitizeAmountInput,
  Gr as sidePanelExitMs,
  ll as surfaceNestedClass,
  vo as useAmountEntryMode,
  xe as useBodyScrollLock,
  Se as useEscapeKey,
  Ee as useFocusTrap,
  go as useMobileLayout,
  Ne as useNestedDialogCount,
  Ys as useNudgeShake,
  Ce as useRestoreFocus
};
