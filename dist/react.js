import { jsx as r, jsxs as w, Fragment as ie } from "react/jsx-runtime";
import * as j from "react";
import { useMemo as Ve, forwardRef as he, useId as q, useSyncExternalStore as pe, useRef as N, useState as $, useEffect as M, isValidElement as Ue, cloneElement as Ze, useCallback as le, useLayoutEffect as ae } from "react";
import { useFloating as Xe, autoUpdate as Ke, offset as Ye, flip as Ge, shift as Qe } from "@floating-ui/react";
import { createPortal as be } from "react-dom";
const Je = "_shake_1hdv3_2", He = {
  shake: Je
}, et = "_spinner_1ijdj_3", tt = "_ring_1ijdj_10", nt = "_md_1ijdj_14", ot = "_sm_1ijdj_24", rt = "_lavender_1ijdj_34", st = "_current_1ijdj_38", it = "_tick_1ijdj_42", lt = "_tickSweep_1ijdj_1", z = {
  spinner: et,
  ring: tt,
  md: nt,
  sm: ot,
  lavender: rt,
  current: st,
  tick: it,
  tickSweep: lt,
  static: "_static_1ijdj_92"
}, at = { sm: 12, md: 24 };
function Fe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = at[e], s = Ve(() => Array.from({ length: o }, (l, a) => a), [o]), i = [z.spinner, z[e], z[t], n === "static" ? z.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: z.ring, children: s.map((l) => /* @__PURE__ */ r("span", { className: z.tick, style: { "--i": l } }, l)) })
    }
  );
}
const ct = "_btn_1gxj9_4", dt = "_sm_1gxj9_28", ut = "_md_1gxj9_35", _t = "_lg_1gxj9_42", mt = "_leading_1gxj9_49", ft = "_trailing_1gxj9_52", ht = "_icon_1gxj9_56", pt = "_primary_1gxj9_80", bt = "_hero_1gxj9_85", yt = "_secondary_1gxj9_95", gt = "_panel_1gxj9_100", vt = "_ghost_1gxj9_105", wt = "_loading_1gxj9_110", xt = "_notReady_1gxj9_115", kt = "_disabled_1gxj9_120", I = {
  btn: ct,
  sm: dt,
  md: ut,
  lg: _t,
  leading: mt,
  trailing: ft,
  icon: ht,
  primary: pt,
  hero: bt,
  secondary: yt,
  panel: gt,
  ghost: vt,
  loading: wt,
  notReady: xt,
  disabled: kt
};
function Et({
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
  href: _,
  target: f,
  rel: u,
  onClick: p,
  type: m = "button",
  className: v
}) {
  const h = i != null || l, b = c && !a, x = [
    I.btn,
    I[e],
    I[t],
    n === "panel" && I.panel,
    s != null && I.leading,
    h && I.trailing,
    l && I.loading,
    a && I.disabled,
    b && !l && I.notReady,
    v ?? ""
  ].filter(Boolean).join(" "), y = (S) => {
    if (l || a) {
      S.preventDefault();
      return;
    }
    if (c) {
      S.preventDefault(), d?.();
      return;
    }
    p?.();
  }, k = /* @__PURE__ */ w(ie, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    h ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ r(Fe, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: a ? void 0 : _,
      target: f,
      rel: u,
      "aria-disabled": a || b ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: y,
      children: k
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: m,
      className: x,
      disabled: a,
      "aria-disabled": b ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      onClick: y,
      children: k
    }
  );
}
const Nt = "_button_2bqdl_4", St = "_circle_2bqdl_22", Ct = "_sm_2bqdl_36", Lt = "_md_2bqdl_52", $t = "_lg_2bqdl_57", Bt = "_icon_2bqdl_62", Mt = "_label_2bqdl_87", jt = "_primary_2bqdl_91", It = "_hero_2bqdl_96", Rt = "_secondary_2bqdl_106", Tt = "_panel_2bqdl_111", Ht = "_ghost_2bqdl_116", Ft = "_loading_2bqdl_121", At = "_notReady_2bqdl_126", Dt = "_disabled_2bqdl_131", R = {
  button: Nt,
  circle: St,
  sm: Ct,
  md: Lt,
  lg: $t,
  icon: Bt,
  label: Mt,
  primary: jt,
  hero: It,
  secondary: Rt,
  panel: Tt,
  ghost: Ht,
  loading: Ft,
  notReady: At,
  disabled: Dt
}, ye = he(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: i,
  "aria-label": l,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: _,
  onClick: f,
  type: u = "button",
  className: p
}, m) {
  const v = d && !c, h = [
    R.button,
    R[t],
    R[n],
    o === "panel" && R.panel,
    a && R.loading,
    c && R.disabled,
    v && !a && R.notReady,
    p ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "button",
    {
      ref: m,
      type: u,
      className: h,
      onClick: (x) => {
        if (a || c) {
          x.preventDefault();
          return;
        }
        if (d) {
          x.preventDefault(), _?.();
          return;
        }
        f?.();
      },
      disabled: c,
      "aria-label": l,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: R.circle, children: /* @__PURE__ */ r("span", { className: R.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Fe, { size: "sm", tone: "current" }) : s }) }),
        i !== void 0 ? /* @__PURE__ */ r("span", { className: `${R.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function qt(e) {
  return `armada-text-${e}`;
}
const Ot = "_root_14vmn_3", Wt = "_primary_14vmn_7", zt = "_secondary_14vmn_11", Pt = "_muted_14vmn_15", Ce = {
  root: Ot,
  primary: Wt,
  secondary: zt,
  muted: Pt
};
function cs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const i = [qt(e), Ce.root, Ce[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: i, ...s });
}
const Vt = "_gem_11k5t_3", Ut = "_deep_11k5t_10", Zt = "_current_11k5t_17", Xt = "_auto_11k5t_24", Kt = "_wordmark_11k5t_31", Le = {
  gem: Vt,
  deep: Ut,
  current: Zt,
  auto: Xt,
  wordmark: Kt
}, Yt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Gt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Qt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const i = `${q().replace(/:/g, "")}-sunrise`, l = `url(#${i})`, a = [Le[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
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
        Yt.map((d) => /* @__PURE__ */ r("path", { d, fill: l }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Gt, className: Le.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ w("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ae = "(hover: hover) and (pointer: fine)";
function Jt(e) {
  const t = window.matchMedia(Ae);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function en() {
  return window.matchMedia(Ae).matches;
}
function tn() {
  return !0;
}
function nn() {
  return pe(Jt, en, tn);
}
const on = "_wrapper_g3fmr_4", rn = "_tooltip_g3fmr_10", sn = "_enter_g3fmr_30", ln = "_centered_g3fmr_47", an = "_centeredText_g3fmr_58", cn = "_rich_g3fmr_69", dn = "_title_g3fmr_77", un = "_description_g3fmr_85", _n = "_bulletList_g3fmr_94", mn = "_bulletItem_g3fmr_103", fn = "_bulletDot_g3fmr_109", hn = "_bulletText_g3fmr_118", pn = "_action_g3fmr_126", bn = "_actionText_g3fmr_142", yn = "_tail_g3fmr_154", C = {
  wrapper: on,
  tooltip: rn,
  enter: sn,
  centered: ln,
  centeredText: an,
  rich: cn,
  title: dn,
  description: un,
  bulletList: _n,
  bulletItem: mn,
  bulletDot: fn,
  bulletText: hn,
  action: pn,
  actionText: bn,
  tail: yn
}, me = 8;
function ds(e) {
  const t = q(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, i = e.open !== void 0, l = nn(), [a, c] = $(!1), d = i ? !!e.open : a, _ = () => c(!0), f = () => c(!1), { refs: u, floatingStyles: p, isPositioned: m, placement: v } = Xe({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Ye(me), Ge({ padding: me }), Qe({ padding: me })],
    whileElementsMounted: Ke
  });
  M(() => {
    if (i || l || !d) return;
    function y(k) {
      const S = n.current;
      S && (k.target instanceof Node && S.contains(k.target) || c(!1));
    }
    return document.addEventListener("pointerdown", y), () => document.removeEventListener("pointerdown", y);
  }, [i, l, d]);
  const [h, b = "center"] = v.split("-"), x = (y) => {
    y.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ w(
    "div",
    {
      className: C.wrapper,
      onMouseEnter: !i && l ? _ : void 0,
      onMouseLeave: !i && l ? f : void 0,
      onClick: !i && !l ? () => c((y) => !y) : void 0,
      onFocus: !i && l && !o ? _ : void 0,
      onBlur: !i && l && !o ? f : void 0,
      onFocusCapture: !i && l && o ? _ : void 0,
      onBlurCapture: !i && l && o ? f : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (y) => {
        n.current = y;
        const k = y?.querySelector("[data-tooltip-anchor]");
        u.setReference(k ?? y);
      },
      children: [
        gn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ w(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...p, visibility: m ? "visible" : "hidden" },
            className: [
              C.tooltip,
              C.tail,
              m && C.enter,
              e.variant === "centered" && C.centered,
              e.variant === "rich" && C.rich,
              e.variant === "action" && C.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": h,
            "data-align": b,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: C.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: C.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ w(ie, { children: [
                /* @__PURE__ */ r("p", { className: C.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: C.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: C.bulletList, children: e.bullets.map((y, k) => /* @__PURE__ */ w("li", { className: C.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: C.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: C.bulletText, children: y })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function gn(e, t) {
  if (!Ue(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ze(n, { "aria-describedby": o || void 0 });
}
function vn({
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
const wn = /* @__PURE__ */ j.forwardRef(vn);
function xn({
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
const kn = /* @__PURE__ */ j.forwardRef(xn);
function En({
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
const de = /* @__PURE__ */ j.forwardRef(En), Nn = "_clear_1qww1_3", Sn = "_hidden_1qww1_22", Cn = "_wash_1qww1_28", Ln = "_panel_1qww1_33", $n = "_icon_1qww1_48", K = {
  clear: Nn,
  hidden: Sn,
  wash: Cn,
  panel: Ln,
  icon: $n
};
function Bn({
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
        K.clear,
        e === "panel" ? K.panel : K.wash,
        n ? K.hidden : "",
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
      children: /* @__PURE__ */ r(de, { className: K.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Mn = "_field_x0w5g_3", jn = "_input_x0w5g_28", In = "_slot_x0w5g_35", Rn = "_label_x0w5g_36", Tn = "_labelled_x0w5g_42", Hn = "_sizeMd_x0w5g_46", Fn = "_sizeLg_x0w5g_51", An = "_insetEnd_x0w5g_58", Dn = "_surfaceWash_x0w5g_70", qn = "_surfacePanel_x0w5g_74", On = "_inputUi_x0w5g_115", Wn = "_inputMono_x0w5g_122", zn = "_control_x0w5g_162", Pn = "_floating_x0w5g_183", L = {
  field: Mn,
  input: jn,
  slot: In,
  label: Rn,
  labelled: Tn,
  sizeMd: Hn,
  sizeLg: Fn,
  insetEnd: An,
  surfaceWash: Dn,
  surfacePanel: qn,
  inputUi: On,
  inputMono: Wn,
  control: zn,
  floating: Pn
}, Vn = {
  wash: L.surfaceWash,
  panel: L.surfacePanel
}, us = he(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: i,
  clearable: l = !1,
  clearAriaLabel: a = "Clear",
  onClear: c,
  className: d,
  id: _,
  type: f = "text",
  value: u,
  defaultValue: p,
  label: m,
  onInput: v,
  disabled: h,
  "aria-label": b,
  ...x
}, y) {
  const k = q(), S = _ ?? (m ? k : void 0), J = String(u ?? "").length > 0, [U, ue] = $(
    () => String(p ?? "").length > 0
  ), A = u !== void 0 ? J : U, W = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: y,
      id: S,
      type: f,
      value: u,
      defaultValue: p,
      disabled: h,
      "aria-label": m ? void 0 : b,
      onInput: (D) => {
        u === void 0 && ue(D.currentTarget.value.length > 0), v?.(D);
      },
      className: [L.input, o === "mono" ? L.inputMono : L.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ w(
    "span",
    {
      className: [
        L.field,
        t === "lg" ? L.sizeLg : L.sizeMd,
        Vn[n],
        m ? L.labelled : "",
        m && A ? L.floating : "",
        l && !h || i ? L.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: L.slot, "aria-hidden": !0, children: s }) : null,
        m ? /* @__PURE__ */ w("span", { className: L.control, children: [
          W,
          /* @__PURE__ */ r("label", { className: L.label, htmlFor: S, children: m })
        ] }) : W,
        l && !h ? /* @__PURE__ */ r(Bn, { surface: n, label: a, hidden: !J, onClear: c }) : null,
        i ? /* @__PURE__ */ r("span", { className: L.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), Un = "_root_k3c5z_3", Zn = "_input_k3c5z_10", Xn = "_surfaceWash_k3c5z_27", Kn = "_surfacePanel_k3c5z_31", Yn = "_count_k3c5z_71", Y = {
  root: Un,
  input: Zn,
  surfaceWash: Xn,
  surfacePanel: Kn,
  count: Yn
};
function _s({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: i,
  "aria-describedby": l,
  ...a
}) {
  const c = q(), d = o ?? c, _ = q(), f = String(i ?? "").length, u = t && s != null, p = [l, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ w("div", { className: [Y.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...a,
        id: d,
        value: i,
        maxLength: s,
        "aria-describedby": p,
        className: [Y.input, e === "panel" ? Y.surfacePanel : Y.surfaceWash].join(" ")
      }
    ),
    u ? /* @__PURE__ */ w("p", { id: _, className: Y.count, children: [
      f,
      "/",
      s
    ] }) : null
  ] });
}
const Gn = "_root_dxxim_3", Qn = "_rootFullWidth_dxxim_13", Jn = "_key_dxxim_17", eo = "_keyBackspace_dxxim_54", to = "_backspaceIcon_dxxim_58", G = {
  root: Gn,
  rootFullWidth: Qn,
  key: Jn,
  keyBackspace: eo,
  backspaceIcon: to
}, no = [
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
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: no.map((s) => {
    const i = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [G.key, i && G.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": i ? "Delete" : s === "." ? "Decimal point" : s,
        children: i ? /* @__PURE__ */ r(kn, { className: G.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function V(e) {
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
function oo(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function ro(e, t) {
  const n = oo(e, t);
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
function so(e, t) {
  return V(ro(e, t));
}
function io(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function lo(e, t) {
  return /^\d$/.test(t) ? V(`${e}${t}`) : V(e);
}
function ao(e) {
  return e ? e.includes(".") ? V(e) : V(`${e}.`) : "0.";
}
function co(e) {
  return e ? V(e.slice(0, -1)) : "";
}
function fs(e, t) {
  return t === "backspace" ? co(e) : t === "." ? ao(e) : lo(e, t);
}
function uo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const _o = 479, De = `(max-width: ${_o}px)`;
function mo(e) {
  const t = window.matchMedia(De);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function fo() {
  return window.matchMedia(De).matches;
}
function ho() {
  return !1;
}
function po() {
  return pe(mo, fo, ho);
}
function bo(e = typeof window > "u" ? "" : window.location.search) {
  const t = po(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function yo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hs() {
  const [e, t] = $(!1), n = le(() => {
    yo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = le((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const go = "_root_4e6qr_3", vo = "_keypad_4e6qr_10", wo = "_field_4e6qr_16", xo = "_measure_4e6qr_31", ko = "_display_4e6qr_44", Eo = "_input_4e6qr_45", No = "_fieldHasValue_4e6qr_70", So = "_displayActive_4e6qr_74", Co = "_displayError_4e6qr_79", Lo = "_inputInert_4e6qr_100", $o = "_caret_4e6qr_104", Bo = "_caretError_4e6qr_123", Mo = "_describedBy_4e6qr_144", B = {
  root: go,
  keypad: vo,
  field: wo,
  measure: xo,
  display: ko,
  input: Eo,
  fieldHasValue: No,
  displayActive: So,
  displayError: Co,
  inputInert: Lo,
  caret: $o,
  caretError: Bo,
  describedBy: Mo
};
function jo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const $e = 2, Io = 2;
function Ro(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), i = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const f = e.value.slice(t) || "0", u = a.measureText(f);
    return c - u.actualBoundingBoxLeft - $e - Io;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + $e;
}
function Be(e, t) {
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
  mode: i = "auto",
  focusOnOpen: l = !0,
  inputRef: a,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: _
}, f) {
  const u = bo(), m = (i === "auto" ? u : i) === "keypad", v = q(), h = N(null), b = N(null), x = N(null), [y, k] = $(!1), [S, J] = $(0), [U, ue] = $(null), A = io(t), W = uo(t), D = !!s, Oe = le(
    (E) => {
      h.current = E, Be(f, E), Be(a, E);
    },
    [f, a]
  ), _e = N(!1);
  M(() => {
    if (_e.current) return;
    if (!l || m) {
      _e.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      _e.current = !0;
      const T = h.current;
      T?.focus({ preventScroll: !0 }), T && document.activeElement === T && k(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [l, m]);
  const Z = le(() => {
    const E = h.current;
    if (!E) return;
    const T = Ro(E);
    J((X) => Math.abs(X - T) < 0.5 ? X : T);
  }, []);
  return M(() => {
    if (!y) return;
    const E = () => {
      document.activeElement === h.current && Z();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [y, Z]), ae(() => {
    y && Z();
  }, [y, A, U, Z]), ae(() => {
    const E = b.current, T = x.current;
    if (!E || !T) return;
    const X = () => {
      const ee = getComputedStyle(E), We = (parseFloat(ee.paddingLeft) || 0) + (parseFloat(ee.paddingRight) || 0), ze = E.clientWidth - We, Pe = Number(ee.getPropertyValue("--semantic-component-amount-font-size")) || Number(ee.getPropertyValue("--primitives-fontSize-4xl")), Ne = jo(T.scrollWidth, ze, Pe);
      ue((Se) => Se === Ne ? Se : Ne);
    };
    X();
    const Ee = new ResizeObserver(X);
    return Ee.observe(E), () => Ee.disconnect();
  }, [A]), /* @__PURE__ */ w(
    "div",
    {
      ref: b,
      className: [B.root, m ? B.keypad : "", c ? He.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ w(
          "span",
          {
            className: [B.field, W ? B.fieldHasValue : ""].filter(Boolean).join(" "),
            style: U === null ? void 0 : { "--amount-font-size": String(U) },
            children: [
              /* @__PURE__ */ r("span", { ref: x, className: B.measure, "aria-hidden": !0, children: A || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [B.display, W ? B.displayActive : "", D ? B.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? A : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: Oe,
                  type: "text",
                  inputMode: m ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [B.input, m ? B.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (E) => n(so(E.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": D || void 0,
                  "aria-describedby": D ? v : void 0,
                  readOnly: m,
                  tabIndex: m ? -1 : void 0,
                  onFocus: () => {
                    k(!0), Z();
                  },
                  onBlur: () => k(!1)
                }
              ),
              y && !m ? /* @__PURE__ */ r(
                "span",
                {
                  className: [B.caret, D ? B.caretError : ""].filter(Boolean).join(" "),
                  style: { left: S },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        D ? /* @__PURE__ */ r("span", { id: v, className: B.describedBy, children: s }) : null
      ]
    }
  );
}), To = "_container_1w8ub_3", Ho = "_headerRow_1w8ub_10", Fo = "_stepName_1w8ub_16", Ao = "_stepCount_1w8ub_25", Do = "_progressBar_1w8ub_34", qo = "_segment_1w8ub_40", Oo = "_active_1w8ub_47", Wo = "_error_1w8ub_51", zo = "_confirmed_1w8ub_55", H = {
  container: To,
  headerRow: Ho,
  stepName: Fo,
  stepCount: Ao,
  progressBar: Do,
  segment: qo,
  active: Oo,
  error: Wo,
  confirmed: zo
};
function Po({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const i = o ?? e[t - 1] ?? "", l = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ w("div", { className: H.container, children: [
    /* @__PURE__ */ w("div", { className: H.headerRow, children: [
      /* @__PURE__ */ r("span", { className: H.stepName, children: i }),
      s ? null : /* @__PURE__ */ r("span", { className: H.stepCount, children: l })
    ] }),
    /* @__PURE__ */ r("div", { className: H.progressBar, children: e.map((a, c) => {
      const d = c < t, _ = [
        H.segment,
        n === "confirmed" && H.confirmed,
        n === "error" && d && H.error,
        n === "default" && d && H.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: _ }, c);
    }) })
  ] });
}
const Vo = "_srOnly_1kuax_3", Uo = {
  srOnly: Vo
}, Zo = 220, Xo = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Ko = "_shell_1blb6_3", Yo = "_shellSimple_1blb6_20", Go = "_shellImmersive_1blb6_29", Qo = "_headerImmersive_1blb6_34", Jo = "_headerSideSlot_1blb6_42", er = "_back_1blb6_43", tr = "_headerCenter_1blb6_44", nr = "_close_1blb6_48", or = "_contentImmersive_1blb6_54", rr = "_contentExit_1blb6_60", sr = "_stepBodyEnter_1blb6_67", ir = "_actionRowEnter_1blb6_68", lr = "_headerExit_1blb6_74", ar = "_header_1blb6_34", cr = "_headerSimple_1blb6_116", dr = "_headerTitle_1blb6_138", ur = "_backIcon_1blb6_186", _r = "_headerNoSteps_1blb6_232", mr = "_logoSlot_1blb6_236", fr = "_logo_1blb6_236", hr = "_stepsWrap_1blb6_247", pr = "_content_1blb6_54", br = "_contentSimple_1blb6_263", yr = "_stepShell_1blb6_282", gr = "_stepShellFollowup_1blb6_290", vr = "_stepShellExit_1blb6_294", g = {
  shell: Ko,
  shellSimple: Yo,
  shellImmersive: Go,
  headerImmersive: Qo,
  headerSideSlot: Jo,
  back: er,
  headerCenter: tr,
  close: nr,
  contentImmersive: or,
  contentExit: rr,
  stepBodyEnter: sr,
  actionRowEnter: ir,
  headerExit: lr,
  header: ar,
  headerSimple: cr,
  headerTitle: dr,
  backIcon: ur,
  headerNoSteps: _r,
  logoSlot: mr,
  logo: fr,
  stepsWrap: hr,
  content: pr,
  contentSimple: br,
  stepShell: yr,
  stepShellFollowup: gr,
  stepShellExit: vr
}, bs = g.actionRowEnter, ys = g.stepBodyEnter;
function wr({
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
  exiting: _ = !1,
  onClose: f,
  closeButtonRef: u,
  children: p
}) {
  const m = N(null), v = u ?? m, h = l === "simple", b = a === "immersive", x = [
    g.header,
    (i || h) && g.headerNoSteps,
    h && g.headerSimple,
    b && g.headerImmersive,
    _ && g.headerExit
  ].filter(Boolean).join(" "), y = [
    g.shell,
    h && g.shellSimple,
    b && g.shellImmersive
  ].filter(Boolean).join(" "), k = [
    g.content,
    h && g.contentSimple,
    b && g.contentImmersive,
    _ && g.contentExit
  ].filter(Boolean).join(" "), S = /* @__PURE__ */ r(
    ye,
    {
      ref: v,
      variant: b ? "secondary" : "ghost",
      size: "sm",
      className: b ? g.close : void 0,
      icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: f
    }
  );
  return /* @__PURE__ */ w("div", { className: y, style: _ ? Xo : void 0, children: [
    /* @__PURE__ */ r("header", { className: x, children: h ? /* @__PURE__ */ w(ie, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: g.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(wn, { className: g.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: g.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: g.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: b ? Uo.srOnly : g.headerTitle, children: o }),
      S
    ] }) : /* @__PURE__ */ w(ie, { children: [
      /* @__PURE__ */ r("div", { className: g.logoSlot, children: /* @__PURE__ */ r(Qt, { variant: "mark", tone: "auto", className: g.logo }) }),
      i ? null : /* @__PURE__ */ r("div", { className: g.stepsWrap, children: /* @__PURE__ */ r(
        Po,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      S
    ] }) }),
    /* @__PURE__ */ r("div", { className: k, children: p })
  ] });
}
function xr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function kr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), i = N(e), l = N("idle"), a = N(null), [c, d] = $(e), [_, f] = $(t), [u, p] = $("idle"), [m, v] = $(!1);
  function h(x) {
    s.current = x, i.current = x, l.current = "idle", d(x), f(o.current), p("idle");
  }
  ae(() => {
    if (n || xr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && v(!0), h(e);
      return;
    }
    e !== s.current && (i.current = e, l.current !== "exit" && (l.current = "exit", p("exit"), a.current = window.setTimeout(() => {
      a.current = null, v(!0), h(i.current);
    }, Zo)));
  }, [e, n]), ae(() => {
    u === "idle" && e === c && f(t);
  }, [t, u, e, c]), M(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const b = [
    g.stepShell,
    u === "exit" ? g.stepShellExit : "",
    m && u !== "exit" ? g.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: b,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let Q = 0, re = null;
function Er() {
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
function Nr() {
  if (Q = Math.max(0, Q - 1), Q > 0 || re === null) return;
  const { body: e, documentElement: t } = document, n = re;
  re = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ge(e) {
  M(() => {
    if (e)
      return Er(), Nr;
  }, [e]);
}
const P = [];
let ce = !1;
function qe(e) {
  if (e.key !== "Escape") return;
  const t = P[P.length - 1];
  t && (e.preventDefault(), t());
}
function Sr() {
  ce || (ce = !0, document.addEventListener("keydown", qe));
}
function Cr() {
  P.length === 0 && ce && (document.removeEventListener("keydown", qe), ce = !1);
}
function ve(e, t = !0) {
  const n = N(e);
  n.current = e, M(() => {
    if (!t) return;
    const o = () => n.current();
    return P.push(o), Sr(), () => {
      const s = P.indexOf(o);
      s >= 0 && P.splice(s, 1), Cr();
    };
  }, [t]);
}
const Lr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function $r(e) {
  return Array.from(e.querySelectorAll(Lr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function we(e, t = !0) {
  M(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const i = $r(e.current);
      if (i.length === 0) {
        s.preventDefault();
        return;
      }
      const l = i[0], a = i[i.length - 1], c = document.activeElement, d = c === e.current;
      if (s.shiftKey) {
        (d || c === l || !e.current.contains(c)) && (s.preventDefault(), a?.focus());
        return;
      }
      (d || c === a) && (s.preventDefault(), l?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let se = 0;
const fe = /* @__PURE__ */ new Set();
function Br(e) {
  return fe.add(e), () => fe.delete(e);
}
function Me() {
  return se;
}
function je() {
  fe.forEach((e) => e());
}
function gs() {
  return se += 1, je(), () => {
    se = Math.max(0, se - 1), je();
  };
}
function xe() {
  return pe(Br, Me, Me);
}
function ke(e) {
  const t = N(null);
  M(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Mr = "_overlay_1mqtf_3", jr = "_overlaySkipEnter_1mqtf_25", Ir = "_overlayExiting_1mqtf_30", Rr = "_dialog_1mqtf_43", te = {
  overlay: Mr,
  overlaySkipEnter: jr,
  overlayExiting: Ir,
  dialog: Rr
};
function Tr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: i
}) {
  const l = N(null), a = xe(), c = a === 0;
  ge(!0), ke(!0), ve(n, !t), we(l, c && !t), M(() => {
    if (t || !c) return;
    (o?.current ?? l.current)?.focus({ preventScroll: !0 });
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
        ref: l,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": a > 0 ? !0 : void 0,
        className: te.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Hr = "_root_r2z1w_4", Fr = "_slot_r2z1w_11", Ar = "_rootStack_r2z1w_18", ne = {
  root: Hr,
  slot: Fr,
  rootStack: Ar
};
function oe({ action: e, fallback: t }) {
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
function vs({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ne.root, o === "stack" && ne.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ w("footer", { className: s, children: [
    /* @__PURE__ */ r(oe, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(oe, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ w("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ne.slot, children: /* @__PURE__ */ r(oe, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ne.slot, children: /* @__PURE__ */ r(oe, { action: e, fallback: "primary" }) })
  ] });
}
const Dr = "_stepColumn_1wf9x_4", qr = "_stepColumnFill_1wf9x_13", Ie = {
  stepColumn: Dr,
  stepColumnFill: qr
};
function ws({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: s,
  status: i = "default",
  hideSteps: l = !1,
  exiting: a = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: _,
  onBack: f,
  fill: u = !1,
  children: p
}) {
  if (!e && !a) return null;
  const m = [Ie.stepColumn, u && Ie.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Tr, { label: n, exiting: a, onClose: t, children: /* @__PURE__ */ r(
    wr,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: i,
      hideSteps: l,
      exiting: a,
      chrome: d,
      headerCenter: _,
      onBack: f,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(kr, { stepKey: c, skipExit: a, children: /* @__PURE__ */ r("div", { className: m, children: p }) }) : /* @__PURE__ */ r("div", { className: m, children: p })
    }
  ) });
}
const Or = "_scrim_wkdda_3", Wr = "_scrimExit_wkdda_13", zr = "_panel_wkdda_17", Pr = "_panelExit_wkdda_40", Vr = "_header_wkdda_44", Ur = "_title_wkdda_56", Zr = "_body_wkdda_70", O = {
  scrim: Or,
  scrimExit: Wr,
  panel: zr,
  panelExit: Pr,
  header: Vr,
  title: Ur,
  body: Zr
}, Re = 240;
function Xr() {
  return typeof window > "u" ? Re : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Re;
}
function xs({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: i,
  bodyClassName: l,
  children: a
}) {
  const c = q(), d = N(null), [_, f] = $(e), [u, p] = $(!1), m = xe(), v = m === 0;
  if (ge(e || u), ke(_), ve(t, _ && !u), we(d, _ && v), M(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = Xr();
    if (b === 0) {
      f(!1), p(!1);
      return;
    }
    p(!0);
    const x = window.setTimeout(() => {
      f(!1), p(!1);
    }, b);
    return () => window.clearTimeout(x);
  }, [e, _]), M(() => {
    !_ || u || !e || !v || d.current?.focus({ preventScroll: !0 });
  }, [_, u, e, v]), !_) return null;
  const h = [O.panel, s, u && O.panelExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r(
      "div",
      {
        className: [O.scrim, u && O.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ w(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": m > 0 ? !0 : void 0,
            className: h,
            tabIndex: -1,
            ref: d,
            onClick: (b) => b.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ w("div", { className: [O.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: c, className: O.title, children: n }),
                /* @__PURE__ */ r(
                  ye,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [O.body, l].filter(Boolean).join(" "), children: a })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Kr = "_scrim_8iwa4_3", Yr = "_scrimExit_8iwa4_17", Gr = "_sheet_8iwa4_21", Qr = "_sheetExit_8iwa4_41", Jr = "_handleRow_8iwa4_45", es = "_handle_8iwa4_45", ts = "_header_8iwa4_59", ns = "_title_8iwa4_69", os = "_body_8iwa4_83", F = {
  scrim: Kr,
  scrimExit: Yr,
  sheet: Gr,
  sheetExit: Qr,
  handleRow: Jr,
  handle: es,
  header: ts,
  title: ns,
  body: os
}, Te = 320;
function rs() {
  return typeof window > "u" ? Te : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Te;
}
function ks({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: s,
  showClose: i = !0,
  sheetClassName: l,
  headerClassName: a,
  bodyClassName: c,
  children: d
}) {
  const _ = q(), f = N(null), [u, p] = $(e), [m, v] = $(!1), h = N(n);
  h.current = n;
  const b = xe(), x = b === 0;
  if (ge(e || m), ke(u), ve(t, u && !m), we(f, u && x), M(() => {
    if (e) {
      p(!0), v(!1);
      return;
    }
    if (!u) return;
    const k = rs();
    if (k === 0) {
      p(!1), v(!1), h.current?.();
      return;
    }
    v(!0);
    const S = window.setTimeout(() => {
      p(!1), v(!1), h.current?.();
    }, k);
    return () => window.clearTimeout(S);
  }, [e, u]), M(() => {
    !u || m || !e || !x || f.current?.focus({ preventScroll: !0 });
  }, [u, m, e, x]), !u) return null;
  const y = [F.sheet, l, m && F.sheetExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r(
      "div",
      {
        className: [F.scrim, m && F.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ w(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? _ : void 0,
            "aria-label": o ? void 0 : s,
            "aria-hidden": b > 0 ? !0 : void 0,
            className: y,
            tabIndex: -1,
            ref: f,
            onClick: (k) => k.stopPropagation(),
            children: [
              /* @__PURE__ */ r("div", { className: F.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: F.handle }) }),
              o ? /* @__PURE__ */ w("div", { className: [F.header, a].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: _, className: F.title, children: o }),
                i ? /* @__PURE__ */ r(
                  ye,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [F.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Es = He.shake;
export {
  ps as AmountInput,
  Qt as ArmadaLogo,
  Te as BOTTOM_SHEET_EXIT_MS,
  ks as BottomSheet,
  Et as Button,
  Bn as ClearButton,
  vs as FlowFooter,
  Tr as FlowModalOverlay,
  ws as FlowShell,
  ye as IconButton,
  _o as MOBILE_LAYOUT_MAX_WIDTH_PX,
  De as MOBILE_LAYOUT_QUERY,
  wr as ModalShell,
  kr as ModalStepSwitch,
  ms as NumericKeypad,
  Re as SIDE_PANEL_EXIT_MS,
  xs as SidePanel,
  Fe as Spinner,
  Po as Steps,
  cs as Text,
  _s as TextArea,
  us as TextField,
  ds as Tooltip,
  co as applyKeypadBackspace,
  ao as applyKeypadDecimal,
  lo as applyKeypadDigit,
  fs as applyKeypadKey,
  rs as bottomSheetExitMs,
  io as formatAmountInputDisplay,
  uo as hasActiveAmount,
  Es as incompleteCtaShakeClass,
  bs as modalActionRowEnter,
  ys as modalStepBodyEnter,
  gs as registerNestedDialog,
  so as sanitizeAmountEdit,
  V as sanitizeAmountInput,
  Xr as sidePanelExitMs,
  bo as useAmountEntryMode,
  ge as useBodyScrollLock,
  ve as useEscapeKey,
  we as useFocusTrap,
  po as useMobileLayout,
  xe as useNestedDialogCount,
  hs as useNudgeShake,
  ke as useRestoreFocus
};
