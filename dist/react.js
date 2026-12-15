import { jsx as r, jsxs as v, Fragment as le } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as Oe, forwardRef as he, useId as D, useSyncExternalStore as pe, useRef as N, useState as L, useEffect as M, isValidElement as We, cloneElement as Pe, useCallback as ie, useLayoutEffect as ae } from "react";
import { useFloating as ze, autoUpdate as Ve, offset as Ue, flip as Ze, shift as Xe } from "@floating-ui/react";
import { createPortal as be } from "react-dom";
const Ke = "_shake_1hdv3_2", Be = {
  shake: Ke
}, Ye = "_spinner_1ijdj_3", Ge = "_ring_1ijdj_10", Qe = "_md_1ijdj_14", Je = "_sm_1ijdj_24", et = "_lavender_1ijdj_34", tt = "_current_1ijdj_38", nt = "_tick_1ijdj_42", ot = "_tickSweep_1ijdj_1", P = {
  spinner: Ye,
  ring: Ge,
  md: Qe,
  sm: Je,
  lavender: et,
  current: tt,
  tick: nt,
  tickSweep: ot,
  static: "_static_1ijdj_92"
}, rt = { sm: 12, md: 24 };
function Me({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = rt[e], s = Oe(() => Array.from({ length: o }, (i, a) => a), [o]), l = [P.spinner, P[e], P[t], n === "static" ? P.static : ""].filter(Boolean).join(" ");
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
const st = "_btn_1gxj9_4", lt = "_sm_1gxj9_28", it = "_md_1gxj9_35", at = "_lg_1gxj9_42", ct = "_leading_1gxj9_49", dt = "_trailing_1gxj9_52", ut = "_icon_1gxj9_56", _t = "_primary_1gxj9_80", mt = "_hero_1gxj9_85", ft = "_secondary_1gxj9_95", ht = "_panel_1gxj9_100", pt = "_ghost_1gxj9_105", bt = "_loading_1gxj9_110", yt = "_notReady_1gxj9_115", gt = "_disabled_1gxj9_120", I = {
  btn: st,
  sm: lt,
  md: it,
  lg: at,
  leading: ct,
  trailing: dt,
  icon: ut,
  primary: _t,
  hero: mt,
  secondary: ft,
  panel: ht,
  ghost: pt,
  loading: bt,
  notReady: yt,
  disabled: gt
};
function vt({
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
  href: _,
  target: f,
  rel: u,
  onClick: h,
  type: m = "button",
  className: g
}) {
  const p = l != null || i, w = c && !a, k = [
    I.btn,
    I[e],
    I[t],
    n === "panel" && I.panel,
    s != null && I.leading,
    p && I.trailing,
    i && I.loading,
    a && I.disabled,
    w && !i && I.notReady,
    g ?? ""
  ].filter(Boolean).join(" "), b = (j) => {
    if (i || a) {
      j.preventDefault();
      return;
    }
    if (c) {
      j.preventDefault(), d?.();
      return;
    }
    h?.();
  }, x = /* @__PURE__ */ v(le, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    p ? /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(Me, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: k,
      href: a ? void 0 : _,
      target: f,
      rel: u,
      "aria-disabled": a || w ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: b,
      children: x
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: m,
      className: k,
      disabled: a,
      "aria-disabled": w ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: b,
      children: x
    }
  );
}
const wt = "_button_2bqdl_4", xt = "_circle_2bqdl_22", kt = "_sm_2bqdl_36", Et = "_md_2bqdl_52", Nt = "_lg_2bqdl_57", St = "_icon_2bqdl_62", Ct = "_label_2bqdl_87", Lt = "_primary_2bqdl_91", jt = "_hero_2bqdl_96", $t = "_secondary_2bqdl_106", Bt = "_panel_2bqdl_111", Mt = "_ghost_2bqdl_116", It = "_loading_2bqdl_121", Rt = "_notReady_2bqdl_126", Tt = "_disabled_2bqdl_131", R = {
  button: wt,
  circle: xt,
  sm: kt,
  md: Et,
  lg: Nt,
  icon: St,
  label: Ct,
  primary: Lt,
  hero: jt,
  secondary: $t,
  panel: Bt,
  ghost: Mt,
  loading: It,
  notReady: Rt,
  disabled: Tt
}, Ie = he(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: l,
  "aria-label": i,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: _,
  onClick: f,
  type: u = "button",
  className: h
}, m) {
  const g = d && !c, p = [
    R.button,
    R[t],
    R[n],
    o === "panel" && R.panel,
    a && R.loading,
    c && R.disabled,
    g && !a && R.notReady,
    h ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v(
    "button",
    {
      ref: m,
      type: u,
      className: p,
      onClick: (k) => {
        if (a || c) {
          k.preventDefault();
          return;
        }
        if (d) {
          k.preventDefault(), _?.();
          return;
        }
        f?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: R.circle, children: /* @__PURE__ */ r("span", { className: R.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Me, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${R.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function Ht(e) {
  return `armada-text-${e}`;
}
const Ft = "_root_14vmn_3", At = "_primary_14vmn_7", qt = "_secondary_14vmn_11", Dt = "_muted_14vmn_15", ke = {
  root: Ft,
  primary: At,
  secondary: qt,
  muted: Dt
};
function cs({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [Ht(e), ke.root, ke[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Ot = "_gem_11k5t_3", Wt = "_deep_11k5t_10", Pt = "_current_11k5t_17", zt = "_auto_11k5t_24", Vt = "_wordmark_11k5t_31", Ee = {
  gem: Ot,
  deep: Wt,
  current: Pt,
  auto: zt,
  wordmark: Vt
}, Ut = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Zt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Xt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${D().replace(/:/g, "")}-sunrise`, i = `url(#${l})`, a = [Ee[t], o].filter(Boolean).join(" ");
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
        Ut.map((d) => /* @__PURE__ */ r("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Zt, className: Ee.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ v("linearGradient", { id: l, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Re = "(hover: hover) and (pointer: fine)";
function Kt(e) {
  const t = window.matchMedia(Re);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Yt() {
  return window.matchMedia(Re).matches;
}
function Gt() {
  return !0;
}
function Qt() {
  return pe(Kt, Yt, Gt);
}
const Jt = "_wrapper_g3fmr_4", en = "_tooltip_g3fmr_10", tn = "_enter_g3fmr_30", nn = "_centered_g3fmr_47", on = "_centeredText_g3fmr_58", rn = "_rich_g3fmr_69", sn = "_title_g3fmr_77", ln = "_description_g3fmr_85", an = "_bulletList_g3fmr_94", cn = "_bulletItem_g3fmr_103", dn = "_bulletDot_g3fmr_109", un = "_bulletText_g3fmr_118", _n = "_action_g3fmr_126", mn = "_actionText_g3fmr_142", fn = "_tail_g3fmr_154", S = {
  wrapper: Jt,
  tooltip: en,
  enter: tn,
  centered: nn,
  centeredText: on,
  rich: rn,
  title: sn,
  description: ln,
  bulletList: an,
  bulletItem: cn,
  bulletDot: dn,
  bulletText: un,
  action: _n,
  actionText: mn,
  tail: fn
}, me = 8;
function ds(e) {
  const t = D(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, i = Qt(), [a, c] = L(!1), d = l ? !!e.open : a, _ = () => c(!0), f = () => c(!1), { refs: u, floatingStyles: h, isPositioned: m, placement: g } = ze({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Ue(me), Ze({ padding: me }), Xe({ padding: me })],
    whileElementsMounted: Ve
  });
  M(() => {
    if (l || i || !d) return;
    function b(x) {
      const j = n.current;
      j && (x.target instanceof Node && j.contains(x.target) || c(!1));
    }
    return document.addEventListener("pointerdown", b), () => document.removeEventListener("pointerdown", b);
  }, [l, i, d]);
  const [p, w = "center"] = g.split("-"), k = (b) => {
    b.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ v(
    "div",
    {
      className: S.wrapper,
      onMouseEnter: !l && i ? _ : void 0,
      onMouseLeave: !l && i ? f : void 0,
      onClick: !l && !i ? () => c((b) => !b) : void 0,
      onFocus: !l && i && !o ? _ : void 0,
      onBlur: !l && i && !o ? f : void 0,
      onFocusCapture: !l && i && o ? _ : void 0,
      onBlurCapture: !l && i && o ? f : void 0,
      onKeyDown: o ? void 0 : k,
      ref: (b) => {
        n.current = b;
        const x = b?.querySelector("[data-tooltip-anchor]");
        u.setReference(x ?? b);
      },
      children: [
        hn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ v(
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
            "data-align": w,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: S.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: S.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ v(le, { children: [
                /* @__PURE__ */ r("p", { className: S.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: S.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: S.bulletList, children: e.bullets.map((b, x) => /* @__PURE__ */ v("li", { className: S.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: S.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: S.bulletText, children: b })
                ] }, x)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function hn(e, t) {
  if (!We(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Pe(n, { "aria-describedby": o || void 0 });
}
function pn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const bn = /* @__PURE__ */ B.forwardRef(pn);
function yn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const gn = /* @__PURE__ */ B.forwardRef(yn);
function vn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const de = /* @__PURE__ */ B.forwardRef(vn), wn = "_clear_1qww1_3", xn = "_hidden_1qww1_22", kn = "_wash_1qww1_28", En = "_panel_1qww1_33", Nn = "_icon_1qww1_48", K = {
  clear: wn,
  hidden: xn,
  wash: kn,
  panel: En,
  icon: Nn
};
function Sn({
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
const Cn = "_field_x0w5g_3", Ln = "_input_x0w5g_28", jn = "_slot_x0w5g_35", $n = "_label_x0w5g_36", Bn = "_labelled_x0w5g_42", Mn = "_sizeMd_x0w5g_46", In = "_sizeLg_x0w5g_51", Rn = "_insetEnd_x0w5g_58", Tn = "_surfaceWash_x0w5g_70", Hn = "_surfacePanel_x0w5g_74", Fn = "_inputUi_x0w5g_115", An = "_inputMono_x0w5g_122", qn = "_control_x0w5g_162", Dn = "_floating_x0w5g_183", C = {
  field: Cn,
  input: Ln,
  slot: jn,
  label: $n,
  labelled: Bn,
  sizeMd: Mn,
  sizeLg: In,
  insetEnd: Rn,
  surfaceWash: Tn,
  surfacePanel: Hn,
  inputUi: Fn,
  inputMono: An,
  control: qn,
  floating: Dn
}, On = {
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
  id: _,
  type: f = "text",
  value: u,
  defaultValue: h,
  label: m,
  onInput: g,
  disabled: p,
  "aria-label": w,
  ...k
}, b) {
  const x = D(), j = _ ?? (m ? x : void 0), J = String(u ?? "").length > 0, [U, ue] = L(
    () => String(h ?? "").length > 0
  ), A = u !== void 0 ? J : U, W = /* @__PURE__ */ r(
    "input",
    {
      ...k,
      ref: b,
      id: j,
      type: f,
      value: u,
      defaultValue: h,
      disabled: p,
      "aria-label": m ? void 0 : w,
      onInput: (q) => {
        u === void 0 && ue(q.currentTarget.value.length > 0), g?.(q);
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
        On[n],
        m ? C.labelled : "",
        m && A ? C.floating : "",
        i && !p || l ? C.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: s }) : null,
        m ? /* @__PURE__ */ v("span", { className: C.control, children: [
          W,
          /* @__PURE__ */ r("label", { className: C.label, htmlFor: j, children: m })
        ] }) : W,
        i && !p ? /* @__PURE__ */ r(Sn, { surface: n, label: a, hidden: !J, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: C.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), Wn = "_root_k3c5z_3", Pn = "_input_k3c5z_10", zn = "_surfaceWash_k3c5z_27", Vn = "_surfacePanel_k3c5z_31", Un = "_count_k3c5z_71", Y = {
  root: Wn,
  input: Pn,
  surfaceWash: zn,
  surfacePanel: Vn,
  count: Un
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
  const c = D(), d = o ?? c, _ = D(), f = String(l ?? "").length, u = t && s != null, h = [i, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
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
    u ? /* @__PURE__ */ v("p", { id: _, className: Y.count, children: [
      f,
      "/",
      s
    ] }) : null
  ] });
}
const Zn = "_root_dxxim_3", Xn = "_rootFullWidth_dxxim_13", Kn = "_key_dxxim_17", Yn = "_keyBackspace_dxxim_54", Gn = "_backspaceIcon_dxxim_58", G = {
  root: Zn,
  rootFullWidth: Xn,
  key: Kn,
  keyBackspace: Yn,
  backspaceIcon: Gn
}, Qn = [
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
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Qn.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [G.key, l && G.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(gn, { className: G.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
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
function Jn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function eo(e, t) {
  const n = Jn(e, t);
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
function to(e, t) {
  return V(eo(e, t));
}
function no(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function oo(e, t) {
  return /^\d$/.test(t) ? V(`${e}${t}`) : V(e);
}
function ro(e) {
  return e ? e.includes(".") ? V(e) : V(`${e}.`) : "0.";
}
function so(e) {
  return e ? V(e.slice(0, -1)) : "";
}
function fs(e, t) {
  return t === "backspace" ? so(e) : t === "." ? ro(e) : oo(e, t);
}
function lo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const io = 479, Te = `(max-width: ${io}px)`;
function ao(e) {
  const t = window.matchMedia(Te);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function co() {
  return window.matchMedia(Te).matches;
}
function uo() {
  return !1;
}
function _o() {
  return pe(ao, co, uo);
}
function mo(e = typeof window > "u" ? "" : window.location.search) {
  const t = _o(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function fo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hs() {
  const [e, t] = L(!1), n = ie(() => {
    fo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = ie((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const ho = "_root_4e6qr_3", po = "_keypad_4e6qr_10", bo = "_field_4e6qr_16", yo = "_measure_4e6qr_31", go = "_display_4e6qr_44", vo = "_input_4e6qr_45", wo = "_fieldHasValue_4e6qr_70", xo = "_displayActive_4e6qr_74", ko = "_displayError_4e6qr_79", Eo = "_inputInert_4e6qr_100", No = "_caret_4e6qr_104", So = "_caretError_4e6qr_123", Co = "_describedBy_4e6qr_144", $ = {
  root: ho,
  keypad: po,
  field: bo,
  measure: yo,
  display: go,
  input: vo,
  fieldHasValue: wo,
  displayActive: xo,
  displayError: ko,
  inputInert: Eo,
  caret: No,
  caretError: So,
  describedBy: Co
};
function Lo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ne = 2, jo = 2;
function $o(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const f = e.value.slice(t) || "0", u = a.measureText(f);
    return c - u.actualBoundingBoxLeft - Ne - jo;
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
  className: _
}, f) {
  const u = mo(), m = (l === "auto" ? u : l) === "keypad", g = D(), p = N(null), w = N(null), k = N(null), [b, x] = L(!1), [j, J] = L(0), [U, ue] = L(null), A = no(t), W = lo(t), q = !!s, Fe = ie(
    (E) => {
      p.current = E, Se(f, E), Se(a, E);
    },
    [f, a]
  ), _e = N(!1);
  M(() => {
    if (_e.current) return;
    if (!i || m) {
      _e.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      _e.current = !0;
      const H = p.current;
      H?.focus({ preventScroll: !0 }), H && document.activeElement === H && x(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [i, m]);
  const Z = ie(() => {
    const E = p.current;
    if (!E) return;
    const H = $o(E);
    J((X) => Math.abs(X - H) < 0.5 ? X : H);
  }, []);
  return M(() => {
    if (!b) return;
    const E = () => {
      document.activeElement === p.current && Z();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [b, Z]), ae(() => {
    b && Z();
  }, [b, A, U, Z]), ae(() => {
    const E = w.current, H = k.current;
    if (!E || !H) return;
    const X = () => {
      const ee = getComputedStyle(E), Ae = (parseFloat(ee.paddingLeft) || 0) + (parseFloat(ee.paddingRight) || 0), qe = E.clientWidth - Ae, De = Number(ee.getPropertyValue("--semantic-component-amount-font-size")) || Number(ee.getPropertyValue("--primitives-fontSize-4xl")), we = Lo(H.scrollWidth, qe, De);
      ue((xe) => xe === we ? xe : we);
    };
    X();
    const ve = new ResizeObserver(X);
    return ve.observe(E), () => ve.disconnect();
  }, [A]), /* @__PURE__ */ v(
    "div",
    {
      ref: w,
      className: [$.root, m ? $.keypad : "", c ? Be.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ v(
          "span",
          {
            className: [$.field, W ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: U === null ? void 0 : { "--amount-font-size": String(U) },
            children: [
              /* @__PURE__ */ r("span", { ref: k, className: $.measure, "aria-hidden": !0, children: A || "0" }),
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
                  ref: Fe,
                  type: "text",
                  inputMode: m ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, m ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (E) => n(to(E.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": q || void 0,
                  "aria-describedby": q ? g : void 0,
                  readOnly: m,
                  tabIndex: m ? -1 : void 0,
                  onFocus: () => {
                    x(!0), Z();
                  },
                  onBlur: () => x(!1)
                }
              ),
              b && !m ? /* @__PURE__ */ r(
                "span",
                {
                  className: [$.caret, q ? $.caretError : ""].filter(Boolean).join(" "),
                  style: { left: j },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        q ? /* @__PURE__ */ r("span", { id: g, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), Bo = "_container_1w8ub_3", Mo = "_headerRow_1w8ub_10", Io = "_stepName_1w8ub_16", Ro = "_stepCount_1w8ub_25", To = "_progressBar_1w8ub_34", Ho = "_segment_1w8ub_40", Fo = "_active_1w8ub_47", Ao = "_error_1w8ub_51", qo = "_confirmed_1w8ub_55", F = {
  container: Bo,
  headerRow: Mo,
  stepName: Io,
  stepCount: Ro,
  progressBar: To,
  segment: Ho,
  active: Fo,
  error: Ao,
  confirmed: qo
};
function Do({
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
      const d = c < t, _ = [
        F.segment,
        n === "confirmed" && F.confirmed,
        n === "error" && d && F.error,
        n === "default" && d && F.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: _ }, c);
    }) })
  ] });
}
const Oo = "_srOnly_1kuax_3", Wo = {
  srOnly: Oo
}, Po = 220, zo = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Vo = "_shell_1blb6_3", Uo = "_shellSimple_1blb6_20", Zo = "_shellImmersive_1blb6_29", Xo = "_headerImmersive_1blb6_34", Ko = "_headerSideSlot_1blb6_42", Yo = "_back_1blb6_43", Go = "_headerCenter_1blb6_44", Qo = "_close_1blb6_48", Jo = "_contentImmersive_1blb6_54", er = "_contentExit_1blb6_60", tr = "_stepBodyEnter_1blb6_67", nr = "_actionRowEnter_1blb6_68", or = "_headerExit_1blb6_74", rr = "_header_1blb6_34", sr = "_headerSimple_1blb6_116", lr = "_headerTitle_1blb6_138", ir = "_backIcon_1blb6_186", ar = "_headerNoSteps_1blb6_232", cr = "_logoSlot_1blb6_236", dr = "_logo_1blb6_236", ur = "_stepsWrap_1blb6_247", _r = "_content_1blb6_54", mr = "_contentSimple_1blb6_263", fr = "_stepShell_1blb6_282", hr = "_stepShellFollowup_1blb6_290", pr = "_stepShellExit_1blb6_294", y = {
  shell: Vo,
  shellSimple: Uo,
  shellImmersive: Zo,
  headerImmersive: Xo,
  headerSideSlot: Ko,
  back: Yo,
  headerCenter: Go,
  close: Qo,
  contentImmersive: Jo,
  contentExit: er,
  stepBodyEnter: tr,
  actionRowEnter: nr,
  headerExit: or,
  header: rr,
  headerSimple: sr,
  headerTitle: lr,
  backIcon: ir,
  headerNoSteps: ar,
  logoSlot: cr,
  logo: dr,
  stepsWrap: ur,
  content: _r,
  contentSimple: mr,
  stepShell: fr,
  stepShellFollowup: hr,
  stepShellExit: pr
}, bs = y.actionRowEnter, ys = y.stepBodyEnter;
function br({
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
  exiting: _ = !1,
  onClose: f,
  closeButtonRef: u,
  children: h
}) {
  const m = N(null), g = u ?? m, p = i === "simple", w = a === "immersive", k = [
    y.header,
    (l || p) && y.headerNoSteps,
    p && y.headerSimple,
    w && y.headerImmersive,
    _ && y.headerExit
  ].filter(Boolean).join(" "), b = [
    y.shell,
    p && y.shellSimple,
    w && y.shellImmersive
  ].filter(Boolean).join(" "), x = [
    y.content,
    p && y.contentSimple,
    w && y.contentImmersive,
    _ && y.contentExit
  ].filter(Boolean).join(" "), j = /* @__PURE__ */ r(
    Ie,
    {
      ref: g,
      variant: w ? "secondary" : "ghost",
      size: "sm",
      className: w ? y.close : void 0,
      icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: f
    }
  );
  return /* @__PURE__ */ v("div", { className: b, style: _ ? zo : void 0, children: [
    /* @__PURE__ */ r("header", { className: k, children: p ? /* @__PURE__ */ v(le, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: y.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(bn, { className: y.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: y.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: y.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: w ? Wo.srOnly : y.headerTitle, children: o }),
      j
    ] }) : /* @__PURE__ */ v(le, { children: [
      /* @__PURE__ */ r("div", { className: y.logoSlot, children: /* @__PURE__ */ r(Xt, { variant: "mark", tone: "auto", className: y.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: y.stepsWrap, children: /* @__PURE__ */ r(
        Do,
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
    /* @__PURE__ */ r("div", { className: x, children: h })
  ] });
}
function yr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function gr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), l = N(e), i = N("idle"), a = N(null), [c, d] = L(e), [_, f] = L(t), [u, h] = L("idle"), [m, g] = L(!1);
  function p(k) {
    s.current = k, l.current = k, i.current = "idle", d(k), f(o.current), h("idle");
  }
  ae(() => {
    if (n || yr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && g(!0), p(e);
      return;
    }
    e !== s.current && (l.current = e, i.current !== "exit" && (i.current = "exit", h("exit"), a.current = window.setTimeout(() => {
      a.current = null, g(!0), p(l.current);
    }, Po)));
  }, [e, n]), ae(() => {
    u === "idle" && e === c && f(t);
  }, [t, u, e, c]), M(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const w = [
    y.stepShell,
    u === "exit" ? y.stepShellExit : "",
    m && u !== "exit" ? y.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: w,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let Q = 0, re = null;
function vr() {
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
function wr() {
  if (Q = Math.max(0, Q - 1), Q > 0 || re === null) return;
  const { body: e, documentElement: t } = document, n = re;
  re = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ye(e) {
  M(() => {
    if (e)
      return vr(), wr;
  }, [e]);
}
const z = [];
let ce = !1;
function He(e) {
  if (e.key !== "Escape") return;
  const t = z[z.length - 1];
  t && (e.preventDefault(), t());
}
function xr() {
  ce || (ce = !0, document.addEventListener("keydown", He));
}
function kr() {
  z.length === 0 && ce && (document.removeEventListener("keydown", He), ce = !1);
}
function ge(e, t = !0) {
  const n = N(e);
  n.current = e, M(() => {
    if (!t) return;
    const o = () => n.current();
    return z.push(o), xr(), () => {
      const s = z.indexOf(o);
      s >= 0 && z.splice(s, 1), kr();
    };
  }, [t]);
}
const Er = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Nr(e) {
  return Array.from(e.querySelectorAll(Er)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Sr(e, t = !0) {
  M(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const l = Nr(e.current);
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
function Cr(e) {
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
function Lr() {
  return pe(Cr, Ce, Ce);
}
function jr(e) {
  const t = N(null);
  M(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const $r = "_overlay_1mqtf_3", Br = "_overlaySkipEnter_1mqtf_25", Mr = "_overlayExiting_1mqtf_30", Ir = "_dialog_1mqtf_43", te = {
  overlay: $r,
  overlaySkipEnter: Br,
  overlayExiting: Mr,
  dialog: Ir
};
function Rr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const i = N(null), a = Lr(), c = a === 0;
  ye(!0), jr(!0), ge(n, !t), Sr(i, c && !t), M(() => {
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
const Tr = "_root_r2z1w_4", Hr = "_slot_r2z1w_11", Fr = "_rootStack_r2z1w_18", ne = {
  root: Tr,
  slot: Hr,
  rootStack: Fr
};
function oe({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    vt,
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
const Ar = "_stepColumn_1wf9x_4", qr = "_stepColumnFill_1wf9x_13", je = {
  stepColumn: Ar,
  stepColumnFill: qr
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
  headerCenter: _,
  onBack: f,
  fill: u = !1,
  children: h
}) {
  if (!e && !a) return null;
  const m = [je.stepColumn, u && je.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Rr, { label: n, exiting: a, onClose: t, children: /* @__PURE__ */ r(
    br,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: i,
      exiting: a,
      chrome: d,
      headerCenter: _,
      onBack: f,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(gr, { stepKey: c, skipExit: a, children: /* @__PURE__ */ r("div", { className: m, children: h }) }) : /* @__PURE__ */ r("div", { className: m, children: h })
    }
  ) });
}
const Dr = "_scrim_6h4f6_3", Or = "_scrimExit_6h4f6_13", Wr = "_panel_6h4f6_17", Pr = "_panelExit_6h4f6_38", zr = "_header_6h4f6_42", Vr = "_title_6h4f6_54", Ur = "_body_6h4f6_68", O = {
  scrim: Dr,
  scrimExit: Or,
  panel: Wr,
  panelExit: Pr,
  header: zr,
  title: Vr,
  body: Ur
}, $e = 240;
function Zr() {
  return typeof window > "u" ? $e : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : $e;
}
function xs({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: l,
  bodyClassName: i,
  children: a
}) {
  const c = D(), d = N(null), [_, f] = L(e), [u, h] = L(!1);
  if (ye(e || u), ge(t, _ && !u), M(() => {
    if (e) {
      f(!0), h(!1);
      return;
    }
    if (!_) return;
    const g = Zr();
    if (g === 0) {
      f(!1), h(!1);
      return;
    }
    h(!0);
    const p = window.setTimeout(() => {
      f(!1), h(!1);
    }, g);
    return () => window.clearTimeout(p);
  }, [e, _]), M(() => {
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
        children: /* @__PURE__ */ v(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            className: m,
            tabIndex: -1,
            ref: d,
            onClick: (g) => g.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ v("div", { className: [O.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: c, className: O.title, children: n }),
                /* @__PURE__ */ r(
                  Ie,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(de, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [O.body, i].filter(Boolean).join(" "), children: a })
            ]
          }
        )
      }
    ),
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
  children: _
}) {
  const f = D(), [u, h] = L(e), [m, g] = L(!1), p = N(t), w = N(n);
  if (p.current = t, w.current = n, ye(e || m), ge(t, u && !m), M(() => {
    if (e) {
      h(!0), g(!1);
      return;
    }
    if (!u) return;
    g(!0);
    const x = window.setTimeout(() => {
      h(!1), g(!1), w.current?.();
    }, rs);
    return () => window.clearTimeout(x);
  }, [e, u]), !u) return null;
  const k = [T.scrim, d, m && T.scrimExit].filter(Boolean).join(" "), b = [T.sheet, i, m && T.sheetExit].filter(Boolean).join(" ");
  return be(
    /* @__PURE__ */ r("div", { className: k, role: "presentation", onClick: t, children: /* @__PURE__ */ v(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": o ? f : void 0,
        "aria-label": o ? void 0 : s,
        className: b,
        onClick: (x) => x.stopPropagation(),
        children: [
          /* @__PURE__ */ r("div", { className: T.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ r("span", { className: T.handle }) }),
          o ? /* @__PURE__ */ v("div", { className: [T.header, a].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ r("h2", { id: f, className: T.title, children: o }),
            l ? /* @__PURE__ */ r("button", { type: "button", className: T.closeButton, "aria-label": "Close", onClick: t, children: /* @__PURE__ */ r(de, { width: 20, height: 20, strokeWidth: 2 }) }) : null
          ] }) : null,
          /* @__PURE__ */ r("div", { className: [T.body, c].filter(Boolean).join(" "), children: _ })
        ]
      }
    ) }),
    document.body
  );
}
const Es = Be.shake;
export {
  ps as AmountInput,
  Xt as ArmadaLogo,
  rs as BOTTOM_SHEET_EXIT_MS,
  ks as BottomSheet,
  vt as Button,
  Sn as ClearButton,
  vs as FlowFooter,
  Rr as FlowModalOverlay,
  ws as FlowShell,
  Ie as IconButton,
  io as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Te as MOBILE_LAYOUT_QUERY,
  br as ModalShell,
  gr as ModalStepSwitch,
  ms as NumericKeypad,
  $e as SIDE_PANEL_EXIT_MS,
  xs as SidePanel,
  Me as Spinner,
  Do as Steps,
  cs as Text,
  _s as TextArea,
  us as TextField,
  ds as Tooltip,
  so as applyKeypadBackspace,
  ro as applyKeypadDecimal,
  oo as applyKeypadDigit,
  fs as applyKeypadKey,
  no as formatAmountInputDisplay,
  lo as hasActiveAmount,
  Es as incompleteCtaShakeClass,
  bs as modalActionRowEnter,
  ys as modalStepBodyEnter,
  gs as registerNestedDialog,
  to as sanitizeAmountEdit,
  V as sanitizeAmountInput,
  Zr as sidePanelExitMs,
  mo as useAmountEntryMode,
  ye as useBodyScrollLock,
  ge as useEscapeKey,
  Sr as useFocusTrap,
  _o as useMobileLayout,
  Lr as useNestedDialogCount,
  hs as useNudgeShake,
  jr as useRestoreFocus
};
