import { jsx as r, jsxs as w, Fragment as ae } from "react/jsx-runtime";
import * as L from "react";
import { useMemo as Qe, forwardRef as ce, useId as U, useSyncExternalStore as xe, useRef as E, useState as M, useEffect as T, isValidElement as Je, cloneElement as et, useCallback as pe, useLayoutEffect as le, createElement as re, Fragment as tt } from "react";
import { useFloating as nt, autoUpdate as ot, offset as rt, flip as st, shift as at } from "@floating-ui/react";
import { createPortal as Se } from "react-dom";
const lt = "_shake_1hdv3_2", Pe = {
  shake: lt
}, ct = "_spinner_1ijdj_3", it = "_ring_1ijdj_10", dt = "_md_1ijdj_14", ut = "_sm_1ijdj_24", _t = "_lavender_1ijdj_34", ft = "_current_1ijdj_38", mt = "_tick_1ijdj_42", ht = "_tickSweep_1ijdj_1", Y = {
  spinner: ct,
  ring: it,
  md: dt,
  sm: ut,
  lavender: _t,
  current: ft,
  tick: mt,
  tickSweep: ht,
  static: "_static_1ijdj_92"
}, pt = { sm: 12, md: 24 };
function Oe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = pt[e], s = Qe(() => Array.from({ length: o }, (l, c) => c), [o]), a = [Y.spinner, Y[e], Y[t], n === "static" ? Y.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: a,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: Y.ring, children: s.map((l) => /* @__PURE__ */ r("span", { className: Y.tick, style: { "--i": l } }, l)) })
    }
  );
}
const bt = "_btn_1gxj9_4", vt = "_sm_1gxj9_28", gt = "_md_1gxj9_35", yt = "_lg_1gxj9_42", wt = "_leading_1gxj9_49", kt = "_trailing_1gxj9_52", xt = "_icon_1gxj9_56", St = "_primary_1gxj9_80", Et = "_hero_1gxj9_85", Nt = "_secondary_1gxj9_95", Ct = "_panel_1gxj9_100", Lt = "_ghost_1gxj9_105", $t = "_loading_1gxj9_110", jt = "_notReady_1gxj9_115", Mt = "_disabled_1gxj9_120", D = {
  btn: bt,
  sm: vt,
  md: gt,
  lg: yt,
  leading: wt,
  trailing: kt,
  icon: xt,
  primary: St,
  hero: Et,
  secondary: Nt,
  panel: Ct,
  ghost: Lt,
  loading: $t,
  notReady: jt,
  disabled: Mt
};
function Bt({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: a,
  loading: l = !1,
  disabled: c = !1,
  notReady: i = !1,
  onNotReadyClick: d,
  href: _,
  target: b,
  rel: u,
  onClick: v,
  type: f = "button",
  className: g
}) {
  const y = a != null || l, m = i && !c, x = [
    D.btn,
    D[e],
    D[t],
    n === "panel" && D.panel,
    s != null && D.leading,
    y && D.trailing,
    l && D.loading,
    c && D.disabled,
    m && !l && D.notReady,
    g ?? ""
  ].filter(Boolean).join(" "), h = (j) => {
    if (l || c) {
      j.preventDefault();
      return;
    }
    if (i) {
      j.preventDefault(), d?.();
      return;
    }
    v?.();
  }, k = /* @__PURE__ */ w(ae, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    y ? /* @__PURE__ */ r("span", { className: D.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ r(Oe, { size: "sm", tone: "current" }) : a }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: c ? void 0 : _,
      target: b,
      rel: u,
      "aria-disabled": c || m ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      tabIndex: c ? -1 : void 0,
      onClick: h,
      children: k
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: f,
      className: x,
      disabled: c,
      "aria-disabled": m ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      onClick: h,
      children: k
    }
  );
}
const It = "_button_2bqdl_4", Rt = "_circle_2bqdl_22", Ft = "_sm_2bqdl_36", Tt = "_md_2bqdl_52", Ht = "_lg_2bqdl_57", At = "_icon_2bqdl_62", Dt = "_label_2bqdl_87", qt = "_primary_2bqdl_91", Wt = "_hero_2bqdl_96", Pt = "_secondary_2bqdl_106", Ot = "_panel_2bqdl_111", zt = "_ghost_2bqdl_116", Vt = "_loading_2bqdl_121", Ut = "_notReady_2bqdl_126", Zt = "_disabled_2bqdl_131", W = {
  button: It,
  circle: Rt,
  sm: Ft,
  md: Tt,
  lg: Ht,
  icon: At,
  label: Dt,
  primary: qt,
  hero: Wt,
  secondary: Pt,
  panel: Ot,
  ghost: zt,
  loading: Vt,
  notReady: Ut,
  disabled: Zt
}, ve = ce(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: a,
  "aria-label": l,
  loading: c = !1,
  disabled: i = !1,
  notReady: d = !1,
  onNotReadyClick: _,
  onClick: b,
  type: u = "button",
  className: v
}, f) {
  const g = d && !i, y = [
    W.button,
    W[t],
    W[n],
    o === "panel" && W.panel,
    c && W.loading,
    i && W.disabled,
    g && !c && W.notReady,
    v ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "button",
    {
      ref: f,
      type: u,
      className: y,
      onClick: (x) => {
        if (c || i) {
          x.preventDefault();
          return;
        }
        if (d) {
          x.preventDefault(), _?.();
          return;
        }
        b?.();
      },
      disabled: i,
      "aria-label": l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: W.circle, children: /* @__PURE__ */ r("span", { className: W.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ r(Oe, { size: "sm", tone: "current" }) : s }) }),
        a !== void 0 ? /* @__PURE__ */ r("span", { className: `${W.label} armada-text-ui-label-md`, children: a }) : null
      ]
    }
  );
});
function Xt(e) {
  return `armada-text-${e}`;
}
const Kt = "_root_14vmn_3", Yt = "_primary_14vmn_7", Gt = "_secondary_14vmn_11", Qt = "_muted_14vmn_15", Ie = {
  root: Kt,
  primary: Yt,
  secondary: Gt,
  muted: Qt
};
function ca({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const a = [Xt(e), Ie.root, Ie[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: a, ...s });
}
const Jt = "_gem_11k5t_3", en = "_deep_11k5t_10", tn = "_current_11k5t_17", nn = "_auto_11k5t_24", on = "_wordmark_11k5t_31", Re = {
  gem: Jt,
  deep: en,
  current: tn,
  auto: nn,
  wordmark: on
}, rn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], sn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function an({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const a = `${U().replace(/:/g, "")}-sunrise`, l = `url(#${a})`, c = [Re[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ w(
    "svg",
    {
      className: c,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        rn.map((d) => /* @__PURE__ */ r("path", { d, fill: l }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: sn, className: Re.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ w("linearGradient", { id: a, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ze = "(hover: hover) and (pointer: fine)";
function ln(e) {
  const t = window.matchMedia(ze);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function cn() {
  return window.matchMedia(ze).matches;
}
function dn() {
  return !0;
}
function un() {
  return xe(ln, cn, dn);
}
const _n = "_wrapper_g3fmr_4", fn = "_tooltip_g3fmr_10", mn = "_enter_g3fmr_30", hn = "_centered_g3fmr_47", pn = "_centeredText_g3fmr_58", bn = "_rich_g3fmr_69", vn = "_title_g3fmr_77", gn = "_description_g3fmr_85", yn = "_bulletList_g3fmr_94", wn = "_bulletItem_g3fmr_103", kn = "_bulletDot_g3fmr_109", xn = "_bulletText_g3fmr_118", Sn = "_action_g3fmr_126", En = "_actionText_g3fmr_142", Nn = "_tail_g3fmr_154", R = {
  wrapper: _n,
  tooltip: fn,
  enter: mn,
  centered: hn,
  centeredText: pn,
  rich: bn,
  title: vn,
  description: gn,
  bulletList: yn,
  bulletItem: wn,
  bulletDot: kn,
  bulletText: xn,
  action: Sn,
  actionText: En,
  tail: Nn
}, ye = 8;
function ia(e) {
  const t = U(), n = E(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, a = e.open !== void 0, l = un(), [c, i] = M(!1), d = a ? !!e.open : c, _ = () => i(!0), b = () => i(!1), { refs: u, floatingStyles: v, isPositioned: f, placement: g } = nt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [rt(ye), st({ padding: ye }), at({ padding: ye })],
    whileElementsMounted: ot
  });
  T(() => {
    if (a || l || !d) return;
    function h(k) {
      const j = n.current;
      j && (k.target instanceof Node && j.contains(k.target) || i(!1));
    }
    return document.addEventListener("pointerdown", h), () => document.removeEventListener("pointerdown", h);
  }, [a, l, d]);
  const [y, m = "center"] = g.split("-"), x = (h) => {
    h.key === "Escape" && (i(!1), n.current?.focus());
  };
  return /* @__PURE__ */ w(
    "div",
    {
      className: R.wrapper,
      onMouseEnter: !a && l ? _ : void 0,
      onMouseLeave: !a && l ? b : void 0,
      onClick: !a && !l ? () => i((h) => !h) : void 0,
      onFocus: !a && l && !o ? _ : void 0,
      onBlur: !a && l && !o ? b : void 0,
      onFocusCapture: !a && l && o ? _ : void 0,
      onBlurCapture: !a && l && o ? b : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (h) => {
        n.current = h;
        const k = h?.querySelector("[data-tooltip-anchor]");
        u.setReference(k ?? h);
      },
      children: [
        Cn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ w(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...v, visibility: f ? "visible" : "hidden" },
            className: [
              R.tooltip,
              R.tail,
              f && R.enter,
              e.variant === "centered" && R.centered,
              e.variant === "rich" && R.rich,
              e.variant === "action" && R.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": y,
            "data-align": m,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: R.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: R.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ w(ae, { children: [
                /* @__PURE__ */ r("p", { className: R.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: R.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: R.bulletList, children: e.bullets.map((h, k) => /* @__PURE__ */ w("li", { className: R.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: R.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: R.bulletText, children: h })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Cn(e, t) {
  if (!Je(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return et(n, { "aria-describedby": o || void 0 });
}
function Ln({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ L.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ L.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ L.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const $n = /* @__PURE__ */ L.forwardRef(Ln);
function jn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ L.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ L.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ L.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Mn = /* @__PURE__ */ L.forwardRef(jn);
function Bn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ L.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ L.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ L.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const In = /* @__PURE__ */ L.forwardRef(Bn);
function Rn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ L.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ L.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ L.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const Fn = /* @__PURE__ */ L.forwardRef(Rn);
function Tn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ L.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ L.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ L.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ge = /* @__PURE__ */ L.forwardRef(Tn), Hn = "_clear_1qww1_3", An = "_hidden_1qww1_22", Dn = "_wash_1qww1_28", qn = "_panel_1qww1_33", Wn = "_icon_1qww1_48", ee = {
  clear: Hn,
  hidden: An,
  wash: Dn,
  panel: qn,
  icon: Wn
};
function Pn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: a,
  className: l,
  disabled: c,
  ...i
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...i,
      type: "button",
      className: [
        ee.clear,
        e === "panel" ? ee.panel : ee.wash,
        n ? ee.hidden : "",
        l
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || c,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), a?.(d);
      },
      children: /* @__PURE__ */ r(ge, { className: ee.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const On = "_field_x0w5g_3", zn = "_input_x0w5g_28", Vn = "_slot_x0w5g_35", Un = "_label_x0w5g_36", Zn = "_labelled_x0w5g_42", Xn = "_sizeMd_x0w5g_46", Kn = "_sizeLg_x0w5g_51", Yn = "_insetEnd_x0w5g_58", Gn = "_surfaceWash_x0w5g_70", Qn = "_surfacePanel_x0w5g_74", Jn = "_inputUi_x0w5g_115", eo = "_inputMono_x0w5g_122", to = "_control_x0w5g_162", no = "_floating_x0w5g_183", F = {
  field: On,
  input: zn,
  slot: Vn,
  label: Un,
  labelled: Zn,
  sizeMd: Xn,
  sizeLg: Kn,
  insetEnd: Yn,
  surfaceWash: Gn,
  surfacePanel: Qn,
  inputUi: Jn,
  inputMono: eo,
  control: to,
  floating: no
}, oo = {
  wash: F.surfaceWash,
  panel: F.surfacePanel
}, da = ce(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: a,
  clearable: l = !1,
  clearAriaLabel: c = "Clear",
  onClear: i,
  className: d,
  id: _,
  type: b = "text",
  value: u,
  defaultValue: v,
  label: f,
  onInput: g,
  disabled: y,
  "aria-label": m,
  ...x
}, h) {
  const k = U(), j = _ ?? (f ? k : void 0), X = String(u ?? "").length > 0, [A, K] = M(
    () => String(v ?? "").length > 0
  ), p = u !== void 0 ? X : A, N = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: h,
      id: j,
      type: b,
      value: u,
      defaultValue: v,
      disabled: y,
      "aria-label": f ? void 0 : m,
      onInput: (B) => {
        u === void 0 && K(B.currentTarget.value.length > 0), g?.(B);
      },
      className: [F.input, o === "mono" ? F.inputMono : F.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ w(
    "span",
    {
      className: [
        F.field,
        t === "lg" ? F.sizeLg : F.sizeMd,
        oo[n],
        f ? F.labelled : "",
        f && p ? F.floating : "",
        l && !y || a ? F.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: F.slot, "aria-hidden": !0, children: s }) : null,
        f ? /* @__PURE__ */ w("span", { className: F.control, children: [
          N,
          /* @__PURE__ */ r("label", { className: F.label, htmlFor: j, children: f })
        ] }) : N,
        l && !y ? /* @__PURE__ */ r(Pn, { surface: n, label: c, hidden: !X, onClear: i }) : null,
        a ? /* @__PURE__ */ r("span", { className: F.slot, "aria-hidden": !0, children: a }) : null
      ]
    }
  );
}), ro = "_root_k3c5z_3", so = "_input_k3c5z_10", ao = "_surfaceWash_k3c5z_27", lo = "_surfacePanel_k3c5z_31", co = "_count_k3c5z_71", te = {
  root: ro,
  input: so,
  surfaceWash: ao,
  surfacePanel: lo,
  count: co
};
function ua({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: a,
  "aria-describedby": l,
  ...c
}) {
  const i = U(), d = o ?? i, _ = U(), b = String(a ?? "").length, u = t && s != null, v = [l, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ w("div", { className: [te.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...c,
        id: d,
        value: a,
        maxLength: s,
        "aria-describedby": v,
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
const io = "_root_dxxim_3", uo = "_rootFullWidth_dxxim_13", _o = "_key_dxxim_17", fo = "_keyBackspace_dxxim_54", mo = "_backspaceIcon_dxxim_58", ne = {
  root: io,
  rootFullWidth: uo,
  key: _o,
  keyBackspace: fo,
  backspaceIcon: mo
}, ho = [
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
function _a({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ne.root, n && ne.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: ho.map((s) => {
    const a = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [ne.key, a && ne.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": a ? "Delete" : s === "." ? "Decimal point" : s,
        children: a ? /* @__PURE__ */ r(Mn, { className: ne.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function Q(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const a of t) {
    if (a >= "0" && a <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += a;
      continue;
    }
    a === "." && !o && (o = !0, n += a);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function po(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function bo(e, t) {
  const n = po(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const a = e.split(",").length - 1, l = e.slice(o + 1).replace(/\D/g, "").length;
  return a === 1 && l !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function vo(e, t) {
  return Q(bo(e, t));
}
function go(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function yo(e, t) {
  return /^\d$/.test(t) ? Q(`${e}${t}`) : Q(e);
}
function wo(e) {
  return e ? e.includes(".") ? Q(e) : Q(`${e}.`) : "0.";
}
function ko(e) {
  return e ? Q(e.slice(0, -1)) : "";
}
function fa(e, t) {
  return t === "backspace" ? ko(e) : t === "." ? wo(e) : yo(e, t);
}
function xo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const So = 479, Ve = `(max-width: ${So}px)`;
function Eo(e) {
  const t = window.matchMedia(Ve);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function No() {
  return window.matchMedia(Ve).matches;
}
function Co() {
  return !1;
}
function Lo() {
  return xe(Eo, No, Co);
}
function $o(e = typeof window > "u" ? "" : window.location.search) {
  const t = Lo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function jo() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ma() {
  const [e, t] = M(!1), n = pe(() => {
    jo() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = pe((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Mo = "_root_4e6qr_3", Bo = "_keypad_4e6qr_10", Io = "_field_4e6qr_16", Ro = "_measure_4e6qr_31", Fo = "_display_4e6qr_44", To = "_input_4e6qr_45", Ho = "_fieldHasValue_4e6qr_70", Ao = "_displayActive_4e6qr_74", Do = "_displayError_4e6qr_79", qo = "_inputInert_4e6qr_100", Wo = "_caret_4e6qr_104", Po = "_caretError_4e6qr_123", Oo = "_describedBy_4e6qr_144", H = {
  root: Mo,
  keypad: Bo,
  field: Io,
  measure: Ro,
  display: Fo,
  input: To,
  fieldHasValue: Ho,
  displayActive: Ao,
  displayError: Do,
  inputInert: qo,
  caret: Wo,
  caretError: Po,
  describedBy: Oo
};
function zo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Fe = 2, Vo = 2;
function Uo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), a = Number.isFinite(s) ? s * 0.05 : 0, c = document.createElement("canvas").getContext("2d");
  if (!c) return n ? 0 : -4;
  c.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const i = -a;
  if (!n) {
    const b = e.value.slice(t) || "0", u = c.measureText(b);
    return i - u.actualBoundingBoxLeft - Fe - Vo;
  }
  const d = c.measureText(n);
  return i + d.actualBoundingBoxRight + Fe;
}
function Te(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const ha = ce(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: a = "auto",
  focusOnOpen: l = !0,
  inputRef: c,
  shaking: i = !1,
  onShakeAnimationEnd: d,
  className: _
}, b) {
  const u = $o(), f = (a === "auto" ? u : a) === "keypad", g = U(), y = E(null), m = E(null), x = E(null), [h, k] = M(!1), [j, X] = M(0), [A, K] = M(null), p = go(t), N = xo(t), B = !!s, q = pe(
    (C) => {
      y.current = C, Te(b, C), Te(c, C);
    },
    [b, c]
  ), P = E(!1);
  T(() => {
    if (P.current) return;
    if (!l || f) {
      P.current = !0;
      return;
    }
    const C = window.setTimeout(() => {
      P.current = !0;
      const O = y.current;
      O?.focus({ preventScroll: !0 }), O && document.activeElement === O && k(!0);
    }, 0);
    return () => window.clearTimeout(C);
  }, [l, f]);
  const I = pe(() => {
    const C = y.current;
    if (!C) return;
    const O = Uo(C);
    X((J) => Math.abs(J - O) < 0.5 ? J : O);
  }, []);
  return T(() => {
    if (!h) return;
    const C = () => {
      document.activeElement === y.current && I();
    };
    return document.addEventListener("selectionchange", C), () => document.removeEventListener("selectionchange", C);
  }, [h, I]), le(() => {
    h && I();
  }, [h, p, A, I]), le(() => {
    const C = m.current, O = x.current;
    if (!C || !O) return;
    const J = () => {
      const ie = getComputedStyle(C), Ke = (parseFloat(ie.paddingLeft) || 0) + (parseFloat(ie.paddingRight) || 0), Ye = C.clientWidth - Ke, Ge = Number(ie.getPropertyValue("--semantic-component-amount-font-size")) || Number(ie.getPropertyValue("--primitives-fontSize-4xl")), Me = zo(O.scrollWidth, Ye, Ge);
      K((Be) => Be === Me ? Be : Me);
    };
    J();
    const je = new ResizeObserver(J);
    return je.observe(C), () => je.disconnect();
  }, [p]), /* @__PURE__ */ w(
    "div",
    {
      ref: m,
      className: [H.root, f ? H.keypad : "", i ? Pe.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ w(
          "span",
          {
            className: [H.field, N ? H.fieldHasValue : ""].filter(Boolean).join(" "),
            style: A === null ? void 0 : { "--amount-font-size": String(A) },
            children: [
              /* @__PURE__ */ r("span", { ref: x, className: H.measure, "aria-hidden": !0, children: p || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [H.display, N ? H.displayActive : "", B ? H.displayError : ""].filter(Boolean).join(" "),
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
                  className: [H.input, f ? H.inputInert : ""].filter(Boolean).join(" "),
                  value: p,
                  onChange: (C) => n(vo(C.target.value, p)),
                  "aria-label": o,
                  "aria-invalid": B || void 0,
                  "aria-describedby": B ? g : void 0,
                  readOnly: f,
                  tabIndex: f ? -1 : void 0,
                  onFocus: () => {
                    k(!0), I();
                  },
                  onBlur: () => k(!1)
                }
              ),
              h && !f ? /* @__PURE__ */ r(
                "span",
                {
                  className: [H.caret, B ? H.caretError : ""].filter(Boolean).join(" "),
                  style: { left: j },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        B ? /* @__PURE__ */ r("span", { id: g, className: H.describedBy, children: s }) : null
      ]
    }
  );
}), Zo = "_container_1w8ub_3", Xo = "_headerRow_1w8ub_10", Ko = "_stepName_1w8ub_16", Yo = "_stepCount_1w8ub_25", Go = "_progressBar_1w8ub_34", Qo = "_segment_1w8ub_40", Jo = "_active_1w8ub_47", er = "_error_1w8ub_51", tr = "_confirmed_1w8ub_55", z = {
  container: Zo,
  headerRow: Xo,
  stepName: Ko,
  stepCount: Yo,
  progressBar: Go,
  segment: Qo,
  active: Jo,
  error: er,
  confirmed: tr
};
function nr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const a = o ?? e[t - 1] ?? "", l = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ w("div", { className: z.container, children: [
    /* @__PURE__ */ w("div", { className: z.headerRow, children: [
      /* @__PURE__ */ r("span", { className: z.stepName, children: a }),
      s ? null : /* @__PURE__ */ r("span", { className: z.stepCount, children: l })
    ] }),
    /* @__PURE__ */ r("div", { className: z.progressBar, children: e.map((c, i) => {
      const d = i < t, _ = [
        z.segment,
        n === "confirmed" && z.confirmed,
        n === "error" && d && z.error,
        n === "default" && d && z.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: _ }, i);
    }) })
  ] });
}
const or = "_srOnly_1kuax_3", rr = {
  srOnly: or
}, sr = 220, ar = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, lr = "_shell_1blb6_3", cr = "_shellSimple_1blb6_20", ir = "_shellImmersive_1blb6_29", dr = "_headerImmersive_1blb6_34", ur = "_headerSideSlot_1blb6_42", _r = "_back_1blb6_43", fr = "_headerCenter_1blb6_44", mr = "_close_1blb6_48", hr = "_contentImmersive_1blb6_54", pr = "_contentExit_1blb6_60", br = "_stepBodyEnter_1blb6_67", vr = "_actionRowEnter_1blb6_68", gr = "_headerExit_1blb6_74", yr = "_header_1blb6_34", wr = "_headerSimple_1blb6_116", kr = "_headerTitle_1blb6_138", xr = "_backIcon_1blb6_186", Sr = "_headerNoSteps_1blb6_232", Er = "_logoSlot_1blb6_236", Nr = "_logo_1blb6_236", Cr = "_stepsWrap_1blb6_247", Lr = "_content_1blb6_54", $r = "_contentSimple_1blb6_263", jr = "_stepShell_1blb6_282", Mr = "_stepShellFollowup_1blb6_290", Br = "_stepShellExit_1blb6_294", S = {
  shell: lr,
  shellSimple: cr,
  shellImmersive: ir,
  headerImmersive: dr,
  headerSideSlot: ur,
  back: _r,
  headerCenter: fr,
  close: mr,
  contentImmersive: hr,
  contentExit: pr,
  stepBodyEnter: br,
  actionRowEnter: vr,
  headerExit: gr,
  header: yr,
  headerSimple: wr,
  headerTitle: kr,
  backIcon: xr,
  headerNoSteps: Sr,
  logoSlot: Er,
  logo: Nr,
  stepsWrap: Cr,
  content: Lr,
  contentSimple: $r,
  stepShell: jr,
  stepShellFollowup: Mr,
  stepShellExit: Br
}, pa = S.actionRowEnter, ba = S.stepBodyEnter;
function Ir({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: a = !1,
  chrome: l = "default",
  surface: c = "default",
  headerCenter: i,
  onBack: d,
  exiting: _ = !1,
  onClose: b,
  closeButtonRef: u,
  children: v
}) {
  const f = E(null), g = u ?? f, y = l === "simple", m = c === "immersive", x = [
    S.header,
    (a || y) && S.headerNoSteps,
    y && S.headerSimple,
    m && S.headerImmersive,
    _ && S.headerExit
  ].filter(Boolean).join(" "), h = [
    S.shell,
    y && S.shellSimple,
    m && S.shellImmersive
  ].filter(Boolean).join(" "), k = [
    S.content,
    y && S.contentSimple,
    m && S.contentImmersive,
    _ && S.contentExit
  ].filter(Boolean).join(" "), j = /* @__PURE__ */ r(
    ve,
    {
      ref: g,
      variant: m ? "secondary" : "ghost",
      size: "sm",
      className: m ? S.close : void 0,
      icon: /* @__PURE__ */ r(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: b
    }
  );
  return /* @__PURE__ */ w("div", { className: h, style: _ ? ar : void 0, children: [
    /* @__PURE__ */ r("header", { className: x, children: y ? /* @__PURE__ */ w(ae, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r($n, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      i ? /* @__PURE__ */ r("div", { className: S.headerCenter, children: i }) : /* @__PURE__ */ r("h1", { className: m ? rr.srOnly : S.headerTitle, children: o }),
      j
    ] }) : /* @__PURE__ */ w(ae, { children: [
      /* @__PURE__ */ r("div", { className: S.logoSlot, children: /* @__PURE__ */ r(an, { variant: "mark", tone: "auto", className: S.logo }) }),
      a ? null : /* @__PURE__ */ r("div", { className: S.stepsWrap, children: /* @__PURE__ */ r(
        nr,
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
    /* @__PURE__ */ r("div", { className: k, children: v })
  ] });
}
function Rr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Fr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = E(t);
  o.current = t;
  const s = E(e), a = E(e), l = E("idle"), c = E(null), [i, d] = M(e), [_, b] = M(t), [u, v] = M("idle"), [f, g] = M(!1);
  function y(x) {
    s.current = x, a.current = x, l.current = "idle", d(x), b(o.current), v("idle");
  }
  le(() => {
    if (n || Rr()) {
      c.current != null && (window.clearTimeout(c.current), c.current = null), e !== s.current && g(!0), y(e);
      return;
    }
    e !== s.current && (a.current = e, l.current !== "exit" && (l.current = "exit", v("exit"), c.current = window.setTimeout(() => {
      c.current = null, g(!0), y(a.current);
    }, sr)));
  }, [e, n]), le(() => {
    u === "idle" && e === i && b(t);
  }, [t, u, e, i]), T(
    () => () => {
      c.current != null && window.clearTimeout(c.current);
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
let se = 0, me = null;
function Tr() {
  if (se += 1, se > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  me = {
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
function Hr() {
  if (se = Math.max(0, se - 1), se > 0 || me === null) return;
  const { body: e, documentElement: t } = document, n = me;
  me = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Ee(e) {
  T(() => {
    if (e)
      return Tr(), Hr;
  }, [e]);
}
const G = [];
let be = !1;
function Ue(e) {
  if (e.key !== "Escape") return;
  const t = G[G.length - 1];
  t && (e.preventDefault(), t());
}
function Ar() {
  be || (be = !0, document.addEventListener("keydown", Ue));
}
function Dr() {
  G.length === 0 && be && (document.removeEventListener("keydown", Ue), be = !1);
}
function Ne(e, t = !0) {
  const n = E(e);
  n.current = e, T(() => {
    if (!t) return;
    const o = () => n.current();
    return G.push(o), Ar(), () => {
      const s = G.indexOf(o);
      s >= 0 && G.splice(s, 1), Dr();
    };
  }, [t]);
}
const qr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Wr(e) {
  return Array.from(e.querySelectorAll(qr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Ce(e, t = !0) {
  T(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const a = Wr(e.current);
      if (a.length === 0) {
        s.preventDefault();
        return;
      }
      const l = a[0], c = a[a.length - 1], i = document.activeElement, d = i === e.current;
      if (s.shiftKey) {
        (d || i === l || !e.current.contains(i)) && (s.preventDefault(), c?.focus());
        return;
      }
      (d || i === c) && (s.preventDefault(), l?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let he = 0;
const ke = /* @__PURE__ */ new Set();
function Pr(e) {
  return ke.add(e), () => ke.delete(e);
}
function He() {
  return he;
}
function Ae() {
  ke.forEach((e) => e());
}
function va() {
  return he += 1, Ae(), () => {
    he = Math.max(0, he - 1), Ae();
  };
}
function Le() {
  return xe(Pr, He, He);
}
function $e(e) {
  const t = E(null);
  T(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Or = "_overlay_1mqtf_3", zr = "_overlaySkipEnter_1mqtf_25", Vr = "_overlayExiting_1mqtf_30", Ur = "_dialog_1mqtf_43", de = {
  overlay: Or,
  overlaySkipEnter: zr,
  overlayExiting: Vr,
  dialog: Ur
};
function Zr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: a
}) {
  const l = E(null), c = Le(), i = c === 0;
  Ee(!0), $e(!0), Ne(n, !t), Ce(l, i && !t), T(() => {
    if (t || !i) return;
    (o?.current ?? l.current)?.focus({ preventScroll: !0 });
  }, [t, i, o]);
  const d = [
    de.overlay,
    s && de.overlaySkipEnter,
    t && de.overlayExiting
  ].filter(Boolean).join(" ");
  return Se(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: l,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": c > 0 ? !0 : void 0,
        className: de.dialog,
        tabIndex: -1,
        children: a
      }
    ) }),
    document.body
  );
}
const Xr = "_root_r2z1w_4", Kr = "_slot_r2z1w_11", Yr = "_rootStack_r2z1w_18", ue = {
  root: Xr,
  slot: Kr,
  rootStack: Yr
};
function _e({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    Bt,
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
function ga({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ue.root, o === "stack" && ue.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ w("footer", { className: s, children: [
    /* @__PURE__ */ r(_e, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(_e, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ w("footer", { className: s, children: [
    t ? /* @__PURE__ */ r("div", { className: ue.slot, children: /* @__PURE__ */ r(_e, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ r("div", { className: ue.slot, children: /* @__PURE__ */ r(_e, { action: e, fallback: "primary" }) })
  ] });
}
const Gr = "_stepColumn_1wf9x_4", Qr = "_stepColumnFill_1wf9x_13", De = {
  stepColumn: Gr,
  stepColumnFill: Qr
};
function ya({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: s,
  status: a = "default",
  hideSteps: l = !1,
  exiting: c = !1,
  stepKey: i,
  chrome: d = "default",
  headerCenter: _,
  onBack: b,
  fill: u = !1,
  children: v
}) {
  if (!e && !c) return null;
  const f = [De.stepColumn, u && De.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(Zr, { label: n, exiting: c, onClose: t, children: /* @__PURE__ */ r(
    Ir,
    {
      title: n,
      steps: o,
      currentStep: s,
      status: a,
      hideSteps: l,
      exiting: c,
      chrome: d,
      headerCenter: _,
      onBack: b,
      onClose: t,
      children: i !== void 0 ? /* @__PURE__ */ r(Fr, { stepKey: i, skipExit: c, children: /* @__PURE__ */ r("div", { className: f, children: v }) }) : /* @__PURE__ */ r("div", { className: f, children: v })
    }
  ) });
}
const Jr = "_scrim_wkdda_3", es = "_scrimExit_wkdda_13", ts = "_panel_wkdda_17", ns = "_panelExit_wkdda_40", os = "_header_wkdda_44", rs = "_title_wkdda_56", ss = "_body_wkdda_70", Z = {
  scrim: Jr,
  scrimExit: es,
  panel: ts,
  panelExit: ns,
  header: os,
  title: rs,
  body: ss
}, qe = 240;
function as() {
  return typeof window > "u" ? qe : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : qe;
}
function wa({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: s,
  headerClassName: a,
  bodyClassName: l,
  children: c
}) {
  const i = U(), d = E(null), [_, b] = M(e), [u, v] = M(!1), f = Le(), g = f === 0;
  if (Ee(e || u), $e(_), Ne(t, _ && !u), Ce(d, _ && g), T(() => {
    if (e) {
      b(!0), v(!1);
      return;
    }
    if (!_) return;
    const m = as();
    if (m === 0) {
      b(!1), v(!1);
      return;
    }
    v(!0);
    const x = window.setTimeout(() => {
      b(!1), v(!1);
    }, m);
    return () => window.clearTimeout(x);
  }, [e, _]), T(() => {
    !_ || u || !e || !g || d.current?.focus({ preventScroll: !0 });
  }, [_, u, e, g]), !_) return null;
  const y = [Z.panel, s, u && Z.panelExit].filter(Boolean).join(" ");
  return Se(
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
            "aria-labelledby": n ? i : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": f > 0 ? !0 : void 0,
            className: y,
            tabIndex: -1,
            ref: d,
            onClick: (m) => m.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ w("div", { className: [Z.header, a].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: i, className: Z.title, children: n }),
                /* @__PURE__ */ r(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [Z.body, l].filter(Boolean).join(" "), children: c })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const ls = "_scrim_8iwa4_3", cs = "_scrimExit_8iwa4_17", is = "_sheet_8iwa4_21", ds = "_sheetExit_8iwa4_41", us = "_handleRow_8iwa4_45", _s = "_handle_8iwa4_45", fs = "_header_8iwa4_59", ms = "_title_8iwa4_69", hs = "_body_8iwa4_83", V = {
  scrim: ls,
  scrimExit: cs,
  sheet: is,
  sheetExit: ds,
  handleRow: us,
  handle: _s,
  header: fs,
  title: ms,
  body: hs
}, We = 320;
function ps() {
  return typeof window > "u" ? We : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : We;
}
function ka({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: s,
  showClose: a = !0,
  sheetClassName: l,
  headerClassName: c,
  bodyClassName: i,
  children: d
}) {
  const _ = U(), b = E(null), [u, v] = M(e), [f, g] = M(!1), y = E(n);
  y.current = n;
  const m = Le(), x = m === 0;
  if (Ee(e || f), $e(u), Ne(t, u && !f), Ce(b, u && x), T(() => {
    if (e) {
      v(!0), g(!1);
      return;
    }
    if (!u) return;
    const k = ps();
    if (k === 0) {
      v(!1), g(!1), y.current?.();
      return;
    }
    g(!0);
    const j = window.setTimeout(() => {
      v(!1), g(!1), y.current?.();
    }, k);
    return () => window.clearTimeout(j);
  }, [e, u]), T(() => {
    !u || f || !e || !x || b.current?.focus({ preventScroll: !0 });
  }, [u, f, e, x]), !u) return null;
  const h = [V.sheet, l, f && V.sheetExit].filter(Boolean).join(" ");
  return Se(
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
              o ? /* @__PURE__ */ w("div", { className: [V.header, c].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ r("h2", { id: _, className: V.title, children: o }),
                a ? /* @__PURE__ */ r(
                  ve,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ r(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ r("div", { className: [V.body, i].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const bs = "_surface_fyoec_1", vs = "_hero_fyoec_5", gs = "_featured_fyoec_15", ys = "_subtle_fyoec_21", ws = "_item_fyoec_27", ks = "_subtlePanel_fyoec_33", xs = "_itemPanel_fyoec_37", Ss = "_nested_fyoec_44", oe = {
  surface: bs,
  hero: vs,
  featured: gs,
  subtle: ys,
  item: ws,
  subtlePanel: ks,
  itemPanel: xs,
  nested: Ss
};
function xa({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  ...s
}) {
  const a = t === "panel", l = [
    oe.surface,
    oe[e],
    a && e === "subtle" && oe.subtlePanel,
    a && e === "item" && oe.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(n, { className: l, ...s });
}
const Sa = oe.nested, Es = "_glyph_8bioo_1", Ns = {
  glyph: Es
};
function Ea({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ r(
    ve,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ r("span", { className: Ns.glyph, children: n ? /* @__PURE__ */ r(Fn, { strokeWidth: 1.5 }) : /* @__PURE__ */ r(In, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const Ze = ce(
  ({ size: e = 24, children: t, fallback: n, ...o }, s) => {
    if (!t && n)
      return typeof n == "string" ? re("img", {
        ref: s,
        src: n,
        width: e,
        height: e
      }) : re(tt, null, n);
    const a = o.className ? `web3icons ${o.className}` : "web3icons";
    return re(
      "svg",
      {
        ref: s,
        width: e,
        height: e,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...o,
        className: a
      },
      t
    );
  }
);
Ze.displayName = "BaseIcon";
const Cs = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const s = ce(
    ({ variant: a = o, fallback: l, ...c }, i) => {
      const d = t[a];
      return d ? re(
        Ze,
        { fallback: l, ...c, ref: i },
        Xe(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${a}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return s.displayName = e, s;
};
function Xe(e) {
  return e.map((t, n) => {
    const [o, s, a] = t, { style: l, ...c } = s || {}, i = {
      key: n,
      ...c,
      ...l && { style: l }
    }, d = a ? Xe(a) : void 0;
    return re(o, i, d);
  });
}
const Ls = {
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
}, $s = Cs("TokenUSDC", Ls), js = "_badge_qlmjk_1", Ms = "_md_qlmjk_10", Bs = "_sm_qlmjk_15", Is = "_icon_qlmjk_20", fe = {
  badge: js,
  md: Ms,
  sm: Bs,
  icon: Is
};
function Na({ size: e = "md", className: t }) {
  const n = [fe.badge, e === "sm" ? fe.sm : fe.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ r($s, { variant: "branded", className: fe.icon }) });
}
const Rs = "_tag_8jmbz_1", Fs = "_dot_8jmbz_18", Ts = "_active_8jmbz_25", Hs = "_warning_8jmbz_26", As = "_error_8jmbz_27", Ds = "_neutral_8jmbz_28", qs = "_lavender_8jmbz_29", we = {
  tag: Rs,
  dot: Fs,
  active: Ts,
  warning: Hs,
  error: As,
  neutral: Ds,
  lavender: qs
};
function Ca({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ w("span", { className: [we.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ r("span", { className: [we.dot, we[t]].join(" ") }),
    e
  ] });
}
const Ws = "_track_1tsp5_1", Ps = "_trackWash_1tsp5_11", Os = "_trackPanel_1tsp5_15", zs = "_trackSm_1tsp5_19", Vs = "_trackMd_1tsp5_24", Us = "_trackScroll_1tsp5_28", Zs = "_scroller_1tsp5_34", Xs = "_scrollerFadeEnd_1tsp5_45", Ks = "_scrollerFadeStart_1tsp5_46", Ys = "_scrollerFadeBoth_1tsp5_47", Gs = "_scrollRow_1tsp5_98", Qs = "_indicator_1tsp5_105", Js = "_indicatorScroll_1tsp5_117", ea = "_tab_1tsp5_133", ta = "_tabScroll_1tsp5_153", na = "_tabSm_1tsp5_158", oa = "_tabMd_1tsp5_168", $ = {
  track: Ws,
  trackWash: Ps,
  trackPanel: Os,
  trackSm: zs,
  trackMd: Vs,
  trackScroll: Us,
  scroller: Zs,
  scrollerFadeEnd: Xs,
  scrollerFadeStart: Ks,
  scrollerFadeBoth: Ys,
  scrollRow: Gs,
  indicator: Qs,
  indicatorScroll: Js,
  tab: ea,
  tabScroll: ta,
  tabSm: na,
  tabMd: oa
};
function La({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  layout: s = "equal",
  surface: a = "wash",
  panelIdPrefix: l,
  "aria-label": c,
  className: i
}) {
  const d = E(null), _ = E(null), b = E(null), u = E([]), [v, f] = M({ left: 0, width: 0 }), [g, y] = M({ start: !1, end: !1 }), m = Math.max(
    0,
    e.findIndex((p) => p.id === t)
  ), x = Math.max(e.length, 1), h = s === "scroll";
  le(() => {
    if (!h) return;
    function p() {
      const I = u.current[m];
      I && f({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function N() {
      const I = _.current;
      if (!I) return;
      const C = I.scrollWidth - I.clientWidth;
      y({
        start: I.scrollLeft > 1,
        end: C - I.scrollLeft > 1
      });
    }
    p(), N();
    const B = b.current, q = _.current;
    if (!B || !q || typeof ResizeObserver > "u") return;
    const P = new ResizeObserver(() => {
      p(), N();
    });
    return P.observe(B), P.observe(q), q.addEventListener("scroll", N, { passive: !0 }), () => {
      P.disconnect(), q.removeEventListener("scroll", N);
    };
  }, [h, e, m, o]), T(() => {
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
    $.track,
    a === "panel" ? $.trackPanel : $.trackWash,
    h ? $.trackScroll : o === "sm" ? $.trackSm : $.trackMd,
    i
  ].filter(Boolean).join(" "), A = l != null && l !== "", K = e.map((p, N) => {
    const B = p.id === t, q = A ? `${l}-${p.id}` : void 0;
    return /* @__PURE__ */ r(
      "button",
      {
        ref: (P) => {
          u.current[N] = P;
        },
        type: "button",
        role: A ? "tab" : "radio",
        id: q ? `${q}-tab` : void 0,
        "aria-selected": A ? B : void 0,
        "aria-checked": A ? void 0 : B,
        "aria-controls": q,
        tabIndex: B ? 0 : -1,
        className: [
          $.tab,
          o === "sm" ? $.tabSm : $.tabMd,
          h && $.tabScroll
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
      "aria-label": c,
      onKeyDown: j,
      style: { "--segment-count": x },
      children: h ? /* @__PURE__ */ r(
        "div",
        {
          ref: _,
          className: [
            $.scroller,
            g.start && g.end && $.scrollerFadeBoth,
            g.start && !g.end && $.scrollerFadeStart,
            !g.start && g.end && $.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ w("div", { ref: b, className: $.scrollRow, children: [
            /* @__PURE__ */ r(
              "span",
              {
                className: [$.indicator, $.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${v.left}px)`,
                  width: v.width
                },
                "aria-hidden": !0
              }
            ),
            K
          ] })
        }
      ) : /* @__PURE__ */ w(ae, { children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: $.indicator,
            style: { transform: `translateX(${m * 100}%)` },
            "aria-hidden": !0
          }
        ),
        K
      ] })
    }
  );
}
const $a = Pe.shake;
export {
  ha as AmountInput,
  an as ArmadaLogo,
  We as BOTTOM_SHEET_EXIT_MS,
  ka as BottomSheet,
  Bt as Button,
  Pn as ClearButton,
  ga as FlowFooter,
  Zr as FlowModalOverlay,
  ya as FlowShell,
  ve as IconButton,
  So as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Ve as MOBILE_LAYOUT_QUERY,
  Ir as ModalShell,
  Fr as ModalStepSwitch,
  _a as NumericKeypad,
  qe as SIDE_PANEL_EXIT_MS,
  La as SegmentedControl,
  wa as SidePanel,
  Oe as Spinner,
  nr as Steps,
  xa as Surface,
  Ca as Tag,
  ca as Text,
  ua as TextArea,
  da as TextField,
  Ea as ThemeToggle,
  Na as TokenBadge,
  ia as Tooltip,
  ko as applyKeypadBackspace,
  wo as applyKeypadDecimal,
  yo as applyKeypadDigit,
  fa as applyKeypadKey,
  ps as bottomSheetExitMs,
  go as formatAmountInputDisplay,
  xo as hasActiveAmount,
  $a as incompleteCtaShakeClass,
  pa as modalActionRowEnter,
  ba as modalStepBodyEnter,
  va as registerNestedDialog,
  vo as sanitizeAmountEdit,
  Q as sanitizeAmountInput,
  as as sidePanelExitMs,
  Sa as surfaceNestedClass,
  $o as useAmountEntryMode,
  Ee as useBodyScrollLock,
  Ne as useEscapeKey,
  Ce as useFocusTrap,
  Lo as useMobileLayout,
  Le as useNestedDialogCount,
  ma as useNudgeShake,
  $e as useRestoreFocus
};
