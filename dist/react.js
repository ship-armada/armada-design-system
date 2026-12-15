import { jsx as r, jsxs as w, Fragment as re } from "react/jsx-runtime";
import * as A from "react";
import { useMemo as Ze, forwardRef as ye, useId as V, useSyncExternalStore as ge, useRef as N, useState as M, useEffect as R, isValidElement as Xe, cloneElement as Ke, useCallback as _e, useLayoutEffect as se } from "react";
import { useFloating as Ye, autoUpdate as Ge, offset as Qe, flip as Je, shift as et } from "@floating-ui/react";
import { createPortal as ve } from "react-dom";
const tt = "_shake_1hdv3_2", De = {
  shake: tt
}, nt = "_spinner_1ijdj_3", ot = "_ring_1ijdj_10", rt = "_md_1ijdj_14", st = "_sm_1ijdj_24", lt = "_lavender_1ijdj_34", at = "_current_1ijdj_38", it = "_tick_1ijdj_42", ct = "_tickSweep_1ijdj_1", Y = {
  spinner: nt,
  ring: ot,
  md: rt,
  sm: st,
  lavender: lt,
  current: at,
  tick: it,
  tickSweep: ct,
  static: "_static_1ijdj_92"
}, dt = { sm: 12, md: 24 };
function qe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = dt[e], s = Ze(() => Array.from({ length: o }, (a, i) => i), [o]), l = [Y.spinner, Y[e], Y[t], n === "static" ? Y.static : ""].filter(Boolean).join(" ");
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
const ut = "_btn_1gxj9_4", _t = "_sm_1gxj9_28", ft = "_md_1gxj9_35", mt = "_lg_1gxj9_42", ht = "_leading_1gxj9_49", pt = "_trailing_1gxj9_52", bt = "_icon_1gxj9_56", yt = "_primary_1gxj9_80", gt = "_hero_1gxj9_85", vt = "_secondary_1gxj9_95", wt = "_panel_1gxj9_100", kt = "_ghost_1gxj9_105", xt = "_loading_1gxj9_110", St = "_notReady_1gxj9_115", Et = "_disabled_1gxj9_120", D = {
  btn: ut,
  sm: _t,
  md: ft,
  lg: mt,
  leading: ht,
  trailing: pt,
  icon: bt,
  primary: yt,
  hero: gt,
  secondary: vt,
  panel: wt,
  ghost: kt,
  loading: xt,
  notReady: St,
  disabled: Et
};
function Nt({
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
  target: p,
  rel: u,
  onClick: b,
  type: f = "button",
  className: y
}) {
  const g = l != null || a, m = c && !i, x = [
    D.btn,
    D[e],
    D[t],
    n === "panel" && D.panel,
    s != null && D.leading,
    g && D.trailing,
    a && D.loading,
    i && D.disabled,
    m && !a && D.notReady,
    y ?? ""
  ].filter(Boolean).join(" "), h = ($) => {
    if (a || i) {
      $.preventDefault();
      return;
    }
    if (c) {
      $.preventDefault(), d?.();
      return;
    }
    b?.();
  }, k = /* @__PURE__ */ w(re, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    g ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(qe, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: i ? void 0 : _,
      target: p,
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
const Ct = "_button_2bqdl_4", Lt = "_circle_2bqdl_22", $t = "_sm_2bqdl_36", Bt = "_md_2bqdl_52", Mt = "_lg_2bqdl_57", jt = "_icon_2bqdl_62", It = "_label_2bqdl_87", Rt = "_primary_2bqdl_91", Ft = "_hero_2bqdl_96", Tt = "_secondary_2bqdl_106", Ht = "_panel_2bqdl_111", At = "_ghost_2bqdl_116", Dt = "_loading_2bqdl_121", qt = "_notReady_2bqdl_126", Wt = "_disabled_2bqdl_131", q = {
  button: Ct,
  circle: Lt,
  sm: $t,
  md: Bt,
  lg: Mt,
  icon: jt,
  label: It,
  primary: Rt,
  hero: Ft,
  secondary: Tt,
  panel: Ht,
  ghost: At,
  loading: Dt,
  notReady: qt,
  disabled: Wt
}, we = ye(function({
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
  onClick: p,
  type: u = "button",
  className: b
}, f) {
  const y = d && !c, g = [
    q.button,
    q[t],
    q[n],
    o === "panel" && q.panel,
    i && q.loading,
    c && q.disabled,
    y && !i && q.notReady,
    b ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "button",
    {
      ref: f,
      type: u,
      className: g,
      onClick: (x) => {
        if (i || c) {
          x.preventDefault();
          return;
        }
        if (d) {
          x.preventDefault(), _?.();
          return;
        }
        p?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": y ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: q.circle, children: /* @__PURE__ */ r("span", { className: q.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(qe, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${q.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function Ot(e) {
  return `armada-text-${e}`;
}
const Pt = "_root_14vmn_3", zt = "_primary_14vmn_7", Vt = "_secondary_14vmn_11", Ut = "_muted_14vmn_15", Be = {
  root: Pt,
  primary: zt,
  secondary: Vt,
  muted: Ut
};
function Fs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [Ot(e), Be.root, Be[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Zt = "_gem_11k5t_3", Xt = "_deep_11k5t_10", Kt = "_current_11k5t_17", Yt = "_auto_11k5t_24", Gt = "_wordmark_11k5t_31", Me = {
  gem: Zt,
  deep: Xt,
  current: Kt,
  auto: Yt,
  wordmark: Gt
}, Qt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Jt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function en({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${V().replace(/:/g, "")}-sunrise`, a = `url(#${l})`, i = [Me[t], o].filter(Boolean).join(" ");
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
        Qt.map((d) => /* @__PURE__ */ r("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Jt, className: Me.wordmark }) : null,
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
function tn(e) {
  const t = window.matchMedia(We);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function nn() {
  return window.matchMedia(We).matches;
}
function on() {
  return !0;
}
function rn() {
  return ge(tn, nn, on);
}
const sn = "_wrapper_g3fmr_4", ln = "_tooltip_g3fmr_10", an = "_enter_g3fmr_30", cn = "_centered_g3fmr_47", dn = "_centeredText_g3fmr_58", un = "_rich_g3fmr_69", _n = "_title_g3fmr_77", fn = "_description_g3fmr_85", mn = "_bulletList_g3fmr_94", hn = "_bulletItem_g3fmr_103", pn = "_bulletDot_g3fmr_109", bn = "_bulletText_g3fmr_118", yn = "_action_g3fmr_126", gn = "_actionText_g3fmr_142", vn = "_tail_g3fmr_154", j = {
  wrapper: sn,
  tooltip: ln,
  enter: an,
  centered: cn,
  centeredText: dn,
  rich: un,
  title: _n,
  description: fn,
  bulletList: mn,
  bulletItem: hn,
  bulletDot: pn,
  bulletText: bn,
  action: yn,
  actionText: gn,
  tail: vn
}, he = 8;
function Ts(e) {
  const t = V(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, a = rn(), [i, c] = M(!1), d = l ? !!e.open : i, _ = () => c(!0), p = () => c(!1), { refs: u, floatingStyles: b, isPositioned: f, placement: y } = Ye({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Qe(he), Je({ padding: he }), et({ padding: he })],
    whileElementsMounted: Ge
  });
  R(() => {
    if (l || a || !d) return;
    function h(k) {
      const $ = n.current;
      $ && (k.target instanceof Node && $.contains(k.target) || c(!1));
    }
    return document.addEventListener("pointerdown", h), () => document.removeEventListener("pointerdown", h);
  }, [l, a, d]);
  const [g, m = "center"] = y.split("-"), x = (h) => {
    h.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ w(
    "div",
    {
      className: j.wrapper,
      onMouseEnter: !l && a ? _ : void 0,
      onMouseLeave: !l && a ? p : void 0,
      onClick: !l && !a ? () => c((h) => !h) : void 0,
      onFocus: !l && a && !o ? _ : void 0,
      onBlur: !l && a && !o ? p : void 0,
      onFocusCapture: !l && a && o ? _ : void 0,
      onBlurCapture: !l && a && o ? p : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (h) => {
        n.current = h;
        const k = h?.querySelector("[data-tooltip-anchor]");
        u.setReference(k ?? h);
      },
      children: [
        wn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ w(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...b, visibility: f ? "visible" : "hidden" },
            className: [
              j.tooltip,
              j.tail,
              f && j.enter,
              e.variant === "centered" && j.centered,
              e.variant === "rich" && j.rich,
              e.variant === "action" && j.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": g,
            "data-align": m,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: j.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: j.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ w(re, { children: [
                /* @__PURE__ */ r("p", { className: j.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: j.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: j.bulletList, children: e.bullets.map((h, k) => /* @__PURE__ */ w("li", { className: j.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: j.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: j.bulletText, children: h })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function wn(e, t) {
  if (!Xe(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ke(n, { "aria-describedby": o || void 0 });
}
function kn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ A.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ A.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ A.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const xn = /* @__PURE__ */ A.forwardRef(kn);
function Sn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ A.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ A.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ A.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const En = /* @__PURE__ */ A.forwardRef(Sn);
function Nn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ A.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ A.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ A.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const me = /* @__PURE__ */ A.forwardRef(Nn), Cn = "_clear_1qww1_3", Ln = "_hidden_1qww1_22", $n = "_wash_1qww1_28", Bn = "_panel_1qww1_33", Mn = "_icon_1qww1_48", ee = {
  clear: Cn,
  hidden: Ln,
  wash: $n,
  panel: Bn,
  icon: Mn
};
function jn({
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
const In = "_field_x0w5g_3", Rn = "_input_x0w5g_28", Fn = "_slot_x0w5g_35", Tn = "_label_x0w5g_36", Hn = "_labelled_x0w5g_42", An = "_sizeMd_x0w5g_46", Dn = "_sizeLg_x0w5g_51", qn = "_insetEnd_x0w5g_58", Wn = "_surfaceWash_x0w5g_70", On = "_surfacePanel_x0w5g_74", Pn = "_inputUi_x0w5g_115", zn = "_inputMono_x0w5g_122", Vn = "_control_x0w5g_162", Un = "_floating_x0w5g_183", I = {
  field: In,
  input: Rn,
  slot: Fn,
  label: Tn,
  labelled: Hn,
  sizeMd: An,
  sizeLg: Dn,
  insetEnd: qn,
  surfaceWash: Wn,
  surfacePanel: On,
  inputUi: Pn,
  inputMono: zn,
  control: Vn,
  floating: Un
}, Zn = {
  wash: I.surfaceWash,
  panel: I.surfacePanel
}, Hs = ye(function({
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
  type: p = "text",
  value: u,
  defaultValue: b,
  label: f,
  onInput: y,
  disabled: g,
  "aria-label": m,
  ...x
}, h) {
  const k = V(), $ = _ ?? (f ? k : void 0), K = String(u ?? "").length > 0, [z, v] = M(
    () => String(b ?? "").length > 0
  ), E = u !== void 0 ? K : z, H = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: h,
      id: $,
      type: p,
      value: u,
      defaultValue: b,
      disabled: g,
      "aria-label": f ? void 0 : m,
      onInput: (B) => {
        u === void 0 && v(B.currentTarget.value.length > 0), y?.(B);
      },
      className: [I.input, o === "mono" ? I.inputMono : I.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ w(
    "span",
    {
      className: [
        I.field,
        t === "lg" ? I.sizeLg : I.sizeMd,
        Zn[n],
        f ? I.labelled : "",
        f && E ? I.floating : "",
        a && !g || l ? I.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: I.slot, "aria-hidden": !0, children: s }) : null,
        f ? /* @__PURE__ */ w("span", { className: I.control, children: [
          H,
          /* @__PURE__ */ r("label", { className: I.label, htmlFor: $, children: f })
        ] }) : H,
        a && !g ? /* @__PURE__ */ r(jn, { surface: n, label: i, hidden: !K, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: I.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), Xn = "_root_k3c5z_3", Kn = "_input_k3c5z_10", Yn = "_surfaceWash_k3c5z_27", Gn = "_surfacePanel_k3c5z_31", Qn = "_count_k3c5z_71", te = {
  root: Xn,
  input: Kn,
  surfaceWash: Yn,
  surfacePanel: Gn,
  count: Qn
};
function As({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: l,
  "aria-describedby": a,
  ...i
}) {
  const c = V(), d = o ?? c, _ = V(), p = String(l ?? "").length, u = t && s != null, b = [a, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ w("div", { className: [te.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...i,
        id: d,
        value: l,
        maxLength: s,
        "aria-describedby": b,
        className: [te.input, e === "panel" ? te.surfacePanel : te.surfaceWash].join(" ")
      }
    ),
    u ? /* @__PURE__ */ w("p", { id: _, className: te.count, children: [
      p,
      "/",
      s
    ] }) : null
  ] });
}
const Jn = "_root_dxxim_3", eo = "_rootFullWidth_dxxim_13", to = "_key_dxxim_17", no = "_keyBackspace_dxxim_54", oo = "_backspaceIcon_dxxim_58", ne = {
  root: Jn,
  rootFullWidth: eo,
  key: to,
  keyBackspace: no,
  backspaceIcon: oo
}, ro = [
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
function Ds({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ne.root, n && ne.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: ro.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [ne.key, l && ne.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(En, { className: ne.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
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
function so(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function lo(e, t) {
  const n = so(e, t);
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
function ao(e, t) {
  return Q(lo(e, t));
}
function io(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function co(e, t) {
  return /^\d$/.test(t) ? Q(`${e}${t}`) : Q(e);
}
function uo(e) {
  return e ? e.includes(".") ? Q(e) : Q(`${e}.`) : "0.";
}
function _o(e) {
  return e ? Q(e.slice(0, -1)) : "";
}
function qs(e, t) {
  return t === "backspace" ? _o(e) : t === "." ? uo(e) : co(e, t);
}
function fo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const mo = 479, Oe = `(max-width: ${mo}px)`;
function ho(e) {
  const t = window.matchMedia(Oe);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function po() {
  return window.matchMedia(Oe).matches;
}
function bo() {
  return !1;
}
function yo() {
  return ge(ho, po, bo);
}
function go(e = typeof window > "u" ? "" : window.location.search) {
  const t = yo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function vo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ws() {
  const [e, t] = M(!1), n = _e(() => {
    vo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = _e((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const wo = "_root_4e6qr_3", ko = "_keypad_4e6qr_10", xo = "_field_4e6qr_16", So = "_measure_4e6qr_31", Eo = "_display_4e6qr_44", No = "_input_4e6qr_45", Co = "_fieldHasValue_4e6qr_70", Lo = "_displayActive_4e6qr_74", $o = "_displayError_4e6qr_79", Bo = "_inputInert_4e6qr_100", Mo = "_caret_4e6qr_104", jo = "_caretError_4e6qr_123", Io = "_describedBy_4e6qr_144", T = {
  root: wo,
  keypad: ko,
  field: xo,
  measure: So,
  display: Eo,
  input: No,
  fieldHasValue: Co,
  displayActive: Lo,
  displayError: $o,
  inputInert: Bo,
  caret: Mo,
  caretError: jo,
  describedBy: Io
};
function Ro(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const je = 2, Fo = 2;
function To(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, i = document.createElement("canvas").getContext("2d");
  if (!i) return n ? 0 : -4;
  i.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const p = e.value.slice(t) || "0", u = i.measureText(p);
    return c - u.actualBoundingBoxLeft - je - Fo;
  }
  const d = i.measureText(n);
  return c + d.actualBoundingBoxRight + je;
}
function Ie(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Os = ye(function({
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
}, p) {
  const u = go(), f = (l === "auto" ? u : l) === "keypad", y = V(), g = N(null), m = N(null), x = N(null), [h, k] = M(!1), [$, K] = M(0), [z, v] = M(null), E = io(t), H = fo(t), B = !!s, U = _e(
    (C) => {
      g.current = C, Ie(p, C), Ie(i, C);
    },
    [p, i]
  ), F = N(!1);
  R(() => {
    if (F.current) return;
    if (!a || f) {
      F.current = !0;
      return;
    }
    const C = window.setTimeout(() => {
      F.current = !0;
      const W = g.current;
      W?.focus({ preventScroll: !0 }), W && document.activeElement === W && k(!0);
    }, 0);
    return () => window.clearTimeout(C);
  }, [a, f]);
  const Z = _e(() => {
    const C = g.current;
    if (!C) return;
    const W = To(C);
    K((J) => Math.abs(J - W) < 0.5 ? J : W);
  }, []);
  return R(() => {
    if (!h) return;
    const C = () => {
      document.activeElement === g.current && Z();
    };
    return document.addEventListener("selectionchange", C), () => document.removeEventListener("selectionchange", C);
  }, [h, Z]), se(() => {
    h && Z();
  }, [h, E, z, Z]), se(() => {
    const C = m.current, W = x.current;
    if (!C || !W) return;
    const J = () => {
      const le = getComputedStyle(C), ze = (parseFloat(le.paddingLeft) || 0) + (parseFloat(le.paddingRight) || 0), Ve = C.clientWidth - ze, Ue = Number(le.getPropertyValue("--semantic-component-amount-font-size")) || Number(le.getPropertyValue("--primitives-fontSize-4xl")), Le = Ro(W.scrollWidth, Ve, Ue);
      v(($e) => $e === Le ? $e : Le);
    };
    J();
    const Ce = new ResizeObserver(J);
    return Ce.observe(C), () => Ce.disconnect();
  }, [E]), /* @__PURE__ */ w(
    "div",
    {
      ref: m,
      className: [T.root, f ? T.keypad : "", c ? De.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ w(
          "span",
          {
            className: [T.field, H ? T.fieldHasValue : ""].filter(Boolean).join(" "),
            style: z === null ? void 0 : { "--amount-font-size": String(z) },
            children: [
              /* @__PURE__ */ r("span", { ref: x, className: T.measure, "aria-hidden": !0, children: E || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [T.display, H ? T.displayActive : "", B ? T.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: H ? E : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: U,
                  type: "text",
                  inputMode: f ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [T.input, f ? T.inputInert : ""].filter(Boolean).join(" "),
                  value: E,
                  onChange: (C) => n(ao(C.target.value, E)),
                  "aria-label": o,
                  "aria-invalid": B || void 0,
                  "aria-describedby": B ? y : void 0,
                  readOnly: f,
                  tabIndex: f ? -1 : void 0,
                  onFocus: () => {
                    k(!0), Z();
                  },
                  onBlur: () => k(!1)
                }
              ),
              h && !f ? /* @__PURE__ */ r(
                "span",
                {
                  className: [T.caret, B ? T.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        B ? /* @__PURE__ */ r("span", { id: y, className: T.describedBy, children: s }) : null
      ]
    }
  );
}), Ho = "_container_1w8ub_3", Ao = "_headerRow_1w8ub_10", Do = "_stepName_1w8ub_16", qo = "_stepCount_1w8ub_25", Wo = "_progressBar_1w8ub_34", Oo = "_segment_1w8ub_40", Po = "_active_1w8ub_47", zo = "_error_1w8ub_51", Vo = "_confirmed_1w8ub_55", O = {
  container: Ho,
  headerRow: Ao,
  stepName: Do,
  stepCount: qo,
  progressBar: Wo,
  segment: Oo,
  active: Po,
  error: zo,
  confirmed: Vo
};
function Uo({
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
const Zo = "_srOnly_1kuax_3", Xo = {
  srOnly: Zo
}, Ko = 220, Yo = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Go = "_shell_1blb6_3", Qo = "_shellSimple_1blb6_20", Jo = "_shellImmersive_1blb6_29", er = "_headerImmersive_1blb6_34", tr = "_headerSideSlot_1blb6_42", nr = "_back_1blb6_43", or = "_headerCenter_1blb6_44", rr = "_close_1blb6_48", sr = "_contentImmersive_1blb6_54", lr = "_contentExit_1blb6_60", ar = "_stepBodyEnter_1blb6_67", ir = "_actionRowEnter_1blb6_68", cr = "_headerExit_1blb6_74", dr = "_header_1blb6_34", ur = "_headerSimple_1blb6_116", _r = "_headerTitle_1blb6_138", fr = "_backIcon_1blb6_186", mr = "_headerNoSteps_1blb6_232", hr = "_logoSlot_1blb6_236", pr = "_logo_1blb6_236", br = "_stepsWrap_1blb6_247", yr = "_content_1blb6_54", gr = "_contentSimple_1blb6_263", vr = "_stepShell_1blb6_282", wr = "_stepShellFollowup_1blb6_290", kr = "_stepShellExit_1blb6_294", S = {
  shell: Go,
  shellSimple: Qo,
  shellImmersive: Jo,
  headerImmersive: er,
  headerSideSlot: tr,
  back: nr,
  headerCenter: or,
  close: rr,
  contentImmersive: sr,
  contentExit: lr,
  stepBodyEnter: ar,
  actionRowEnter: ir,
  headerExit: cr,
  header: dr,
  headerSimple: ur,
  headerTitle: _r,
  backIcon: fr,
  headerNoSteps: mr,
  logoSlot: hr,
  logo: pr,
  stepsWrap: br,
  content: yr,
  contentSimple: gr,
  stepShell: vr,
  stepShellFollowup: wr,
  stepShellExit: kr
}, Ps = S.actionRowEnter, zs = S.stepBodyEnter;
function xr({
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
  onClose: p,
  closeButtonRef: u,
  children: b
}) {
  const f = N(null), y = u ?? f, g = a === "simple", m = i === "immersive", x = [
    S.header,
    (l || g) && S.headerNoSteps,
    g && S.headerSimple,
    m && S.headerImmersive,
    _ && S.headerExit
  ].filter(Boolean).join(" "), h = [
    S.shell,
    g && S.shellSimple,
    m && S.shellImmersive
  ].filter(Boolean).join(" "), k = [
    S.content,
    g && S.contentSimple,
    m && S.contentImmersive,
    _ && S.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ r(
    we,
    {
      ref: y,
      variant: m ? "secondary" : "ghost",
      size: "sm",
      className: m ? S.close : void 0,
      icon: /* @__PURE__ */ r(me, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: p
    }
  );
  return /* @__PURE__ */ w("div", { className: h, style: _ ? Yo : void 0, children: [
    /* @__PURE__ */ r("header", { className: x, children: g ? /* @__PURE__ */ w(re, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(xn, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: m ? Xo.srOnly : S.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ w(re, { children: [
      /* @__PURE__ */ r("div", { className: S.logoSlot, children: /* @__PURE__ */ r(en, { variant: "mark", tone: "auto", className: S.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: S.stepsWrap, children: /* @__PURE__ */ r(
        Uo,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      $
    ] }) }),
    /* @__PURE__ */ r("div", { className: k, children: b })
  ] });
}
function Sr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Er({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), l = N(e), a = N("idle"), i = N(null), [c, d] = M(e), [_, p] = M(t), [u, b] = M("idle"), [f, y] = M(!1);
  function g(x) {
    s.current = x, l.current = x, a.current = "idle", d(x), p(o.current), b("idle");
  }
  se(() => {
    if (n || Sr()) {
      i.current != null && (window.clearTimeout(i.current), i.current = null), e !== s.current && y(!0), g(e);
      return;
    }
    e !== s.current && (l.current = e, a.current !== "exit" && (a.current = "exit", b("exit"), i.current = window.setTimeout(() => {
      i.current = null, y(!0), g(l.current);
    }, Ko)));
  }, [e, n]), se(() => {
    u === "idle" && e === c && p(t);
  }, [t, u, e, c]), R(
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
let oe = 0, de = null;
function Nr() {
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
function Cr() {
  if (oe = Math.max(0, oe - 1), oe > 0 || de === null) return;
  const { body: e, documentElement: t } = document, n = de;
  de = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ke(e) {
  R(() => {
    if (e)
      return Nr(), Cr;
  }, [e]);
}
const G = [];
let fe = !1;
function Pe(e) {
  if (e.key !== "Escape") return;
  const t = G[G.length - 1];
  t && (e.preventDefault(), t());
}
function Lr() {
  fe || (fe = !0, document.addEventListener("keydown", Pe));
}
function $r() {
  G.length === 0 && fe && (document.removeEventListener("keydown", Pe), fe = !1);
}
function xe(e, t = !0) {
  const n = N(e);
  n.current = e, R(() => {
    if (!t) return;
    const o = () => n.current();
    return G.push(o), Lr(), () => {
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
function Se(e, t = !0) {
  R(() => {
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
let ue = 0;
const be = /* @__PURE__ */ new Set();
function jr(e) {
  return be.add(e), () => be.delete(e);
}
function Re() {
  return ue;
}
function Fe() {
  be.forEach((e) => e());
}
function Vs() {
  return ue += 1, Fe(), () => {
    ue = Math.max(0, ue - 1), Fe();
  };
}
function Ee() {
  return ge(jr, Re, Re);
}
function Ne(e) {
  const t = N(null);
  R(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ir = "_overlay_1mqtf_3", Rr = "_overlaySkipEnter_1mqtf_25", Fr = "_overlayExiting_1mqtf_30", Tr = "_dialog_1mqtf_43", ae = {
  overlay: Ir,
  overlaySkipEnter: Rr,
  overlayExiting: Fr,
  dialog: Tr
};
function Hr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const a = N(null), i = Ee(), c = i === 0;
  ke(!0), Ne(!0), xe(n, !t), Se(a, c && !t), R(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ae.overlay,
    s && ae.overlaySkipEnter,
    t && ae.overlayExiting
  ].filter(Boolean).join(" ");
  return ve(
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
const Ar = "_root_r2z1w_4", Dr = "_slot_r2z1w_11", qr = "_rootStack_r2z1w_18", ie = {
  root: Ar,
  slot: Dr,
  rootStack: qr
};
function ce({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    Nt,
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
function Us({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ie.root, o === "stack" && ie.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ w("footer", { className: s, children: [
    /* @__PURE__ */ r(ce, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(ce, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ w("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ie.slot, children: /* @__PURE__ */ r(ce, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ie.slot, children: /* @__PURE__ */ r(ce, { action: e, fallback: "primary" }) })
  ] });
}
const Wr = "_stepColumn_1wf9x_4", Or = "_stepColumnFill_1wf9x_13", Te = {
  stepColumn: Wr,
  stepColumnFill: Or
};
function Zs({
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
  onBack: p,
  fill: u = !1,
  children: b
}) {
  if (!e && !i) return null;
  const f = [Te.stepColumn, u && Te.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Hr, { label: n, exiting: i, onClose: t, children: /* @__PURE__ */ r(
    xr,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: a,
      exiting: i,
      chrome: d,
      headerCenter: _,
      onBack: p,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(Er, { stepKey: c, skipExit: i, children: /* @__PURE__ */ r("div", { className: f, children: b }) }) : /* @__PURE__ */ r("div", { className: f, children: b })
    }
  ) });
}
const Pr = "_scrim_wkdda_3", zr = "_scrimExit_wkdda_13", Vr = "_panel_wkdda_17", Ur = "_panelExit_wkdda_40", Zr = "_header_wkdda_44", Xr = "_title_wkdda_56", Kr = "_body_wkdda_70", X = {
  scrim: Pr,
  scrimExit: zr,
  panel: Vr,
  panelExit: Ur,
  header: Zr,
  title: Xr,
  body: Kr
}, He = 240;
function Yr() {
  return typeof window > "u" ? He : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : He;
}
function Xs({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: l,
  bodyClassName: a,
  children: i
}) {
  const c = V(), d = N(null), [_, p] = M(e), [u, b] = M(!1), f = Ee(), y = f === 0;
  if (ke(e || u), Ne(_), xe(t, _ && !u), Se(d, _ && y), R(() => {
    if (e) {
      p(!0), b(!1);
      return;
    }
    if (!_) return;
    const m = Yr();
    if (m === 0) {
      p(!1), b(!1);
      return;
    }
    b(!0);
    const x = window.setTimeout(() => {
      p(!1), b(!1);
    }, m);
    return () => window.clearTimeout(x);
  }, [e, _]), R(() => {
    !_ || u || !e || !y || d.current?.focus({ preventScroll: !0 });
  }, [_, u, e, y]), !_) return null;
  const g = [X.panel, s, u && X.panelExit].filter(Boolean).join(" ");
  return ve(
    /* @__PURE__ */ r(
      "div",
      {
        className: [X.scrim, u && X.scrimExit].filter(Boolean).join(" "),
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
            className: g,
            tabIndex: -1,
            ref: d,
            onClick: (m) => m.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ w("div", { className: [X.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: c, className: X.title, children: n }),
                /* @__PURE__ */ r(
                  we,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(me, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [X.body, a].filter(Boolean).join(" "), children: i })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Gr = "_scrim_8iwa4_3", Qr = "_scrimExit_8iwa4_17", Jr = "_sheet_8iwa4_21", es = "_sheetExit_8iwa4_41", ts = "_handleRow_8iwa4_45", ns = "_handle_8iwa4_45", os = "_header_8iwa4_59", rs = "_title_8iwa4_69", ss = "_body_8iwa4_83", P = {
  scrim: Gr,
  scrimExit: Qr,
  sheet: Jr,
  sheetExit: es,
  handleRow: ts,
  handle: ns,
  header: os,
  title: rs,
  body: ss
}, Ae = 320;
function ls() {
  return typeof window > "u" ? Ae : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Ae;
}
function Ks({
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
  const _ = V(), p = N(null), [u, b] = M(e), [f, y] = M(!1), g = N(n);
  g.current = n;
  const m = Ee(), x = m === 0;
  if (ke(e || f), Ne(u), xe(t, u && !f), Se(p, u && x), R(() => {
    if (e) {
      b(!0), y(!1);
      return;
    }
    if (!u) return;
    const k = ls();
    if (k === 0) {
      b(!1), y(!1), g.current?.();
      return;
    }
    y(!0);
    const $ = window.setTimeout(() => {
      b(!1), y(!1), g.current?.();
    }, k);
    return () => window.clearTimeout($);
  }, [e, u]), R(() => {
    !u || f || !e || !x || p.current?.focus({ preventScroll: !0 });
  }, [u, f, e, x]), !u) return null;
  const h = [P.sheet, a, f && P.sheetExit].filter(Boolean).join(" ");
  return ve(
    /* @__PURE__ */ r(
      "div",
      {
        className: [P.scrim, f && P.scrimExit].filter(Boolean).join(" "),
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
            ref: p,
            onClick: (k) => k.stopPropagation(),
            children: [
              /* @__PURE__ */ r("div", { className: P.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: P.handle }) }),
              o ? /* @__PURE__ */ w("div", { className: [P.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: _, className: P.title, children: o }),
                l ? /* @__PURE__ */ r(
                  we,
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
const as = "_tag_1meey_1", is = "_dot_1meey_17", cs = "_active_1meey_18", ds = "_warning_1meey_19", us = "_error_1meey_20", _s = "_neutral_1meey_21", fs = "_lavender_1meey_22", pe = {
  tag: as,
  dot: is,
  active: cs,
  warning: ds,
  error: us,
  neutral: _s,
  lavender: fs
};
function Ys({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ w("span", { className: [pe.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ r("span", { className: [pe.dot, pe[t]].join(" ") }),
    e
  ] });
}
const ms = "_track_1tsp5_1", hs = "_trackWash_1tsp5_11", ps = "_trackPanel_1tsp5_15", bs = "_trackSm_1tsp5_19", ys = "_trackMd_1tsp5_24", gs = "_trackScroll_1tsp5_28", vs = "_scroller_1tsp5_34", ws = "_scrollerFadeEnd_1tsp5_45", ks = "_scrollerFadeStart_1tsp5_46", xs = "_scrollerFadeBoth_1tsp5_47", Ss = "_scrollRow_1tsp5_98", Es = "_indicator_1tsp5_105", Ns = "_indicatorScroll_1tsp5_117", Cs = "_tab_1tsp5_133", Ls = "_tabScroll_1tsp5_153", $s = "_tabSm_1tsp5_158", Bs = "_tabMd_1tsp5_168", L = {
  track: ms,
  trackWash: hs,
  trackPanel: ps,
  trackSm: bs,
  trackMd: ys,
  trackScroll: gs,
  scroller: vs,
  scrollerFadeEnd: ws,
  scrollerFadeStart: ks,
  scrollerFadeBoth: xs,
  scrollRow: Ss,
  indicator: Es,
  indicatorScroll: Ns,
  tab: Cs,
  tabScroll: Ls,
  tabSm: $s,
  tabMd: Bs
};
function Gs({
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
  const d = N(null), _ = N(null), p = N(null), u = N([]), [b, f] = M({ left: 0, width: 0 }), [y, g] = M({ start: !1, end: !1 }), m = Math.max(
    0,
    e.findIndex((v) => v.id === t)
  ), x = Math.max(e.length, 1), h = s === "scroll";
  se(() => {
    if (!h) return;
    function v() {
      const F = u.current[m];
      F && f({ left: F.offsetLeft, width: F.offsetWidth });
    }
    function E() {
      const F = _.current;
      if (!F) return;
      const Z = F.scrollWidth - F.clientWidth;
      g({
        start: F.scrollLeft > 1,
        end: Z - F.scrollLeft > 1
      });
    }
    v(), E();
    const H = p.current, B = _.current;
    if (!H || !B || typeof ResizeObserver > "u") return;
    const U = new ResizeObserver(() => {
      v(), E();
    });
    return U.observe(H), U.observe(B), B.addEventListener("scroll", E, { passive: !0 }), () => {
      U.disconnect(), B.removeEventListener("scroll", E);
    };
  }, [h, e, m, o]), R(() => {
    const v = d.current, E = u.current[m];
    !v || !E || v.contains(document.activeElement) && (E.focus(), h && E.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [h, m]);
  function k(v) {
    const E = e[v];
    E && n(E.id);
  }
  function $(v) {
    if (e.length !== 0) {
      if (v.key === "ArrowRight" || v.key === "ArrowDown") {
        v.preventDefault(), k((m + 1) % e.length);
        return;
      }
      if (v.key === "ArrowLeft" || v.key === "ArrowUp") {
        v.preventDefault(), k((m - 1 + e.length) % e.length);
        return;
      }
      if (v.key === "Home") {
        v.preventDefault(), k(0);
        return;
      }
      v.key === "End" && (v.preventDefault(), k(e.length - 1));
    }
  }
  const K = [
    L.track,
    l === "panel" ? L.trackPanel : L.trackWash,
    h ? L.trackScroll : o === "sm" ? L.trackSm : L.trackMd,
    c
  ].filter(Boolean).join(" "), z = e.map((v, E) => {
    const H = v.id === t, B = a ? `${a}-${v.id}` : void 0;
    return /* @__PURE__ */ r(
      "button",
      {
        ref: (U) => {
          u.current[E] = U;
        },
        type: "button",
        role: "tab",
        id: B ? `${B}-tab` : void 0,
        "aria-selected": H,
        "aria-controls": B,
        tabIndex: H ? 0 : -1,
        className: [
          L.tab,
          o === "sm" ? L.tabSm : L.tabMd,
          h && L.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(v.id),
        children: v.label
      },
      v.id
    );
  });
  return /* @__PURE__ */ r(
    "div",
    {
      ref: d,
      className: K,
      role: "tablist",
      "aria-label": i,
      onKeyDown: $,
      style: { "--segment-count": x },
      children: h ? /* @__PURE__ */ r(
        "div",
        {
          ref: _,
          className: [
            L.scroller,
            y.start && y.end && L.scrollerFadeBoth,
            y.start && !y.end && L.scrollerFadeStart,
            !y.start && y.end && L.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ w("div", { ref: p, className: L.scrollRow, children: [
            /* @__PURE__ */ r(
              "span",
              {
                className: [L.indicator, L.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${b.left}px)`,
                  width: b.width
                },
                "aria-hidden": !0
              }
            ),
            z
          ] })
        }
      ) : /* @__PURE__ */ w(re, { children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: L.indicator,
            style: { transform: `translateX(${m * 100}%)` },
            "aria-hidden": !0
          }
        ),
        z
      ] })
    }
  );
}
const Qs = De.shake;
export {
  Os as AmountInput,
  en as ArmadaLogo,
  Ae as BOTTOM_SHEET_EXIT_MS,
  Ks as BottomSheet,
  Nt as Button,
  jn as ClearButton,
  Us as FlowFooter,
  Hr as FlowModalOverlay,
  Zs as FlowShell,
  we as IconButton,
  mo as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Oe as MOBILE_LAYOUT_QUERY,
  xr as ModalShell,
  Er as ModalStepSwitch,
  Ds as NumericKeypad,
  He as SIDE_PANEL_EXIT_MS,
  Gs as SegmentedControl,
  Xs as SidePanel,
  qe as Spinner,
  Uo as Steps,
  Ys as Tag,
  Fs as Text,
  As as TextArea,
  Hs as TextField,
  Ts as Tooltip,
  _o as applyKeypadBackspace,
  uo as applyKeypadDecimal,
  co as applyKeypadDigit,
  qs as applyKeypadKey,
  ls as bottomSheetExitMs,
  io as formatAmountInputDisplay,
  fo as hasActiveAmount,
  Qs as incompleteCtaShakeClass,
  Ps as modalActionRowEnter,
  zs as modalStepBodyEnter,
  Vs as registerNestedDialog,
  ao as sanitizeAmountEdit,
  Q as sanitizeAmountInput,
  Yr as sidePanelExitMs,
  go as useAmountEntryMode,
  ke as useBodyScrollLock,
  xe as useEscapeKey,
  Se as useFocusTrap,
  yo as useMobileLayout,
  Ee as useNestedDialogCount,
  Ws as useNudgeShake,
  Ne as useRestoreFocus
};
