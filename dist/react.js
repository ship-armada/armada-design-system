import { jsx as s, jsxs as N, Fragment as ae } from "react/jsx-runtime";
import * as $ from "react";
import { useMemo as Xe, forwardRef as ce, useId as X, useSyncExternalStore as xe, useRef as E, useState as B, useEffect as j, isValidElement as dt, cloneElement as ut, useCallback as be, useLayoutEffect as le, createElement as se, Fragment as _t } from "react";
import { useFloating as ft, autoUpdate as mt, offset as ht, flip as pt, shift as gt } from "@floating-ui/react";
import { createPortal as Ee } from "react-dom";
const bt = "_shake_1hdv3_2", Ke = {
  shake: bt
}, yt = "_spinner_1ijdj_3", vt = "_ring_1ijdj_10", wt = "_md_1ijdj_14", kt = "_sm_1ijdj_24", Nt = "_lavender_1ijdj_34", St = "_current_1ijdj_38", xt = "_tick_1ijdj_42", Et = "_tickSweep_1ijdj_1", G = {
  spinner: yt,
  ring: vt,
  md: wt,
  sm: kt,
  lavender: Nt,
  current: St,
  tick: xt,
  tickSweep: Et,
  static: "_static_1ijdj_92"
}, Ct = { sm: 12, md: 24 };
function Ye({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ct[e], r = Xe(() => Array.from({ length: o }, (a, l) => l), [o]), i = [G.spinner, G[e], G[t], n === "static" ? G.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: G.ring, children: r.map((a) => /* @__PURE__ */ s("span", { className: G.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Lt = "_btn_sjdk7_4", $t = "_sm_sjdk7_28", Mt = "_md_sjdk7_35", Bt = "_lg_sjdk7_42", jt = "_leading_sjdk7_49", Rt = "_trailing_sjdk7_52", It = "_icon_sjdk7_56", Tt = "_primary_sjdk7_80", Dt = "_hero_sjdk7_85", Ft = "_secondary_sjdk7_95", At = "_panel_sjdk7_100", Ht = "_ghost_sjdk7_105", qt = "_loading_sjdk7_110", Ot = "_notReady_sjdk7_115", Pt = "_disabled_sjdk7_120", q = {
  btn: Lt,
  sm: $t,
  md: Mt,
  lg: Bt,
  leading: jt,
  trailing: Rt,
  icon: It,
  primary: Tt,
  hero: Dt,
  secondary: Ft,
  panel: At,
  ghost: Ht,
  loading: qt,
  notReady: Ot,
  disabled: Pt
};
function Wt({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: r,
  trailingIcon: i,
  loading: a = !1,
  disabled: l = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: m,
  target: h,
  rel: _,
  onClick: f,
  type: u = "button",
  className: p
}) {
  const y = i != null || a, g = c && !l, k = [
    q.btn,
    q[e],
    q[t],
    n === "panel" && q.panel,
    r != null && q.leading,
    y && q.trailing,
    a && q.loading,
    l && q.disabled,
    g && !a && q.notReady,
    p ?? ""
  ].filter(Boolean).join(" "), v = (x) => {
    if (a || l) {
      x.preventDefault();
      return;
    }
    if (c) {
      x.preventDefault(), d?.();
      return;
    }
    f?.();
  }, b = /* @__PURE__ */ N(ae, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(Ye, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: k,
      href: l ? void 0 : m,
      target: h,
      rel: _,
      "aria-disabled": l || g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: v,
      children: b
    }
  ) : /* @__PURE__ */ s(
    "button",
    {
      type: u,
      className: k,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: v,
      children: b
    }
  );
}
const zt = "_button_2bqdl_4", Vt = "_circle_2bqdl_22", Ut = "_sm_2bqdl_36", Zt = "_md_2bqdl_52", Xt = "_lg_2bqdl_57", Kt = "_icon_2bqdl_62", Yt = "_label_2bqdl_87", Gt = "_primary_2bqdl_91", Qt = "_hero_2bqdl_96", Jt = "_secondary_2bqdl_106", en = "_panel_2bqdl_111", tn = "_ghost_2bqdl_116", nn = "_loading_2bqdl_121", on = "_notReady_2bqdl_126", rn = "_disabled_2bqdl_131", P = {
  button: zt,
  circle: Vt,
  sm: Ut,
  md: Zt,
  lg: Xt,
  icon: Kt,
  label: Yt,
  primary: Gt,
  hero: Qt,
  secondary: Jt,
  panel: en,
  ghost: tn,
  loading: nn,
  notReady: on,
  disabled: rn
}, ve = ce(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: r,
  label: i,
  "aria-label": a,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: h,
  type: _ = "button",
  className: f
}, u) {
  const p = d && !c, y = [
    P.button,
    P[t],
    P[n],
    o === "panel" && P.panel,
    l && P.loading,
    c && P.disabled,
    p && !l && P.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    "button",
    {
      ref: u,
      type: _,
      className: y,
      onClick: (k) => {
        if (l || c) {
          k.preventDefault();
          return;
        }
        if (d) {
          k.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: P.circle, children: /* @__PURE__ */ s("span", { className: P.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(Ye, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${P.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function sn(e) {
  return `armada-text-${e}`;
}
const an = "_root_14vmn_3", ln = "_primary_14vmn_7", cn = "_secondary_14vmn_11", dn = "_muted_14vmn_15", Te = {
  root: an,
  primary: ln,
  secondary: cn,
  muted: dn
};
function Ai({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [sn(e), Te.root, Te[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const un = "_gem_11k5t_3", _n = "_deep_11k5t_10", fn = "_current_11k5t_17", mn = "_auto_11k5t_24", hn = "_wordmark_11k5t_31", De = {
  gem: un,
  deep: _n,
  current: fn,
  auto: mn,
  wordmark: hn
}, pn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], gn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function bn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [De[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    "svg",
    {
      className: l,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...r ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        pn.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: gn, className: De.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ N("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ge = "(hover: hover) and (pointer: fine)";
function yn(e) {
  const t = window.matchMedia(Ge);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function vn() {
  return window.matchMedia(Ge).matches;
}
function wn() {
  return !0;
}
function kn() {
  return xe(yn, vn, wn);
}
const Nn = "_wrapper_g3fmr_4", Sn = "_tooltip_g3fmr_10", xn = "_enter_g3fmr_30", En = "_centered_g3fmr_47", Cn = "_centeredText_g3fmr_58", Ln = "_rich_g3fmr_69", $n = "_title_g3fmr_77", Mn = "_description_g3fmr_85", Bn = "_bulletList_g3fmr_94", jn = "_bulletItem_g3fmr_103", Rn = "_bulletDot_g3fmr_109", In = "_bulletText_g3fmr_118", Tn = "_action_g3fmr_126", Dn = "_actionText_g3fmr_142", Fn = "_tail_g3fmr_154", T = {
  wrapper: Nn,
  tooltip: Sn,
  enter: xn,
  centered: En,
  centeredText: Cn,
  rich: Ln,
  title: $n,
  description: Mn,
  bulletList: Bn,
  bulletItem: jn,
  bulletDot: Rn,
  bulletText: In,
  action: Tn,
  actionText: Dn,
  tail: Fn
}, ke = 8;
function Hi(e) {
  const t = X(), n = E(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = kn(), [l, c] = B(!1), d = i ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: p } = ft({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [ht(ke), pt({ padding: ke }), gt({ padding: ke })],
    whileElementsMounted: mt
  });
  j(() => {
    if (i || a || !d) return;
    function v(b) {
      const x = n.current;
      x && (b.target instanceof Node && x.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", v), () => document.removeEventListener("pointerdown", v);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), k = (v) => {
    v.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ N(
    "div",
    {
      className: [T.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !i && a ? m : void 0,
      onMouseLeave: !i && a ? h : void 0,
      onClick: !i && !a ? () => c((v) => !v) : void 0,
      onFocus: !i && a && !o ? m : void 0,
      onBlur: !i && a && !o ? h : void 0,
      onFocusCapture: !i && a && o ? m : void 0,
      onBlurCapture: !i && a && o ? h : void 0,
      onKeyDown: o ? void 0 : k,
      ref: (v) => {
        n.current = v;
        const b = v?.querySelector("[data-tooltip-anchor]");
        _.setReference(b ?? v);
      },
      children: [
        An(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ N(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
            className: [
              T.tooltip,
              T.tail,
              u && T.enter,
              e.variant === "centered" && T.centered,
              e.variant === "rich" && T.rich,
              e.variant === "action" && T.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": y,
            "data-align": g,
            children: [
              e.variant === "centered" && /* @__PURE__ */ s("p", { className: T.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ s("p", { className: T.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ N(ae, { children: [
                /* @__PURE__ */ s("p", { className: T.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: T.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: T.bulletList, children: e.bullets.map((v, b) => /* @__PURE__ */ N("li", { className: T.bulletItem, children: [
                  /* @__PURE__ */ s("span", { className: T.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { className: T.bulletText, children: v })
                ] }, b)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function An(e, t) {
  if (!dt(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return ut(n, { "aria-describedby": o || void 0 });
}
function Hn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ $.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ $.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ $.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const qn = /* @__PURE__ */ $.forwardRef(Hn);
function On({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ $.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ $.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ $.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Pn = /* @__PURE__ */ $.forwardRef(On);
function Wn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ $.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ $.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ $.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const zn = /* @__PURE__ */ $.forwardRef(Wn);
function Vn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ $.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ $.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ $.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const Un = /* @__PURE__ */ $.forwardRef(Vn);
function Zn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ $.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ $.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ $.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const we = /* @__PURE__ */ $.forwardRef(Zn), Xn = "_clear_1qww1_3", Kn = "_hidden_1qww1_22", Yn = "_wash_1qww1_28", Gn = "_panel_1qww1_33", Qn = "_icon_1qww1_48", te = {
  clear: Xn,
  hidden: Kn,
  wash: Yn,
  panel: Gn,
  icon: Qn
};
function Jn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: r,
  onClick: i,
  className: a,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ s(
    "button",
    {
      ...c,
      type: "button",
      className: [
        te.clear,
        e === "panel" ? te.panel : te.wash,
        n ? te.hidden : "",
        a
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || l,
      onMouseDown: (d) => {
        d.preventDefault(), r?.(d);
      },
      onClick: (d) => {
        o?.(), i?.(d);
      },
      children: /* @__PURE__ */ s(we, { className: te.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const eo = "_field_x0w5g_3", to = "_input_x0w5g_28", no = "_slot_x0w5g_35", oo = "_label_x0w5g_36", ro = "_labelled_x0w5g_42", so = "_sizeMd_x0w5g_46", io = "_sizeLg_x0w5g_51", ao = "_insetEnd_x0w5g_58", lo = "_surfaceWash_x0w5g_70", co = "_surfacePanel_x0w5g_74", uo = "_inputUi_x0w5g_115", _o = "_inputMono_x0w5g_122", fo = "_control_x0w5g_162", mo = "_floating_x0w5g_183", D = {
  field: eo,
  input: to,
  slot: no,
  label: oo,
  labelled: ro,
  sizeMd: so,
  sizeLg: io,
  insetEnd: ao,
  surfaceWash: lo,
  surfacePanel: co,
  inputUi: uo,
  inputMono: _o,
  control: fo,
  floating: mo
}, ho = {
  wash: D.surfaceWash,
  panel: D.surfacePanel
}, qi = ce(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: r,
  trailing: i,
  clearable: a = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  className: d,
  id: m,
  type: h = "text",
  value: _,
  defaultValue: f,
  label: u,
  onInput: p,
  disabled: y,
  "aria-label": g,
  ...k
}, v) {
  const b = X(), x = m ?? (u ? b : void 0), W = String(_ ?? "").length > 0, [F, Y] = B(
    () => String(f ?? "").length > 0
  ), w = _ !== void 0 ? W : F, C = /* @__PURE__ */ s(
    "input",
    {
      ...k,
      ref: v,
      id: x,
      type: h,
      value: _,
      defaultValue: f,
      disabled: y,
      "aria-label": u ? void 0 : g,
      onInput: (R) => {
        _ === void 0 && Y(R.currentTarget.value.length > 0), p?.(R);
      },
      className: [D.input, o === "mono" ? D.inputMono : D.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ N(
    "span",
    {
      className: [
        D.field,
        t === "lg" ? D.sizeLg : D.sizeMd,
        ho[n],
        u ? D.labelled : "",
        u && w ? D.floating : "",
        a && !y || i ? D.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: D.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ N("span", { className: D.control, children: [
          C,
          /* @__PURE__ */ s("label", { className: D.label, htmlFor: x, children: u })
        ] }) : C,
        a && !y ? /* @__PURE__ */ s(Jn, { surface: n, label: l, hidden: !W, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: D.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), po = "_root_k3c5z_3", go = "_input_k3c5z_10", bo = "_surfaceWash_k3c5z_27", yo = "_surfacePanel_k3c5z_31", vo = "_count_k3c5z_71", ne = {
  root: po,
  input: go,
  surfaceWash: bo,
  surfacePanel: yo,
  count: vo
};
function Oi({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: i,
  "aria-describedby": a,
  ...l
}) {
  const c = X(), d = o ?? c, m = X(), h = String(i ?? "").length, _ = t && r != null, f = [a, _ ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ N("div", { className: [ne.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": f,
        className: [ne.input, e === "panel" ? ne.surfacePanel : ne.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ N("p", { id: m, className: ne.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const wo = "_root_dxxim_3", ko = "_rootFullWidth_dxxim_13", No = "_key_dxxim_17", So = "_keyBackspace_dxxim_54", xo = "_backspaceIcon_dxxim_58", oe = {
  root: wo,
  rootFullWidth: ko,
  key: No,
  keyBackspace: So,
  backspaceIcon: xo
}, Eo = [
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
function Pi({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [oe.root, n && oe.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Eo.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [oe.key, i && oe.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(Pn, { className: oe.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function J(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, r = 0;
  for (const i of t) {
    if (i >= "0" && i <= "9") {
      if (o) {
        if (r >= 6) continue;
        r += 1;
      }
      n += i;
      continue;
    }
    i === "." && !o && (o = !0, n += i);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Co(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Lo(e, t) {
  const n = Co(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const i = e.split(",").length - 1, a = e.slice(o + 1).replace(/\D/g, "").length;
  return i === 1 && a !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function $o(e, t) {
  return J(Lo(e, t));
}
function Mo(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Bo(e, t) {
  return /^\d$/.test(t) ? J(`${e}${t}`) : J(e);
}
function jo(e) {
  return e ? e.includes(".") ? J(e) : J(`${e}.`) : "0.";
}
function Ro(e) {
  return e ? J(e.slice(0, -1)) : "";
}
function Wi(e, t) {
  return t === "backspace" ? Ro(e) : t === "." ? jo(e) : Bo(e, t);
}
function Io(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const To = 479, Qe = `(max-width: ${To}px)`;
function Do(e) {
  const t = window.matchMedia(Qe);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Fo() {
  return window.matchMedia(Qe).matches;
}
function Ao() {
  return !1;
}
function Ho() {
  return xe(Do, Fo, Ao);
}
function qo(e = typeof window > "u" ? "" : window.location.search) {
  const t = Ho(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Oo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function zi() {
  const [e, t] = B(!1), n = be(() => {
    Oo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = be((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Po = "_root_4e6qr_3", Wo = "_keypad_4e6qr_10", zo = "_field_4e6qr_16", Vo = "_measure_4e6qr_31", Uo = "_display_4e6qr_44", Zo = "_input_4e6qr_45", Xo = "_fieldHasValue_4e6qr_70", Ko = "_displayActive_4e6qr_74", Yo = "_displayError_4e6qr_79", Go = "_inputInert_4e6qr_100", Qo = "_caret_4e6qr_104", Jo = "_caretError_4e6qr_123", er = "_describedBy_4e6qr_144", A = {
  root: Po,
  keypad: Wo,
  field: zo,
  measure: Vo,
  display: Uo,
  input: Zo,
  fieldHasValue: Xo,
  displayActive: Ko,
  displayError: Yo,
  inputInert: Go,
  caret: Qo,
  caretError: Jo,
  describedBy: er
};
function tr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Fe = 2, nr = 2;
function or(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = l.measureText(h);
    return c - _.actualBoundingBoxLeft - Fe - nr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Fe;
}
function Ae(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Vi = ce(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: i = "auto",
  focusOnOpen: a = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, h) {
  const _ = qo(), u = (i === "auto" ? _ : i) === "keypad", p = X(), y = E(null), g = E(null), k = E(null), [v, b] = B(!1), [x, W] = B(0), [F, Y] = B(null), w = Mo(t), C = Io(t), R = !!r, O = be(
    (L) => {
      y.current = L, Ae(h, L), Ae(l, L);
    },
    [h, l]
  ), z = E(!1);
  j(() => {
    if (z.current) return;
    if (!a || u) {
      z.current = !0;
      return;
    }
    const L = window.setTimeout(() => {
      z.current = !0;
      const V = y.current;
      V?.focus({ preventScroll: !0 }), V && document.activeElement === V && b(!0);
    }, 0);
    return () => window.clearTimeout(L);
  }, [a, u]);
  const I = be(() => {
    const L = y.current;
    if (!L) return;
    const V = or(L);
    W((ee) => Math.abs(ee - V) < 0.5 ? ee : V);
  }, []);
  return j(() => {
    if (!v) return;
    const L = () => {
      document.activeElement === y.current && I();
    };
    return document.addEventListener("selectionchange", L), () => document.removeEventListener("selectionchange", L);
  }, [v, I]), le(() => {
    v && I();
  }, [v, w, F, I]), le(() => {
    const L = g.current, V = k.current;
    if (!L || !V) return;
    const ee = () => {
      const ue = getComputedStyle(L), at = (parseFloat(ue.paddingLeft) || 0) + (parseFloat(ue.paddingRight) || 0), lt = L.clientWidth - at, ct = Number(ue.getPropertyValue("--semantic-component-amount-font-size")) || Number(ue.getPropertyValue("--primitives-fontSize-4xl")), Re = tr(V.scrollWidth, lt, ct);
      Y((Ie) => Ie === Re ? Ie : Re);
    };
    ee();
    const je = new ResizeObserver(ee);
    return je.observe(L), () => je.disconnect();
  }, [w]), /* @__PURE__ */ N(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? Ke.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ N(
          "span",
          {
            className: [A.field, C ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: k, className: A.measure, "aria-hidden": !0, children: w || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, C ? A.displayActive : "", R ? A.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: C ? w : "0"
                }
              ),
              /* @__PURE__ */ s(
                "input",
                {
                  ref: O,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [A.input, u ? A.inputInert : ""].filter(Boolean).join(" "),
                  value: w,
                  onChange: (L) => n($o(L.target.value, w)),
                  "aria-label": o,
                  "aria-invalid": R || void 0,
                  "aria-describedby": R ? p : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    b(!0), I();
                  },
                  onBlur: () => b(!1)
                }
              ),
              v && !u ? /* @__PURE__ */ s(
                "span",
                {
                  className: [A.caret, R ? A.caretError : ""].filter(Boolean).join(" "),
                  style: { left: x },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        R ? /* @__PURE__ */ s("span", { id: p, className: A.describedBy, children: r }) : null
      ]
    }
  );
}), rr = "_container_1w8ub_3", sr = "_headerRow_1w8ub_10", ir = "_stepName_1w8ub_16", ar = "_stepCount_1w8ub_25", lr = "_progressBar_1w8ub_34", cr = "_segment_1w8ub_40", dr = "_active_1w8ub_47", ur = "_error_1w8ub_51", _r = "_confirmed_1w8ub_55", U = {
  container: rr,
  headerRow: sr,
  stepName: ir,
  stepCount: ar,
  progressBar: lr,
  segment: cr,
  active: dr,
  error: ur,
  confirmed: _r
};
function fr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ N("div", { className: U.container, children: [
    /* @__PURE__ */ N("div", { className: U.headerRow, children: [
      /* @__PURE__ */ s("span", { className: U.stepName, children: i }),
      r ? null : /* @__PURE__ */ s("span", { className: U.stepCount, children: a })
    ] }),
    /* @__PURE__ */ s("div", { className: U.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        U.segment,
        n === "confirmed" && U.confirmed,
        n === "error" && d && U.error,
        n === "default" && d && U.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: m }, c);
    }) })
  ] });
}
const mr = "_srOnly_1kuax_3", hr = {
  srOnly: mr
}, pr = 220, gr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, br = "_shell_1blb6_3", yr = "_shellSimple_1blb6_20", vr = "_shellImmersive_1blb6_29", wr = "_headerImmersive_1blb6_34", kr = "_headerSideSlot_1blb6_42", Nr = "_back_1blb6_43", Sr = "_headerCenter_1blb6_44", xr = "_close_1blb6_48", Er = "_contentImmersive_1blb6_54", Cr = "_contentExit_1blb6_60", Lr = "_stepBodyEnter_1blb6_67", $r = "_actionRowEnter_1blb6_68", Mr = "_headerExit_1blb6_74", Br = "_header_1blb6_34", jr = "_headerSimple_1blb6_116", Rr = "_headerTitle_1blb6_138", Ir = "_backIcon_1blb6_186", Tr = "_headerNoSteps_1blb6_232", Dr = "_logoSlot_1blb6_236", Fr = "_logo_1blb6_236", Ar = "_stepsWrap_1blb6_247", Hr = "_content_1blb6_54", qr = "_contentSimple_1blb6_263", Or = "_stepShell_1blb6_282", Pr = "_stepShellFollowup_1blb6_290", Wr = "_stepShellExit_1blb6_294", S = {
  shell: br,
  shellSimple: yr,
  shellImmersive: vr,
  headerImmersive: wr,
  headerSideSlot: kr,
  back: Nr,
  headerCenter: Sr,
  close: xr,
  contentImmersive: Er,
  contentExit: Cr,
  stepBodyEnter: Lr,
  actionRowEnter: $r,
  headerExit: Mr,
  header: Br,
  headerSimple: jr,
  headerTitle: Rr,
  backIcon: Ir,
  headerNoSteps: Tr,
  logoSlot: Dr,
  logo: Fr,
  stepsWrap: Ar,
  content: Hr,
  contentSimple: qr,
  stepShell: Or,
  stepShellFollowup: Pr,
  stepShellExit: Wr
}, Ui = S.actionRowEnter, Zi = S.stepBodyEnter;
function zr({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: r = !1,
  hideSteps: i = !1,
  chrome: a = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: h,
  closeButtonRef: _,
  children: f
}) {
  const u = E(null), p = _ ?? u, y = a === "simple", g = l === "immersive", k = [
    S.header,
    (i || y) && S.headerNoSteps,
    y && S.headerSimple,
    g && S.headerImmersive,
    m && S.headerExit
  ].filter(Boolean).join(" "), v = [
    S.shell,
    y && S.shellSimple,
    g && S.shellImmersive
  ].filter(Boolean).join(" "), b = [
    S.content,
    y && S.contentSimple,
    g && S.contentImmersive,
    m && S.contentExit
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ s(
    ve,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? S.close : void 0,
      icon: /* @__PURE__ */ s(we, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ N("div", { className: v, style: m ? gr : void 0, children: [
    /* @__PURE__ */ s("header", { className: k, children: y ? /* @__PURE__ */ N(ae, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(qn, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? hr.srOnly : S.headerTitle, children: o }),
      x
    ] }) : /* @__PURE__ */ N(ae, { children: [
      /* @__PURE__ */ s("div", { className: S.logoSlot, children: /* @__PURE__ */ s(bn, { variant: "mark", tone: "auto", className: S.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: S.stepsWrap, children: /* @__PURE__ */ s(
        fr,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      x
    ] }) }),
    /* @__PURE__ */ s("div", { className: b, children: f })
  ] });
}
function Vr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ur({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = E(t);
  o.current = t;
  const r = E(e), i = E(e), a = E("idle"), l = E(null), [c, d] = B(e), [m, h] = B(t), [_, f] = B("idle"), [u, p] = B(!1);
  function y(k) {
    r.current = k, i.current = k, a.current = "idle", d(k), h(o.current), f("idle");
  }
  le(() => {
    if (n || Vr()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, pr)));
  }, [e, n]), le(() => {
    _ === "idle" && e === c && h(t);
  }, [t, _, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const g = [
    S.stepShell,
    _ === "exit" ? S.stepShellExit : "",
    u && _ !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "div",
    {
      className: g,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: m
    }
  );
}
let ie = 0, pe = null;
function Zr() {
  if (ie += 1, ie > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  pe = {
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
function Xr() {
  if (ie = Math.max(0, ie - 1), ie > 0 || pe === null) return;
  const { body: e, documentElement: t } = document, n = pe;
  pe = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Ce(e) {
  j(() => {
    if (e)
      return Zr(), Xr;
  }, [e]);
}
const Q = [];
let ye = !1;
function Je(e) {
  if (e.key !== "Escape") return;
  const t = Q[Q.length - 1];
  t && (e.preventDefault(), t());
}
function Kr() {
  ye || (ye = !0, document.addEventListener("keydown", Je));
}
function Yr() {
  Q.length === 0 && ye && (document.removeEventListener("keydown", Je), ye = !1);
}
function Le(e, t = !0) {
  const n = E(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return Q.push(o), Kr(), () => {
      const r = Q.indexOf(o);
      r >= 0 && Q.splice(r, 1), Yr();
    };
  }, [t]);
}
const Gr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Qr(e) {
  return Array.from(e.querySelectorAll(Gr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function $e(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = Qr(e.current);
      if (i.length === 0) {
        r.preventDefault();
        return;
      }
      const a = i[0], l = i[i.length - 1], c = document.activeElement, d = c === e.current;
      if (r.shiftKey) {
        (d || c === a || !e.current.contains(c)) && (r.preventDefault(), l?.focus());
        return;
      }
      (d || c === l) && (r.preventDefault(), a?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let ge = 0;
const Se = /* @__PURE__ */ new Set();
function Jr(e) {
  return Se.add(e), () => Se.delete(e);
}
function He() {
  return ge;
}
function qe() {
  Se.forEach((e) => e());
}
function Xi() {
  return ge += 1, qe(), () => {
    ge = Math.max(0, ge - 1), qe();
  };
}
function Me() {
  return xe(Jr, He, He);
}
function Be(e) {
  const t = E(null);
  j(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const es = "_overlay_1erf4_3", ts = "_overlaySkipEnter_1erf4_25", ns = "_overlayExiting_1erf4_30", os = "_dialog_1erf4_43", _e = {
  overlay: es,
  overlaySkipEnter: ts,
  overlayExiting: ns,
  dialog: os
};
function rs({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = E(null), l = Me(), c = l === 0;
  Ce(!0), Be(!0), Le(n, !t), $e(a, c && !t), j(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    _e.overlay,
    r && _e.overlaySkipEnter,
    t && _e.overlayExiting
  ].filter(Boolean).join(" ");
  return Ee(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: _e.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const ss = "_root_r2z1w_4", is = "_slot_r2z1w_11", as = "_rootStack_r2z1w_18", fe = {
  root: ss,
  slot: is,
  rootStack: as
};
function me({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    Wt,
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
function Ki({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [fe.root, o === "stack" && fe.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ N("footer", { className: r, children: [
    /* @__PURE__ */ s(me, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(me, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ N("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: fe.slot, children: /* @__PURE__ */ s(me, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: fe.slot, children: /* @__PURE__ */ s(me, { action: e, fallback: "primary" }) })
  ] });
}
const ls = "_stepColumn_1wf9x_4", cs = "_stepColumnFill_1wf9x_13", Oe = {
  stepColumn: ls,
  stepColumnFill: cs
};
function Yi({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: r,
  status: i = "default",
  hideSteps: a = !1,
  exiting: l = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: m,
  onBack: h,
  fill: _ = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [Oe.stepColumn, _ && Oe.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(rs, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    zr,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: i,
      hideSteps: a,
      exiting: l,
      chrome: d,
      headerCenter: m,
      onBack: h,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ s(Ur, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const ds = "_scrim_1mg36_3", us = "_scrimExit_1mg36_13", _s = "_panel_1mg36_17", fs = "_panelExit_1mg36_34", ms = "_header_1mg36_38", hs = "_title_1mg36_50", ps = "_body_1mg36_64", K = {
  scrim: ds,
  scrimExit: us,
  panel: _s,
  panelExit: fs,
  header: ms,
  title: hs,
  body: ps
}, Pe = 240;
function gs() {
  return typeof window > "u" ? Pe : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Pe;
}
function Gi({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = E(null), [m, h] = B(e), [_, f] = B(!1), u = Me(), p = u === 0;
  if (Ce(e || _), Be(m), Le(t, m && !_), $e(d, m && p), j(() => {
    if (e) {
      h(!0), f(!1);
      return;
    }
    if (!m) return;
    const g = gs();
    if (g === 0) {
      h(!1), f(!1);
      return;
    }
    f(!0);
    const k = window.setTimeout(() => {
      h(!1), f(!1);
    }, g);
    return () => window.clearTimeout(k);
  }, [e, m]), j(() => {
    !m || _ || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [m, _, e, p]), !m) return null;
  const y = [K.panel, r, _ && K.panelExit].filter(Boolean).join(" ");
  return Ee(
    /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, _ && K.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ N(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": u > 0 ? !0 : void 0,
            className: y,
            tabIndex: -1,
            ref: d,
            onClick: (g) => g.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ N("div", { className: [K.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: K.title, children: n }),
                /* @__PURE__ */ s(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(we, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ s("div", { className: [K.body, a].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const bs = "_scrim_1uked_3", ys = "_scrimExit_1uked_17", vs = "_sheet_1uked_21", ws = "_sheetExit_1uked_42", ks = "_handleRow_1uked_46", Ns = "_handle_1uked_46", Ss = "_header_1uked_60", xs = "_title_1uked_70", Es = "_body_1uked_84", Z = {
  scrim: bs,
  scrimExit: ys,
  sheet: vs,
  sheetExit: ws,
  handleRow: ks,
  handle: Ns,
  header: Ss,
  title: xs,
  body: Es
}, We = 320;
function Cs() {
  return typeof window > "u" ? We : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : We;
}
function Qi({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: r,
  showClose: i = !0,
  sheetClassName: a,
  headerClassName: l,
  bodyClassName: c,
  children: d
}) {
  const m = X(), h = E(null), [_, f] = B(e), [u, p] = B(!1), y = E(n);
  y.current = n;
  const g = Me(), k = g === 0;
  if (Ce(e || u), Be(_), Le(t, _ && !u), $e(h, _ && k), j(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = Cs();
    if (b === 0) {
      f(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const x = window.setTimeout(() => {
      f(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout(x);
  }, [e, _]), j(() => {
    !_ || u || !e || !k || h.current?.focus({ preventScroll: !0 });
  }, [_, u, e, k]), !_) return null;
  const v = [Z.sheet, a, u && Z.sheetExit].filter(Boolean).join(" ");
  return Ee(
    /* @__PURE__ */ s(
      "div",
      {
        className: [Z.scrim, u && Z.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ N(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? m : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": g > 0 ? !0 : void 0,
            className: v,
            tabIndex: -1,
            ref: h,
            onClick: (b) => b.stopPropagation(),
            children: [
              /* @__PURE__ */ s("div", { className: Z.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: Z.handle }) }),
              o ? /* @__PURE__ */ N("div", { className: [Z.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: Z.title, children: o }),
                i ? /* @__PURE__ */ s(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(we, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ s("div", { className: [Z.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Ls = "_surface_1iaqz_1", $s = "_pass_1iaqz_13", Ms = "_hero_1iaqz_20", Bs = "_featured_1iaqz_29", js = "_subtle_1iaqz_34", Rs = "_item_1iaqz_39", Is = "_subtlePanel_1iaqz_44", Ts = "_itemPanel_1iaqz_48", re = {
  surface: Ls,
  pass: $s,
  hero: Ms,
  featured: Bs,
  subtle: js,
  item: Rs,
  subtlePanel: Is,
  itemPanel: Ts
};
function Ji({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    re.surface,
    re[e],
    a && e === "subtle" && re.subtlePanel,
    a && e === "item" && re.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: re.pass, children: r }) });
}
const de = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, Ds = de["balance-roll-start"], Fs = de["balance-roll"], et = de["balance-stagger"], ze = de["balance-fold"], As = de["balance-settle"];
function Hs() {
  return Ds;
}
function tt() {
  return Fs;
}
const qs = "_root_1ps7r_3", Os = "_digitColumn_1ps7r_13", Ps = "_digitTrack_1ps7r_21", Ws = "_digitTrackRoll_1ps7r_28", zs = "_digitHidden_1ps7r_37", Vs = "_digitVisible_1ps7r_41", Us = "_digitCell_1ps7r_46", Zs = "_separator_1ps7r_53", Xs = "_separatorVisible_1ps7r_61", Ks = "_paddingFold_1ps7r_70", Ys = "_collapsed_1ps7r_75", H = {
  root: qs,
  digitColumn: Os,
  digitTrack: Ps,
  digitTrackRoll: Ws,
  digitHidden: zs,
  digitVisible: Vs,
  digitCell: Us,
  separator: Zs,
  separatorVisible: Xs,
  paddingFold: Ks,
  collapsed: Ys
}, nt = 1;
function Ve(e) {
  const t = [];
  let n = 0;
  for (let o = 0; o < e.length; o += 1) {
    const r = e.charAt(o);
    if (r >= "0" && r <= "9") {
      t.push({
        type: "digit",
        digit: Number(r),
        digitIndex: n,
        key: `d-${o}`
      }), n += 1;
      continue;
    }
    t.push({ type: "separator", char: r, key: `s-${o}` });
  }
  return t;
}
function Ue(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function Ze(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function ot(e, t, n) {
  if (t !== "fromValue" || !n)
    return Ve(e).map((u, p, y) => {
      const g = y.slice(0, p).filter((k) => k.type === "digit").length;
      return u.type === "separator" ? { type: "separator", char: u.char, key: u.key, digitIndex: g, inFrom: !0, inTo: !0 } : {
        type: "digit",
        key: u.key,
        digitIndex: g,
        fromDigit: 0,
        toDigit: u.digit,
        inFrom: !0,
        inTo: !0
      };
    });
  const o = Ue(n), r = Ue(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${Ze(r.intDigits)}.${"0".repeat(a)}` : Ze(r.intDigits), h = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return Ve(m).map((u) => {
    if (u.type === "separator") {
      const y = u.char === ".";
      return {
        type: "separator",
        char: u.char,
        key: u.key,
        digitIndex: f,
        inFrom: y ? l.frac > 0 : d(f - 1, l),
        inTo: y ? c.frac > 0 : d(f - 1, c)
      };
    }
    const p = {
      type: "digit",
      key: u.key,
      digitIndex: f,
      fromDigit: h[f] ?? 0,
      toDigit: _[f] ?? 0,
      inFrom: d(f, l),
      inTo: d(f, c)
    };
    return f += 1, p;
  });
}
function Gs(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - ze + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${ze}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function rt(e, t, n) {
  return t + Math.max(0, e - 1) * n + As;
}
function ea(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = tt(),
  digitStaggerMs: r = et
} = {}) {
  const i = ot(e, t, n).filter((a) => a.type === "digit");
  return rt(i.length, o, r);
}
function Qs(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + nt * 10 + n;
}
function Js() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ei({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = Qs(e, t), m = o ? d : c, h = o && d !== c;
  return /* @__PURE__ */ s(
    "span",
    {
      className: [H.digitColumn, r ? H.digitVisible : H.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ s(
        "span",
        {
          className: h ? `${H.digitTrack} ${H.digitTrackRoll}` : H.digitTrack,
          style: {
            "--digit-offset": m,
            transitionDuration: h ? `${i}ms` : void 0,
            transitionDelay: h ? `${n * a}ms` : void 0
          },
          children: Array.from({ length: (nt + 2) * 10 }, (_, f) => /* @__PURE__ */ s("span", { className: H.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function ta({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = Hs(),
  rollDurationMs: l = tt(),
  digitStaggerMs: c = et,
  onRollEnd: d
}) {
  const m = Js(), h = n && !m, [_, f] = B(!h || o === "fromValue"), [u, p] = B(!1), y = Xe(
    () => ot(e, o, r),
    [e, o, r]
  );
  j(() => {
    if (!h) {
      f(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), p(!1);
      let W = 0;
      const F = window.requestAnimationFrame(() => {
        W = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(W);
      };
    }
    f(!1), p(!1);
    const b = i === 0 ? a : 0, x = window.setTimeout(() => {
      f(!0), p(!0);
    }, b);
    return () => window.clearTimeout(x);
  }, [h, o, a, i, e, r]);
  const g = E(d);
  j(() => {
    g.current = d;
  });
  const k = y.filter((b) => b.type === "digit").length;
  j(() => {
    if (!h) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      rt(k, l, c)
    );
    return () => window.clearTimeout(b);
  }, [h, u, l, c, k]);
  const v = [H.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ s("span", { className: v, "aria-label": e, children: y.map((b) => {
    const x = Gs(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      ei,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: x
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, _ && H.separatorVisible, x?.className].filter(Boolean).join(" "),
        style: x?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: v, "aria-label": e, children: e });
}
const ti = "_glyph_8bioo_1", ni = {
  glyph: ti
};
function na({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    ve,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: ni.glyph, children: n ? /* @__PURE__ */ s(Un, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(zn, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const st = ce(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? se("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : se(_t, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return se(
      "svg",
      {
        ref: r,
        width: e,
        height: e,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...o,
        className: i
      },
      t
    );
  }
);
st.displayName = "BaseIcon";
const oi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = ce(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? se(
        st,
        { fallback: a, ...l, ref: c },
        it(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function it(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? it(i) : void 0;
    return se(o, c, d);
  });
}
const ri = {
  branded: [
    [
      "path",
      {
        fill: "#0B53BF",
        d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18"
      }
    ],
    [
      "path",
      {
        fill: "#fff",
        d: "M13.62 5.45v1.159a5.64 5.64 0 0 1 4.005 5.394 5.64 5.64 0 0 1-4.005 5.394v1.16a6.74 6.74 0 0 0 5.13-6.554 6.74 6.74 0 0 0-5.13-6.553m-7.245 6.553a5.64 5.64 0 0 1 4.005-5.394V5.45a6.74 6.74 0 0 0-5.13 6.553 6.74 6.74 0 0 0 5.13 6.553v-1.159a5.63 5.63 0 0 1-4.005-5.394"
      }
    ],
    [
      "path",
      {
        fill: "#fff",
        d: "M14.419 13.258c0-2.301-3.606-1.356-3.606-2.627 0-.456.366-.748 1.063-.748.833 0 1.12.405 1.21.95h1.147c-.102-1.024-.69-1.67-1.67-1.863v-.904h-1.125v.872c-1.075.137-1.75.762-1.75 1.693 0 2.312 3.611 1.445 3.611 2.694 0 .472-.455.787-1.226.787-1.007 0-1.339-.444-1.462-1.057H9.49c.073 1.122.764 1.823 1.947 1.999v.886h1.125v-.875c1.153-.149 1.856-.82 1.856-1.807"
      }
    ]
  ],
  mono: [
    [
      "path",
      {
        fill: "currentColor",
        d: "M12 21c4.99 0 9-4.01 9-9s-4.01-9-9-9-9 4.01-9 9 4.01 9 9 9m2.475-7.578c0-1.31-.787-1.76-2.362-1.946-1.125-.152-1.35-.45-1.35-.978 0-.523.377-.86 1.125-.86.675 0 1.052.224 1.237.787.04.112.152.185.265.185h.596a.256.256 0 0 0 .264-.259v-.039c-.152-.827-.827-1.614-1.687-1.687v-.827c0-.152-.113-.265-.298-.298h-.495c-.152 0-.293.112-.332.298v.827c-1.125.151-1.873 1.012-1.873 1.951 0 1.238.748 1.722 2.323 1.913 1.052.185 1.39.41 1.39 1.012 0 .597-.53 1.013-1.238 1.013-.98 0-1.316-.416-1.429-.979-.034-.146-.146-.225-.259-.225h-.641a.256.256 0 0 0-.259.264v.04c.146.934.748 1.575 1.986 1.76v.833c0 .152.112.253.298.293h.54c.146 0 .248-.102.287-.293v-.833c1.125-.185 1.912-.939 1.912-1.952m-6.262 2.803a5.6 5.6 0 0 0 1.875 1.135c.112.079.225.225.225.338v.528c0 .073 0 .113-.04.146-.033.152-.185.225-.337.152a6.751 6.751 0 0 1 0-12.864c.04-.034.112-.034.152-.034.152.034.225.147.225.298v.524c0 .19-.073.303-.225.376a5.55 5.55 0 0 0-3.336 3.336 5.59 5.59 0 0 0 1.46 6.065m5.514-10.413c.034-.152.186-.225.338-.152a6.8 6.8 0 0 1 4.387 4.427c1.125 3.56-.827 7.352-4.387 8.477-.04.033-.113.033-.152.033-.152-.033-.225-.146-.225-.298v-.523c0-.191.073-.303.225-.377a5.55 5.55 0 0 0 3.335-3.335 5.585 5.585 0 0 0-3.335-7.2c-.113-.079-.225-.225-.225-.377v-.523c0-.079 0-.113.04-.152",
        fillRule: "evenodd",
        clipRule: "evenodd"
      }
    ]
  ],
  background: [
    [
      "g",
      {
        clipPath: "url(#USDC__a)"
      },
      [
        [
          "path",
          {
            fill: "#0B53BF",
            d: "M24 0H0v24h24z"
          }
        ],
        [
          "path",
          {
            fill: "#fff",
            d: "M12 20c4.435 0 8-3.565 8-8s-3.565-8-8-8-8 3.565-8 8 3.565 8 8 8m2.2-6.735c0-1.165-.7-1.565-2.1-1.73-1-.135-1.2-.4-1.2-.87 0-.465.335-.765 1-.765.6 0 .935.2 1.1.7.035.1.135.165.235.165h.53c.135 0 .235-.1.235-.23v-.036c-.135-.734-.735-1.434-1.5-1.5v-.734c0-.135-.1-.235-.265-.265h-.44c-.135 0-.26.1-.295.265V9c-1 .135-1.665.9-1.665 1.735 0 1.1.665 1.53 2.065 1.7.935.165 1.235.365 1.235.9 0 .53-.47.9-1.1.9-.87 0-1.17-.37-1.27-.87-.03-.13-.13-.2-.23-.2h-.57c-.13 0-.23.1-.23.235v.035c.13.83.665 1.4 1.765 1.565v.74c0 .135.1.224.265.26h.48c.13 0 .22-.09.255-.26V15c1-.165 1.7-.835 1.7-1.735m-5.566 2.49c.483.443 1.05.786 1.666 1.01.1.07.2.2.2.3v.47c0 .064 0 .1-.035.13-.03.134-.165.2-.3.134a6 6 0 0 1 0-11.435c.035-.03.1-.03.135-.03.135.03.2.13.2.265v.465c0 .17-.065.27-.2.335a4.93 4.93 0 0 0-2.965 2.965 4.965 4.965 0 0 0 1.299 5.391M13.535 6.5c.03-.135.165-.2.3-.135a6.05 6.05 0 0 1 3.9 3.935c1 3.165-.735 6.535-3.9 7.535-.035.03-.1.03-.135.03-.135-.03-.2-.13-.2-.265v-.465c0-.17.065-.27.2-.335a4.93 4.93 0 0 0 2.965-2.965 4.967 4.967 0 0 0-2.965-6.4c-.1-.07-.2-.2-.2-.335v-.465c0-.07 0-.1.035-.135",
            fillRule: "evenodd",
            clipRule: "evenodd"
          }
        ]
      ]
    ],
    [
      "defs",
      {},
      [
        [
          "clipPath",
          {
            id: "USDC__a"
          },
          [
            [
              "path",
              {
                fill: "#fff",
                d: "M0 0h24v24H0z"
              }
            ]
          ]
        ]
      ]
    ]
  ]
}, si = oi("TokenUSDC", ri), ii = "_badge_qlmjk_1", ai = "_md_qlmjk_10", li = "_sm_qlmjk_15", ci = "_icon_qlmjk_20", he = {
  badge: ii,
  md: ai,
  sm: li,
  icon: ci
};
function oa({ size: e = "md", className: t }) {
  const n = [he.badge, e === "sm" ? he.sm : he.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(si, { variant: "branded", className: he.icon }) });
}
const di = "_tag_8jmbz_1", ui = "_dot_8jmbz_18", _i = "_active_8jmbz_25", fi = "_warning_8jmbz_26", mi = "_error_8jmbz_27", hi = "_neutral_8jmbz_28", pi = "_lavender_8jmbz_29", Ne = {
  tag: di,
  dot: ui,
  active: _i,
  warning: fi,
  error: mi,
  neutral: hi,
  lavender: pi
};
function ra({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ N("span", { className: [Ne.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Ne.dot, Ne[t]].join(" ") }),
    e
  ] });
}
const gi = "_track_6g3ol_1", bi = "_trackWash_6g3ol_11", yi = "_trackPanel_6g3ol_15", vi = "_trackSm_6g3ol_19", wi = "_trackMd_6g3ol_24", ki = "_trackScroll_6g3ol_28", Ni = "_scroller_6g3ol_34", Si = "_scrollerFadeEnd_6g3ol_45", xi = "_scrollerFadeStart_6g3ol_46", Ei = "_scrollerFadeBoth_6g3ol_47", Ci = "_scrollRow_6g3ol_98", Li = "_indicator_6g3ol_105", $i = "_indicatorScroll_6g3ol_117", Mi = "_tab_6g3ol_133", Bi = "_tabScroll_6g3ol_153", ji = "_tabSm_6g3ol_158", Ri = "_tabMd_6g3ol_168", M = {
  track: gi,
  trackWash: bi,
  trackPanel: yi,
  trackSm: vi,
  trackMd: wi,
  trackScroll: ki,
  scroller: Ni,
  scrollerFadeEnd: Si,
  scrollerFadeStart: xi,
  scrollerFadeBoth: Ei,
  scrollRow: Ci,
  indicator: Li,
  indicatorScroll: $i,
  tab: Mi,
  tabScroll: Bi,
  tabSm: ji,
  tabMd: Ri
};
function sa({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  layout: r = "equal",
  surface: i = "wash",
  panelIdPrefix: a,
  "aria-label": l,
  className: c
}) {
  const d = E(null), m = E(null), h = E(null), _ = E([]), [f, u] = B({ left: 0, width: 0 }), [p, y] = B({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((w) => w.id === t)
  ), k = Math.max(e.length, 1), v = r === "scroll";
  le(() => {
    if (!v) return;
    function w() {
      const I = _.current[g];
      I && u({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function C() {
      const I = m.current;
      if (!I) return;
      const L = I.scrollWidth - I.clientWidth;
      y({
        start: I.scrollLeft > 1,
        end: L - I.scrollLeft > 1
      });
    }
    w(), C();
    const R = h.current, O = m.current;
    if (!R || !O || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      w(), C();
    });
    return z.observe(R), z.observe(O), O.addEventListener("scroll", C, { passive: !0 }), () => {
      z.disconnect(), O.removeEventListener("scroll", C);
    };
  }, [v, e, g, o]), j(() => {
    const w = d.current, C = _.current[g];
    !w || !C || w.contains(document.activeElement) && (C.focus(), v && C.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [v, g]);
  function b(w) {
    const C = e[w];
    C && n(C.id);
  }
  function x(w) {
    if (e.length !== 0) {
      if (w.key === "ArrowRight" || w.key === "ArrowDown") {
        w.preventDefault(), b((g + 1) % e.length);
        return;
      }
      if (w.key === "ArrowLeft" || w.key === "ArrowUp") {
        w.preventDefault(), b((g - 1 + e.length) % e.length);
        return;
      }
      if (w.key === "Home") {
        w.preventDefault(), b(0);
        return;
      }
      w.key === "End" && (w.preventDefault(), b(e.length - 1));
    }
  }
  const W = [
    M.track,
    i === "panel" ? M.trackPanel : M.trackWash,
    v ? M.trackScroll : o === "sm" ? M.trackSm : M.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", Y = e.map((w, C) => {
    const R = w.id === t, O = F ? `${a}-${w.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          _.current[C] = z;
        },
        type: "button",
        role: F ? "tab" : "radio",
        id: O ? `${O}-tab` : void 0,
        "data-selected": R ? "true" : void 0,
        "aria-selected": F ? R : void 0,
        "aria-checked": F ? void 0 : R,
        "aria-controls": O,
        tabIndex: R ? 0 : -1,
        className: [
          M.tab,
          o === "sm" ? M.tabSm : M.tabMd,
          v && M.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(w.id),
        children: w.label
      },
      w.id
    );
  });
  return /* @__PURE__ */ s(
    "div",
    {
      ref: d,
      className: W,
      role: F ? "tablist" : "radiogroup",
      "aria-label": l,
      onKeyDown: x,
      style: { "--segment-count": k },
      children: v ? /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: [
            M.scroller,
            p.start && p.end && M.scrollerFadeBoth,
            p.start && !p.end && M.scrollerFadeStart,
            !p.start && p.end && M.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ N("div", { ref: h, className: M.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [M.indicator, M.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${f.left}px)`,
                  width: f.width
                },
                "aria-hidden": !0
              }
            ),
            Y
          ] })
        }
      ) : /* @__PURE__ */ N(ae, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: M.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Y
      ] })
    }
  );
}
const ia = Ke.shake;
export {
  Vi as AmountInput,
  bn as ArmadaLogo,
  We as BOTTOM_SHEET_EXIT_MS,
  Qi as BottomSheet,
  Wt as Button,
  Jn as ClearButton,
  Ki as FlowFooter,
  rs as FlowModalOverlay,
  Yi as FlowShell,
  ve as IconButton,
  To as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Qe as MOBILE_LAYOUT_QUERY,
  zr as ModalShell,
  Ur as ModalStepSwitch,
  Pi as NumericKeypad,
  ta as RollingBalanceValue,
  Pe as SIDE_PANEL_EXIT_MS,
  sa as SegmentedControl,
  Gi as SidePanel,
  Ye as Spinner,
  fr as Steps,
  Ji as Surface,
  ra as Tag,
  Ai as Text,
  Oi as TextArea,
  qi as TextField,
  na as ThemeToggle,
  oa as TokenBadge,
  Hi as Tooltip,
  Ro as applyKeypadBackspace,
  jo as applyKeypadDecimal,
  Bo as applyKeypadDigit,
  Wi as applyKeypadKey,
  Cs as bottomSheetExitMs,
  Mo as formatAmountInputDisplay,
  Io as hasActiveAmount,
  ia as incompleteCtaShakeClass,
  Ui as modalActionRowEnter,
  Zi as modalStepBodyEnter,
  Xi as registerNestedDialog,
  ea as rollSettleMs,
  $o as sanitizeAmountEdit,
  J as sanitizeAmountInput,
  gs as sidePanelExitMs,
  qo as useAmountEntryMode,
  Ce as useBodyScrollLock,
  Le as useEscapeKey,
  $e as useFocusTrap,
  Ho as useMobileLayout,
  Me as useNestedDialogCount,
  zi as useNudgeShake,
  Be as useRestoreFocus
};
