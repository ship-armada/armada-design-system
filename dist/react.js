import { jsx as r, jsxs as w, Fragment as ie } from "react/jsx-runtime";
import * as M from "react";
import { useMemo as We, forwardRef as he, useId as D, useSyncExternalStore as pe, useRef as N, useState as L, useEffect as j, isValidElement as ze, cloneElement as Pe, useCallback as le, useLayoutEffect as ae } from "react";
import { useFloating as Ve, autoUpdate as Ue, offset as Ze, flip as Xe, shift as Ke } from "@floating-ui/react";
import { createPortal as be } from "react-dom";
const Ye = "_shake_1hdv3_2", Ie = {
  shake: Ye
}, Ge = "_spinner_1ijdj_3", Qe = "_ring_1ijdj_10", Je = "_md_1ijdj_14", et = "_sm_1ijdj_24", tt = "_lavender_1ijdj_34", nt = "_current_1ijdj_38", ot = "_tick_1ijdj_42", rt = "_tickSweep_1ijdj_1", z = {
  spinner: Ge,
  ring: Qe,
  md: Je,
  sm: et,
  lavender: tt,
  current: nt,
  tick: ot,
  tickSweep: rt,
  static: "_static_1ijdj_92"
}, st = { sm: 12, md: 24 };
function Re({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = st[e], s = We(() => Array.from({ length: o }, (l, a) => a), [o]), i = [z.spinner, z[e], z[t], n === "static" ? z.static : ""].filter(Boolean).join(" ");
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
const it = "_btn_1gxj9_4", lt = "_sm_1gxj9_28", at = "_md_1gxj9_35", ct = "_lg_1gxj9_42", dt = "_leading_1gxj9_49", ut = "_trailing_1gxj9_52", _t = "_icon_1gxj9_56", mt = "_primary_1gxj9_80", ft = "_hero_1gxj9_85", ht = "_secondary_1gxj9_95", pt = "_panel_1gxj9_100", bt = "_ghost_1gxj9_105", yt = "_loading_1gxj9_110", gt = "_notReady_1gxj9_115", vt = "_disabled_1gxj9_120", I = {
  btn: it,
  sm: lt,
  md: at,
  lg: ct,
  leading: dt,
  trailing: ut,
  icon: _t,
  primary: mt,
  hero: ft,
  secondary: ht,
  panel: pt,
  ghost: bt,
  loading: yt,
  notReady: gt,
  disabled: vt
};
function wt({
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
  onClick: h,
  type: m = "button",
  className: y
}) {
  const p = i != null || l, g = c && !a, x = [
    I.btn,
    I[e],
    I[t],
    n === "panel" && I.panel,
    s != null && I.leading,
    p && I.trailing,
    l && I.loading,
    a && I.disabled,
    g && !l && I.notReady,
    y ?? ""
  ].filter(Boolean).join(" "), v = ($) => {
    if (l || a) {
      $.preventDefault();
      return;
    }
    if (c) {
      $.preventDefault(), d?.();
      return;
    }
    h?.();
  }, E = /* @__PURE__ */ w(ie, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    p ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ r(Re, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: a ? void 0 : _,
      target: f,
      rel: u,
      "aria-disabled": a || g ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: v,
      children: E
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: m,
      className: x,
      disabled: a,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      onClick: v,
      children: E
    }
  );
}
const xt = "_button_2bqdl_4", kt = "_circle_2bqdl_22", Et = "_sm_2bqdl_36", Nt = "_md_2bqdl_52", St = "_lg_2bqdl_57", Ct = "_icon_2bqdl_62", Lt = "_label_2bqdl_87", $t = "_primary_2bqdl_91", Bt = "_hero_2bqdl_96", Mt = "_secondary_2bqdl_106", jt = "_panel_2bqdl_111", It = "_ghost_2bqdl_116", Rt = "_loading_2bqdl_121", Tt = "_notReady_2bqdl_126", Ht = "_disabled_2bqdl_131", R = {
  button: xt,
  circle: kt,
  sm: Et,
  md: Nt,
  lg: St,
  icon: Ct,
  label: Lt,
  primary: $t,
  hero: Bt,
  secondary: Mt,
  panel: jt,
  ghost: It,
  loading: Rt,
  notReady: Tt,
  disabled: Ht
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
  className: h
}, m) {
  const y = d && !c, p = [
    R.button,
    R[t],
    R[n],
    o === "panel" && R.panel,
    a && R.loading,
    c && R.disabled,
    y && !a && R.notReady,
    h ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "button",
    {
      ref: m,
      type: u,
      className: p,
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
      "aria-disabled": y ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: R.circle, children: /* @__PURE__ */ r("span", { className: R.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Re, { size: "sm", tone: "current" }) : s }) }),
        i !== void 0 ? /* @__PURE__ */ r("span", { className: `${R.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function Ft(e) {
  return `armada-text-${e}`;
}
const At = "_root_14vmn_3", qt = "_primary_14vmn_7", Dt = "_secondary_14vmn_11", Ot = "_muted_14vmn_15", Ee = {
  root: At,
  primary: qt,
  secondary: Dt,
  muted: Ot
};
function cs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const i = [Ft(e), Ee.root, Ee[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: i, ...s });
}
const Wt = "_gem_11k5t_3", zt = "_deep_11k5t_10", Pt = "_current_11k5t_17", Vt = "_auto_11k5t_24", Ut = "_wordmark_11k5t_31", Ne = {
  gem: Wt,
  deep: zt,
  current: Pt,
  auto: Vt,
  wordmark: Ut
}, Zt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Xt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Kt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const i = `${D().replace(/:/g, "")}-sunrise`, l = `url(#${i})`, a = [Ne[t], o].filter(Boolean).join(" ");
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
        Zt.map((d) => /* @__PURE__ */ r("path", { d, fill: l }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Xt, className: Ne.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ w("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Te = "(hover: hover) and (pointer: fine)";
function Yt(e) {
  const t = window.matchMedia(Te);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Gt() {
  return window.matchMedia(Te).matches;
}
function Qt() {
  return !0;
}
function Jt() {
  return pe(Yt, Gt, Qt);
}
const en = "_wrapper_g3fmr_4", tn = "_tooltip_g3fmr_10", nn = "_enter_g3fmr_30", on = "_centered_g3fmr_47", rn = "_centeredText_g3fmr_58", sn = "_rich_g3fmr_69", ln = "_title_g3fmr_77", an = "_description_g3fmr_85", cn = "_bulletList_g3fmr_94", dn = "_bulletItem_g3fmr_103", un = "_bulletDot_g3fmr_109", _n = "_bulletText_g3fmr_118", mn = "_action_g3fmr_126", fn = "_actionText_g3fmr_142", hn = "_tail_g3fmr_154", S = {
  wrapper: en,
  tooltip: tn,
  enter: nn,
  centered: on,
  centeredText: rn,
  rich: sn,
  title: ln,
  description: an,
  bulletList: cn,
  bulletItem: dn,
  bulletDot: un,
  bulletText: _n,
  action: mn,
  actionText: fn,
  tail: hn
}, me = 8;
function ds(e) {
  const t = D(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, i = e.open !== void 0, l = Jt(), [a, c] = L(!1), d = i ? !!e.open : a, _ = () => c(!0), f = () => c(!1), { refs: u, floatingStyles: h, isPositioned: m, placement: y } = Ve({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Ze(me), Xe({ padding: me }), Ke({ padding: me })],
    whileElementsMounted: Ue
  });
  j(() => {
    if (i || l || !d) return;
    function v(E) {
      const $ = n.current;
      $ && (E.target instanceof Node && $.contains(E.target) || c(!1));
    }
    return document.addEventListener("pointerdown", v), () => document.removeEventListener("pointerdown", v);
  }, [i, l, d]);
  const [p, g = "center"] = y.split("-"), x = (v) => {
    v.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ w(
    "div",
    {
      className: S.wrapper,
      onMouseEnter: !i && l ? _ : void 0,
      onMouseLeave: !i && l ? f : void 0,
      onClick: !i && !l ? () => c((v) => !v) : void 0,
      onFocus: !i && l && !o ? _ : void 0,
      onBlur: !i && l && !o ? f : void 0,
      onFocusCapture: !i && l && o ? _ : void 0,
      onBlurCapture: !i && l && o ? f : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (v) => {
        n.current = v;
        const E = v?.querySelector("[data-tooltip-anchor]");
        u.setReference(E ?? v);
      },
      children: [
        pn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ w(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...h, visibility: m ? "visible" : "hidden" },
            className: [
              S.tooltip,
              S.tail,
              m && S.enter,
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
              e.variant === "rich" && /* @__PURE__ */ w(ie, { children: [
                /* @__PURE__ */ r("p", { className: S.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: S.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: S.bulletList, children: e.bullets.map((v, E) => /* @__PURE__ */ w("li", { className: S.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: S.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: S.bulletText, children: v })
                ] }, E)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function pn(e, t) {
  if (!ze(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Pe(n, { "aria-describedby": o || void 0 });
}
function bn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ M.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ M.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ M.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const yn = /* @__PURE__ */ M.forwardRef(bn);
function gn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ M.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ M.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ M.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const vn = /* @__PURE__ */ M.forwardRef(gn);
function wn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ M.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ M.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ M.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const de = /* @__PURE__ */ M.forwardRef(wn), xn = "_clear_1qww1_3", kn = "_hidden_1qww1_22", En = "_wash_1qww1_28", Nn = "_panel_1qww1_33", Sn = "_icon_1qww1_48", K = {
  clear: xn,
  hidden: kn,
  wash: En,
  panel: Nn,
  icon: Sn
};
function Cn({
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
const Ln = "_field_x0w5g_3", $n = "_input_x0w5g_28", Bn = "_slot_x0w5g_35", Mn = "_label_x0w5g_36", jn = "_labelled_x0w5g_42", In = "_sizeMd_x0w5g_46", Rn = "_sizeLg_x0w5g_51", Tn = "_insetEnd_x0w5g_58", Hn = "_surfaceWash_x0w5g_70", Fn = "_surfacePanel_x0w5g_74", An = "_inputUi_x0w5g_115", qn = "_inputMono_x0w5g_122", Dn = "_control_x0w5g_162", On = "_floating_x0w5g_183", C = {
  field: Ln,
  input: $n,
  slot: Bn,
  label: Mn,
  labelled: jn,
  sizeMd: In,
  sizeLg: Rn,
  insetEnd: Tn,
  surfaceWash: Hn,
  surfacePanel: Fn,
  inputUi: An,
  inputMono: qn,
  control: Dn,
  floating: On
}, Wn = {
  wash: C.surfaceWash,
  panel: C.surfacePanel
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
  defaultValue: h,
  label: m,
  onInput: y,
  disabled: p,
  "aria-label": g,
  ...x
}, v) {
  const E = D(), $ = _ ?? (m ? E : void 0), J = String(u ?? "").length > 0, [U, ue] = L(
    () => String(h ?? "").length > 0
  ), A = u !== void 0 ? J : U, W = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: v,
      id: $,
      type: f,
      value: u,
      defaultValue: h,
      disabled: p,
      "aria-label": m ? void 0 : g,
      onInput: (q) => {
        u === void 0 && ue(q.currentTarget.value.length > 0), y?.(q);
      },
      className: [C.input, o === "mono" ? C.inputMono : C.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ w(
    "span",
    {
      className: [
        C.field,
        t === "lg" ? C.sizeLg : C.sizeMd,
        Wn[n],
        m ? C.labelled : "",
        m && A ? C.floating : "",
        l && !p || i ? C.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: s }) : null,
        m ? /* @__PURE__ */ w("span", { className: C.control, children: [
          W,
          /* @__PURE__ */ r("label", { className: C.label, htmlFor: $, children: m })
        ] }) : W,
        l && !p ? /* @__PURE__ */ r(Cn, { surface: n, label: a, hidden: !J, onClear: c }) : null,
        i ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), zn = "_root_k3c5z_3", Pn = "_input_k3c5z_10", Vn = "_surfaceWash_k3c5z_27", Un = "_surfacePanel_k3c5z_31", Zn = "_count_k3c5z_71", Y = {
  root: zn,
  input: Pn,
  surfaceWash: Vn,
  surfacePanel: Un,
  count: Zn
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
  const c = D(), d = o ?? c, _ = D(), f = String(i ?? "").length, u = t && s != null, h = [l, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ w("div", { className: [Y.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...a,
        id: d,
        value: i,
        maxLength: s,
        "aria-describedby": h,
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
const Xn = "_root_dxxim_3", Kn = "_rootFullWidth_dxxim_13", Yn = "_key_dxxim_17", Gn = "_keyBackspace_dxxim_54", Qn = "_backspaceIcon_dxxim_58", G = {
  root: Xn,
  rootFullWidth: Kn,
  key: Yn,
  keyBackspace: Gn,
  backspaceIcon: Qn
}, Jn = [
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
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Jn.map((s) => {
    const i = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [G.key, i && G.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": i ? "Delete" : s === "." ? "Decimal point" : s,
        children: i ? /* @__PURE__ */ r(vn, { className: G.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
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
function eo(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function to(e, t) {
  const n = eo(e, t);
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
function no(e, t) {
  return V(to(e, t));
}
function oo(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function ro(e, t) {
  return /^\d$/.test(t) ? V(`${e}${t}`) : V(e);
}
function so(e) {
  return e ? e.includes(".") ? V(e) : V(`${e}.`) : "0.";
}
function io(e) {
  return e ? V(e.slice(0, -1)) : "";
}
function fs(e, t) {
  return t === "backspace" ? io(e) : t === "." ? so(e) : ro(e, t);
}
function lo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const ao = 479, He = `(max-width: ${ao}px)`;
function co(e) {
  const t = window.matchMedia(He);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function uo() {
  return window.matchMedia(He).matches;
}
function _o() {
  return !1;
}
function mo() {
  return pe(co, uo, _o);
}
function fo(e = typeof window > "u" ? "" : window.location.search) {
  const t = mo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function ho() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hs() {
  const [e, t] = L(!1), n = le(() => {
    ho() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = le((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const po = "_root_4e6qr_3", bo = "_keypad_4e6qr_10", yo = "_field_4e6qr_16", go = "_measure_4e6qr_31", vo = "_display_4e6qr_44", wo = "_input_4e6qr_45", xo = "_fieldHasValue_4e6qr_70", ko = "_displayActive_4e6qr_74", Eo = "_displayError_4e6qr_79", No = "_inputInert_4e6qr_100", So = "_caret_4e6qr_104", Co = "_caretError_4e6qr_123", Lo = "_describedBy_4e6qr_144", B = {
  root: po,
  keypad: bo,
  field: yo,
  measure: go,
  display: vo,
  input: wo,
  fieldHasValue: xo,
  displayActive: ko,
  displayError: Eo,
  inputInert: No,
  caret: So,
  caretError: Co,
  describedBy: Lo
};
function $o(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Se = 2, Bo = 2;
function Mo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), i = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const f = e.value.slice(t) || "0", u = a.measureText(f);
    return c - u.actualBoundingBoxLeft - Se - Bo;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + Se;
}
function Ce(e, t) {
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
  const u = fo(), m = (i === "auto" ? u : i) === "keypad", y = D(), p = N(null), g = N(null), x = N(null), [v, E] = L(!1), [$, J] = L(0), [U, ue] = L(null), A = oo(t), W = lo(t), q = !!s, Ae = le(
    (k) => {
      p.current = k, Ce(f, k), Ce(a, k);
    },
    [f, a]
  ), _e = N(!1);
  j(() => {
    if (_e.current) return;
    if (!l || m) {
      _e.current = !0;
      return;
    }
    const k = window.setTimeout(() => {
      _e.current = !0;
      const T = p.current;
      T?.focus({ preventScroll: !0 }), T && document.activeElement === T && E(!0);
    }, 0);
    return () => window.clearTimeout(k);
  }, [l, m]);
  const Z = le(() => {
    const k = p.current;
    if (!k) return;
    const T = Mo(k);
    J((X) => Math.abs(X - T) < 0.5 ? X : T);
  }, []);
  return j(() => {
    if (!v) return;
    const k = () => {
      document.activeElement === p.current && Z();
    };
    return document.addEventListener("selectionchange", k), () => document.removeEventListener("selectionchange", k);
  }, [v, Z]), ae(() => {
    v && Z();
  }, [v, A, U, Z]), ae(() => {
    const k = g.current, T = x.current;
    if (!k || !T) return;
    const X = () => {
      const ee = getComputedStyle(k), qe = (parseFloat(ee.paddingLeft) || 0) + (parseFloat(ee.paddingRight) || 0), De = k.clientWidth - qe, Oe = Number(ee.getPropertyValue("--semantic-component-amount-font-size")) || Number(ee.getPropertyValue("--primitives-fontSize-4xl")), xe = $o(T.scrollWidth, De, Oe);
      ue((ke) => ke === xe ? ke : xe);
    };
    X();
    const we = new ResizeObserver(X);
    return we.observe(k), () => we.disconnect();
  }, [A]), /* @__PURE__ */ w(
    "div",
    {
      ref: g,
      className: [B.root, m ? B.keypad : "", c ? Ie.shake : "", _].filter(Boolean).join(" "),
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
                  className: [B.display, W ? B.displayActive : "", q ? B.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? A : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: Ae,
                  type: "text",
                  inputMode: m ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [B.input, m ? B.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (k) => n(no(k.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": q || void 0,
                  "aria-describedby": q ? y : void 0,
                  readOnly: m,
                  tabIndex: m ? -1 : void 0,
                  onFocus: () => {
                    E(!0), Z();
                  },
                  onBlur: () => E(!1)
                }
              ),
              v && !m ? /* @__PURE__ */ r(
                "span",
                {
                  className: [B.caret, q ? B.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        q ? /* @__PURE__ */ r("span", { id: y, className: B.describedBy, children: s }) : null
      ]
    }
  );
}), jo = "_container_1w8ub_3", Io = "_headerRow_1w8ub_10", Ro = "_stepName_1w8ub_16", To = "_stepCount_1w8ub_25", Ho = "_progressBar_1w8ub_34", Fo = "_segment_1w8ub_40", Ao = "_active_1w8ub_47", qo = "_error_1w8ub_51", Do = "_confirmed_1w8ub_55", H = {
  container: jo,
  headerRow: Io,
  stepName: Ro,
  stepCount: To,
  progressBar: Ho,
  segment: Fo,
  active: Ao,
  error: qo,
  confirmed: Do
};
function Oo({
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
const Wo = "_srOnly_1kuax_3", zo = {
  srOnly: Wo
}, Po = 220, Vo = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Uo = "_shell_1blb6_3", Zo = "_shellSimple_1blb6_20", Xo = "_shellImmersive_1blb6_29", Ko = "_headerImmersive_1blb6_34", Yo = "_headerSideSlot_1blb6_42", Go = "_back_1blb6_43", Qo = "_headerCenter_1blb6_44", Jo = "_close_1blb6_48", er = "_contentImmersive_1blb6_54", tr = "_contentExit_1blb6_60", nr = "_stepBodyEnter_1blb6_67", or = "_actionRowEnter_1blb6_68", rr = "_headerExit_1blb6_74", sr = "_header_1blb6_34", ir = "_headerSimple_1blb6_116", lr = "_headerTitle_1blb6_138", ar = "_backIcon_1blb6_186", cr = "_headerNoSteps_1blb6_232", dr = "_logoSlot_1blb6_236", ur = "_logo_1blb6_236", _r = "_stepsWrap_1blb6_247", mr = "_content_1blb6_54", fr = "_contentSimple_1blb6_263", hr = "_stepShell_1blb6_282", pr = "_stepShellFollowup_1blb6_290", br = "_stepShellExit_1blb6_294", b = {
  shell: Uo,
  shellSimple: Zo,
  shellImmersive: Xo,
  headerImmersive: Ko,
  headerSideSlot: Yo,
  back: Go,
  headerCenter: Qo,
  close: Jo,
  contentImmersive: er,
  contentExit: tr,
  stepBodyEnter: nr,
  actionRowEnter: or,
  headerExit: rr,
  header: sr,
  headerSimple: ir,
  headerTitle: lr,
  backIcon: ar,
  headerNoSteps: cr,
  logoSlot: dr,
  logo: ur,
  stepsWrap: _r,
  content: mr,
  contentSimple: fr,
  stepShell: hr,
  stepShellFollowup: pr,
  stepShellExit: br
}, bs = b.actionRowEnter, ys = b.stepBodyEnter;
function yr({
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
  children: h
}) {
  const m = N(null), y = u ?? m, p = l === "simple", g = a === "immersive", x = [
    b.header,
    (i || p) && b.headerNoSteps,
    p && b.headerSimple,
    g && b.headerImmersive,
    _ && b.headerExit
  ].filter(Boolean).join(" "), v = [
    b.shell,
    p && b.shellSimple,
    g && b.shellImmersive
  ].filter(Boolean).join(" "), E = [
    b.content,
    p && b.contentSimple,
    g && b.contentImmersive,
    _ && b.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ r(
    ye,
    {
      ref: y,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? b.close : void 0,
      icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: f
    }
  );
  return /* @__PURE__ */ w("div", { className: v, style: _ ? Vo : void 0, children: [
    /* @__PURE__ */ r("header", { className: x, children: p ? /* @__PURE__ */ w(ie, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: b.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(yn, { className: b.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: b.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: b.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: g ? zo.srOnly : b.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ w(ie, { children: [
      /* @__PURE__ */ r("div", { className: b.logoSlot, children: /* @__PURE__ */ r(Kt, { variant: "mark", tone: "auto", className: b.logo }) }),
      i ? null : /* @__PURE__ */ r("div", { className: b.stepsWrap, children: /* @__PURE__ */ r(
        Oo,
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
    /* @__PURE__ */ r("div", { className: E, children: h })
  ] });
}
function gr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function vr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), i = N(e), l = N("idle"), a = N(null), [c, d] = L(e), [_, f] = L(t), [u, h] = L("idle"), [m, y] = L(!1);
  function p(x) {
    s.current = x, i.current = x, l.current = "idle", d(x), f(o.current), h("idle");
  }
  ae(() => {
    if (n || gr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && y(!0), p(e);
      return;
    }
    e !== s.current && (i.current = e, l.current !== "exit" && (l.current = "exit", h("exit"), a.current = window.setTimeout(() => {
      a.current = null, y(!0), p(i.current);
    }, Po)));
  }, [e, n]), ae(() => {
    u === "idle" && e === c && f(t);
  }, [t, u, e, c]), j(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const g = [
    b.stepShell,
    u === "exit" ? b.stepShellExit : "",
    m && u !== "exit" ? b.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: g,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let Q = 0, re = null;
function wr() {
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
function xr() {
  if (Q = Math.max(0, Q - 1), Q > 0 || re === null) return;
  const { body: e, documentElement: t } = document, n = re;
  re = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ge(e) {
  j(() => {
    if (e)
      return wr(), xr;
  }, [e]);
}
const P = [];
let ce = !1;
function Fe(e) {
  if (e.key !== "Escape") return;
  const t = P[P.length - 1];
  t && (e.preventDefault(), t());
}
function kr() {
  ce || (ce = !0, document.addEventListener("keydown", Fe));
}
function Er() {
  P.length === 0 && ce && (document.removeEventListener("keydown", Fe), ce = !1);
}
function ve(e, t = !0) {
  const n = N(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return P.push(o), kr(), () => {
      const s = P.indexOf(o);
      s >= 0 && P.splice(s, 1), Er();
    };
  }, [t]);
}
const Nr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Sr(e) {
  return Array.from(e.querySelectorAll(Nr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Cr(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const i = Sr(e.current);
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
let se = 0;
const fe = /* @__PURE__ */ new Set();
function Lr(e) {
  return fe.add(e), () => fe.delete(e);
}
function Le() {
  return se;
}
function $e() {
  fe.forEach((e) => e());
}
function gs() {
  return se += 1, $e(), () => {
    se = Math.max(0, se - 1), $e();
  };
}
function $r() {
  return pe(Lr, Le, Le);
}
function Br(e) {
  const t = N(null);
  j(() => {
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
  const l = N(null), a = $r(), c = a === 0;
  ge(!0), Br(!0), ve(n, !t), Cr(l, c && !t), j(() => {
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
    wt,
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
const qr = "_stepColumn_1wf9x_4", Dr = "_stepColumnFill_1wf9x_13", Be = {
  stepColumn: qr,
  stepColumnFill: Dr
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
  children: h
}) {
  if (!e && !a) return null;
  const m = [Be.stepColumn, u && Be.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Tr, { label: n, exiting: a, onClose: t, children: /* @__PURE__ */ r(
    yr,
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
      children: c !== void 0 ? /* @__PURE__ */ r(vr, { stepKey: c, skipExit: a, children: /* @__PURE__ */ r("div", { className: m, children: h }) }) : /* @__PURE__ */ r("div", { className: m, children: h })
    }
  ) });
}
const Or = "_scrim_6h4f6_3", Wr = "_scrimExit_6h4f6_13", zr = "_panel_6h4f6_17", Pr = "_panelExit_6h4f6_38", Vr = "_header_6h4f6_42", Ur = "_title_6h4f6_54", Zr = "_body_6h4f6_68", O = {
  scrim: Or,
  scrimExit: Wr,
  panel: zr,
  panelExit: Pr,
  header: Vr,
  title: Ur,
  body: Zr
}, Me = 240;
function Xr() {
  return typeof window > "u" ? Me : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Me;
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
  const c = D(), d = N(null), [_, f] = L(e), [u, h] = L(!1);
  if (ge(e || u), ve(t, _ && !u), j(() => {
    if (e) {
      f(!0), h(!1);
      return;
    }
    if (!_) return;
    const y = Xr();
    if (y === 0) {
      f(!1), h(!1);
      return;
    }
    h(!0);
    const p = window.setTimeout(() => {
      f(!1), h(!1);
    }, y);
    return () => window.clearTimeout(p);
  }, [e, _]), j(() => {
    !_ || u || !e || d.current?.focus();
  }, [_, u, e]), !_) return null;
  const m = [O.panel, s, u && O.panelExit].filter(Boolean).join(" ");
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
            className: m,
            tabIndex: -1,
            ref: d,
            onClick: (y) => y.stopPropagation(),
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
}, je = 320;
function rs() {
  return typeof window > "u" ? je : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : je;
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
  const _ = D(), [f, u] = L(e), [h, m] = L(!1), y = N(n);
  if (y.current = n, ge(e || h), ve(t, f && !h), j(() => {
    if (e) {
      u(!0), m(!1);
      return;
    }
    if (!f) return;
    const g = rs();
    if (g === 0) {
      u(!1), m(!1), y.current?.();
      return;
    }
    m(!0);
    const x = window.setTimeout(() => {
      u(!1), m(!1), y.current?.();
    }, g);
    return () => window.clearTimeout(x);
  }, [e, f]), !f) return null;
  const p = [F.sheet, l, h && F.sheetExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r(
      "div",
      {
        className: [F.scrim, h && F.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ w(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? _ : void 0,
            "aria-label": o ? void 0 : s,
            className: p,
            onClick: (g) => g.stopPropagation(),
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
const Es = Ie.shake;
export {
  ps as AmountInput,
  Kt as ArmadaLogo,
  je as BOTTOM_SHEET_EXIT_MS,
  ks as BottomSheet,
  wt as Button,
  Cn as ClearButton,
  vs as FlowFooter,
  Tr as FlowModalOverlay,
  ws as FlowShell,
  ye as IconButton,
  ao as MOBILE_LAYOUT_MAX_WIDTH_PX,
  He as MOBILE_LAYOUT_QUERY,
  yr as ModalShell,
  vr as ModalStepSwitch,
  ms as NumericKeypad,
  Me as SIDE_PANEL_EXIT_MS,
  xs as SidePanel,
  Re as Spinner,
  Oo as Steps,
  cs as Text,
  _s as TextArea,
  us as TextField,
  ds as Tooltip,
  io as applyKeypadBackspace,
  so as applyKeypadDecimal,
  ro as applyKeypadDigit,
  fs as applyKeypadKey,
  rs as bottomSheetExitMs,
  oo as formatAmountInputDisplay,
  lo as hasActiveAmount,
  Es as incompleteCtaShakeClass,
  bs as modalActionRowEnter,
  ys as modalStepBodyEnter,
  gs as registerNestedDialog,
  no as sanitizeAmountEdit,
  V as sanitizeAmountInput,
  Xr as sidePanelExitMs,
  fo as useAmountEntryMode,
  ge as useBodyScrollLock,
  ve as useEscapeKey,
  Cr as useFocusTrap,
  mo as useMobileLayout,
  $r as useNestedDialogCount,
  hs as useNudgeShake,
  Br as useRestoreFocus
};
