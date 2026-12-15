import { jsx as s, jsxs as x, Fragment as le } from "react/jsx-runtime";
import * as k from "react";
import { useMemo as Ye, forwardRef as de, useId as X, useSyncExternalStore as Se, useRef as C, useState as M, useEffect as B, isValidElement as _t, cloneElement as ft, useCallback as ye, useLayoutEffect as ce, createElement as ie, Fragment as mt } from "react";
import { useFloating as ht, autoUpdate as pt, offset as gt, flip as bt, shift as yt } from "@floating-ui/react";
import { createPortal as Ce } from "react-dom";
const vt = "_shake_1hdv3_2", Ge = {
  shake: vt
}, wt = "_spinner_1ijdj_3", kt = "_ring_1ijdj_10", Nt = "_md_1ijdj_14", xt = "_sm_1ijdj_24", Et = "_lavender_1ijdj_34", St = "_current_1ijdj_38", Ct = "_tick_1ijdj_42", Lt = "_tickSweep_1ijdj_1", G = {
  spinner: wt,
  ring: kt,
  md: Nt,
  sm: xt,
  lavender: Et,
  current: St,
  tick: Ct,
  tickSweep: Lt,
  static: "_static_1ijdj_92"
}, $t = { sm: 12, md: 24 };
function Qe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = $t[e], r = Ye(() => Array.from({ length: o }, (a, l) => l), [o]), i = [G.spinner, G[e], G[t], n === "static" ? G.static : ""].filter(Boolean).join(" ");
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
const jt = "_btn_sjdk7_4", Mt = "_sm_sjdk7_28", Bt = "_md_sjdk7_35", Rt = "_lg_sjdk7_42", It = "_leading_sjdk7_49", Tt = "_trailing_sjdk7_52", Dt = "_icon_sjdk7_56", Ft = "_primary_sjdk7_80", At = "_hero_sjdk7_85", Ht = "_secondary_sjdk7_95", Ot = "_panel_sjdk7_100", qt = "_ghost_sjdk7_105", Wt = "_loading_sjdk7_110", Pt = "_notReady_sjdk7_115", zt = "_disabled_sjdk7_120", O = {
  btn: jt,
  sm: Mt,
  md: Bt,
  lg: Rt,
  leading: It,
  trailing: Tt,
  icon: Dt,
  primary: Ft,
  hero: At,
  secondary: Ht,
  panel: Ot,
  ghost: qt,
  loading: Wt,
  notReady: Pt,
  disabled: zt
};
function Vt({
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
  const y = i != null || a, g = c && !l, N = [
    O.btn,
    O[e],
    O[t],
    n === "panel" && O.panel,
    r != null && O.leading,
    y && O.trailing,
    a && O.loading,
    l && O.disabled,
    g && !a && O.notReady,
    p ?? ""
  ].filter(Boolean).join(" "), v = (S) => {
    if (a || l) {
      S.preventDefault();
      return;
    }
    if (c) {
      S.preventDefault(), d?.();
      return;
    }
    f?.();
  }, b = /* @__PURE__ */ x(le, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(Qe, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: N,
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
      className: N,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: v,
      children: b
    }
  );
}
const Zt = "_button_2bqdl_4", Ut = "_circle_2bqdl_22", Xt = "_sm_2bqdl_36", Kt = "_md_2bqdl_52", Yt = "_lg_2bqdl_57", Gt = "_icon_2bqdl_62", Qt = "_label_2bqdl_87", Jt = "_primary_2bqdl_91", en = "_hero_2bqdl_96", tn = "_secondary_2bqdl_106", nn = "_panel_2bqdl_111", on = "_ghost_2bqdl_116", rn = "_loading_2bqdl_121", sn = "_notReady_2bqdl_126", an = "_disabled_2bqdl_131", W = {
  button: Zt,
  circle: Ut,
  sm: Xt,
  md: Kt,
  lg: Yt,
  icon: Gt,
  label: Qt,
  primary: Jt,
  hero: en,
  secondary: tn,
  panel: nn,
  ghost: on,
  loading: rn,
  notReady: sn,
  disabled: an
}, we = de(function({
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
    W.button,
    W[t],
    W[n],
    o === "panel" && W.panel,
    l && W.loading,
    c && W.disabled,
    p && !l && W.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    "button",
    {
      ref: u,
      type: _,
      className: y,
      onClick: (N) => {
        if (l || c) {
          N.preventDefault();
          return;
        }
        if (d) {
          N.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: W.circle, children: /* @__PURE__ */ s("span", { className: W.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(Qe, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${W.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function ln(e) {
  return `armada-text-${e}`;
}
const cn = "_root_14vmn_3", dn = "_primary_14vmn_7", un = "_secondary_14vmn_11", _n = "_muted_14vmn_15", De = {
  root: cn,
  primary: dn,
  secondary: un,
  muted: _n
};
function Fe({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [ln(e), De.root, De[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const fn = "_gem_11k5t_3", mn = "_deep_11k5t_10", hn = "_current_11k5t_17", pn = "_auto_11k5t_24", gn = "_wordmark_11k5t_31", Ae = {
  gem: fn,
  deep: mn,
  current: hn,
  auto: pn,
  wordmark: gn
}, bn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], yn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function vn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [Ae[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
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
        bn.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: yn, className: Ae.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ x("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Je = "(hover: hover) and (pointer: fine)";
function wn(e) {
  const t = window.matchMedia(Je);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function kn() {
  return window.matchMedia(Je).matches;
}
function Nn() {
  return !0;
}
function xn() {
  return Se(wn, kn, Nn);
}
const En = "_wrapper_g3fmr_4", Sn = "_tooltip_g3fmr_10", Cn = "_enter_g3fmr_30", Ln = "_centered_g3fmr_47", $n = "_centeredText_g3fmr_58", jn = "_rich_g3fmr_69", Mn = "_title_g3fmr_77", Bn = "_description_g3fmr_85", Rn = "_bulletList_g3fmr_94", In = "_bulletItem_g3fmr_103", Tn = "_bulletDot_g3fmr_109", Dn = "_bulletText_g3fmr_118", Fn = "_action_g3fmr_126", An = "_actionText_g3fmr_142", Hn = "_tail_g3fmr_154", T = {
  wrapper: En,
  tooltip: Sn,
  enter: Cn,
  centered: Ln,
  centeredText: $n,
  rich: jn,
  title: Mn,
  description: Bn,
  bulletList: Rn,
  bulletItem: In,
  bulletDot: Tn,
  bulletText: Dn,
  action: Fn,
  actionText: An,
  tail: Hn
}, Ne = 8;
function na(e) {
  const t = X(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = xn(), [l, c] = M(!1), d = i ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: p } = ht({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [gt(Ne), bt({ padding: Ne }), yt({ padding: Ne })],
    whileElementsMounted: pt
  });
  B(() => {
    if (i || a || !d) return;
    function v(b) {
      const S = n.current;
      S && (b.target instanceof Node && S.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", v), () => document.removeEventListener("pointerdown", v);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), N = (v) => {
    v.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ x(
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
      onKeyDown: o ? void 0 : N,
      ref: (v) => {
        n.current = v;
        const b = v?.querySelector("[data-tooltip-anchor]");
        _.setReference(b ?? v);
      },
      children: [
        On(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ x(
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
              e.variant === "rich" && /* @__PURE__ */ x(le, { children: [
                /* @__PURE__ */ s("p", { className: T.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: T.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: T.bulletList, children: e.bullets.map((v, b) => /* @__PURE__ */ x("li", { className: T.bulletItem, children: [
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
function On(e, t) {
  if (!_t(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return ft(n, { "aria-describedby": o || void 0 });
}
function qn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const Wn = /* @__PURE__ */ k.forwardRef(qn);
function Pn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const zn = /* @__PURE__ */ k.forwardRef(Pn);
function Vn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const Zn = /* @__PURE__ */ k.forwardRef(Vn);
function Un({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const Xn = /* @__PURE__ */ k.forwardRef(Un);
function Kn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const Yn = /* @__PURE__ */ k.forwardRef(Kn);
function Gn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const Qn = /* @__PURE__ */ k.forwardRef(Gn);
function Jn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const eo = /* @__PURE__ */ k.forwardRef(Jn);
function to({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ k.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ k.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ k.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ke = /* @__PURE__ */ k.forwardRef(to), no = "_clear_1qww1_3", oo = "_hidden_1qww1_22", ro = "_wash_1qww1_28", so = "_panel_1qww1_33", io = "_icon_1qww1_48", ne = {
  clear: no,
  hidden: oo,
  wash: ro,
  panel: so,
  icon: io
};
function ao({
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
        ne.clear,
        e === "panel" ? ne.panel : ne.wash,
        n ? ne.hidden : "",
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
      children: /* @__PURE__ */ s(ke, { className: ne.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const lo = "_field_x0w5g_3", co = "_input_x0w5g_28", uo = "_slot_x0w5g_35", _o = "_label_x0w5g_36", fo = "_labelled_x0w5g_42", mo = "_sizeMd_x0w5g_46", ho = "_sizeLg_x0w5g_51", po = "_insetEnd_x0w5g_58", go = "_surfaceWash_x0w5g_70", bo = "_surfacePanel_x0w5g_74", yo = "_inputUi_x0w5g_115", vo = "_inputMono_x0w5g_122", wo = "_control_x0w5g_162", ko = "_floating_x0w5g_183", D = {
  field: lo,
  input: co,
  slot: uo,
  label: _o,
  labelled: fo,
  sizeMd: mo,
  sizeLg: ho,
  insetEnd: po,
  surfaceWash: go,
  surfacePanel: bo,
  inputUi: yo,
  inputMono: vo,
  control: wo,
  floating: ko
}, No = {
  wash: D.surfaceWash,
  panel: D.surfacePanel
}, oa = de(function({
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
  ...N
}, v) {
  const b = X(), S = m ?? (u ? b : void 0), P = String(_ ?? "").length > 0, [F, Y] = M(
    () => String(f ?? "").length > 0
  ), w = _ !== void 0 ? P : F, L = /* @__PURE__ */ s(
    "input",
    {
      ...N,
      ref: v,
      id: S,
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
  return /* @__PURE__ */ x(
    "span",
    {
      className: [
        D.field,
        t === "lg" ? D.sizeLg : D.sizeMd,
        No[n],
        u ? D.labelled : "",
        u && w ? D.floating : "",
        a && !y || i ? D.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: D.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ x("span", { className: D.control, children: [
          L,
          /* @__PURE__ */ s("label", { className: D.label, htmlFor: S, children: u })
        ] }) : L,
        a && !y ? /* @__PURE__ */ s(ao, { surface: n, label: l, hidden: !P, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: D.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), xo = "_root_k3c5z_3", Eo = "_input_k3c5z_10", So = "_surfaceWash_k3c5z_27", Co = "_surfacePanel_k3c5z_31", Lo = "_count_k3c5z_71", oe = {
  root: xo,
  input: Eo,
  surfaceWash: So,
  surfacePanel: Co,
  count: Lo
};
function ra({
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
  return /* @__PURE__ */ x("div", { className: [oe.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": f,
        className: [oe.input, e === "panel" ? oe.surfacePanel : oe.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ x("p", { id: m, className: oe.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const $o = "_root_dxxim_3", jo = "_rootFullWidth_dxxim_13", Mo = "_key_dxxim_17", Bo = "_keyBackspace_dxxim_54", Ro = "_backspaceIcon_dxxim_58", re = {
  root: $o,
  rootFullWidth: jo,
  key: Mo,
  keyBackspace: Bo,
  backspaceIcon: Ro
}, Io = [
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
function sa({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [re.root, n && re.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Io.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [re.key, i && re.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(zn, { className: re.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function ee(e) {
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
function To(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Do(e, t) {
  const n = To(e, t);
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
function Fo(e, t) {
  return ee(Do(e, t));
}
function Ao(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Ho(e, t) {
  return /^\d$/.test(t) ? ee(`${e}${t}`) : ee(e);
}
function Oo(e) {
  return e ? e.includes(".") ? ee(e) : ee(`${e}.`) : "0.";
}
function qo(e) {
  return e ? ee(e.slice(0, -1)) : "";
}
function ia(e, t) {
  return t === "backspace" ? qo(e) : t === "." ? Oo(e) : Ho(e, t);
}
function Wo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const Po = 479, et = `(max-width: ${Po}px)`;
function zo(e) {
  const t = window.matchMedia(et);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Vo() {
  return window.matchMedia(et).matches;
}
function Zo() {
  return !1;
}
function Uo() {
  return Se(zo, Vo, Zo);
}
function Xo(e = typeof window > "u" ? "" : window.location.search) {
  const t = Uo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Ko() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function aa() {
  const [e, t] = M(!1), n = ye(() => {
    Ko() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = ye((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Yo = "_root_4e6qr_3", Go = "_keypad_4e6qr_10", Qo = "_field_4e6qr_16", Jo = "_measure_4e6qr_31", er = "_display_4e6qr_44", tr = "_input_4e6qr_45", nr = "_fieldHasValue_4e6qr_70", or = "_displayActive_4e6qr_74", rr = "_displayError_4e6qr_79", sr = "_inputInert_4e6qr_100", ir = "_caret_4e6qr_104", ar = "_caretError_4e6qr_123", lr = "_describedBy_4e6qr_144", A = {
  root: Yo,
  keypad: Go,
  field: Qo,
  measure: Jo,
  display: er,
  input: tr,
  fieldHasValue: nr,
  displayActive: or,
  displayError: rr,
  inputInert: sr,
  caret: ir,
  caretError: ar,
  describedBy: lr
};
function cr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const He = 2, dr = 2;
function ur(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = l.measureText(h);
    return c - _.actualBoundingBoxLeft - He - dr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + He;
}
function Oe(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const la = de(function({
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
  const _ = Xo(), u = (i === "auto" ? _ : i) === "keypad", p = X(), y = C(null), g = C(null), N = C(null), [v, b] = M(!1), [S, P] = M(0), [F, Y] = M(null), w = Ao(t), L = Wo(t), R = !!r, q = ye(
    ($) => {
      y.current = $, Oe(h, $), Oe(l, $);
    },
    [h, l]
  ), z = C(!1);
  B(() => {
    if (z.current) return;
    if (!a || u) {
      z.current = !0;
      return;
    }
    const $ = window.setTimeout(() => {
      z.current = !0;
      const V = y.current;
      V?.focus({ preventScroll: !0 }), V && document.activeElement === V && b(!0);
    }, 0);
    return () => window.clearTimeout($);
  }, [a, u]);
  const I = ye(() => {
    const $ = y.current;
    if (!$) return;
    const V = ur($);
    P((te) => Math.abs(te - V) < 0.5 ? te : V);
  }, []);
  return B(() => {
    if (!v) return;
    const $ = () => {
      document.activeElement === y.current && I();
    };
    return document.addEventListener("selectionchange", $), () => document.removeEventListener("selectionchange", $);
  }, [v, I]), ce(() => {
    v && I();
  }, [v, w, F, I]), ce(() => {
    const $ = g.current, V = N.current;
    if (!$ || !V) return;
    const te = () => {
      const _e = getComputedStyle($), ct = (parseFloat(_e.paddingLeft) || 0) + (parseFloat(_e.paddingRight) || 0), dt = $.clientWidth - ct, ut = Number(_e.getPropertyValue("--semantic-component-amount-font-size")) || Number(_e.getPropertyValue("--primitives-fontSize-4xl")), Ie = cr(V.scrollWidth, dt, ut);
      Y((Te) => Te === Ie ? Te : Ie);
    };
    te();
    const Re = new ResizeObserver(te);
    return Re.observe($), () => Re.disconnect();
  }, [w]), /* @__PURE__ */ x(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? Ge.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ x(
          "span",
          {
            className: [A.field, L ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: N, className: A.measure, "aria-hidden": !0, children: w || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, L ? A.displayActive : "", R ? A.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: L ? w : "0"
                }
              ),
              /* @__PURE__ */ s(
                "input",
                {
                  ref: q,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [A.input, u ? A.inputInert : ""].filter(Boolean).join(" "),
                  value: w,
                  onChange: ($) => n(Fo($.target.value, w)),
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
                  style: { left: S },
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
}), _r = "_container_1w8ub_3", fr = "_headerRow_1w8ub_10", mr = "_stepName_1w8ub_16", hr = "_stepCount_1w8ub_25", pr = "_progressBar_1w8ub_34", gr = "_segment_1w8ub_40", br = "_active_1w8ub_47", yr = "_error_1w8ub_51", vr = "_confirmed_1w8ub_55", Z = {
  container: _r,
  headerRow: fr,
  stepName: mr,
  stepCount: hr,
  progressBar: pr,
  segment: gr,
  active: br,
  error: yr,
  confirmed: vr
};
function wr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ x("div", { className: Z.container, children: [
    /* @__PURE__ */ x("div", { className: Z.headerRow, children: [
      /* @__PURE__ */ s("span", { className: Z.stepName, children: i }),
      r ? null : /* @__PURE__ */ s("span", { className: Z.stepCount, children: a })
    ] }),
    /* @__PURE__ */ s("div", { className: Z.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        Z.segment,
        n === "confirmed" && Z.confirmed,
        n === "error" && d && Z.error,
        n === "default" && d && Z.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: m }, c);
    }) })
  ] });
}
const kr = "_srOnly_1kuax_3", Nr = {
  srOnly: kr
}, xr = 220, Er = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Sr = "_shell_1blb6_3", Cr = "_shellSimple_1blb6_20", Lr = "_shellImmersive_1blb6_29", $r = "_headerImmersive_1blb6_34", jr = "_headerSideSlot_1blb6_42", Mr = "_back_1blb6_43", Br = "_headerCenter_1blb6_44", Rr = "_close_1blb6_48", Ir = "_contentImmersive_1blb6_54", Tr = "_contentExit_1blb6_60", Dr = "_stepBodyEnter_1blb6_67", Fr = "_actionRowEnter_1blb6_68", Ar = "_headerExit_1blb6_74", Hr = "_header_1blb6_34", Or = "_headerSimple_1blb6_116", qr = "_headerTitle_1blb6_138", Wr = "_backIcon_1blb6_186", Pr = "_headerNoSteps_1blb6_232", zr = "_logoSlot_1blb6_236", Vr = "_logo_1blb6_236", Zr = "_stepsWrap_1blb6_247", Ur = "_content_1blb6_54", Xr = "_contentSimple_1blb6_263", Kr = "_stepShell_1blb6_282", Yr = "_stepShellFollowup_1blb6_290", Gr = "_stepShellExit_1blb6_294", E = {
  shell: Sr,
  shellSimple: Cr,
  shellImmersive: Lr,
  headerImmersive: $r,
  headerSideSlot: jr,
  back: Mr,
  headerCenter: Br,
  close: Rr,
  contentImmersive: Ir,
  contentExit: Tr,
  stepBodyEnter: Dr,
  actionRowEnter: Fr,
  headerExit: Ar,
  header: Hr,
  headerSimple: Or,
  headerTitle: qr,
  backIcon: Wr,
  headerNoSteps: Pr,
  logoSlot: zr,
  logo: Vr,
  stepsWrap: Zr,
  content: Ur,
  contentSimple: Xr,
  stepShell: Kr,
  stepShellFollowup: Yr,
  stepShellExit: Gr
}, ca = E.actionRowEnter, da = E.stepBodyEnter;
function Qr({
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
  const u = C(null), p = _ ?? u, y = a === "simple", g = l === "immersive", N = [
    E.header,
    (i || y) && E.headerNoSteps,
    y && E.headerSimple,
    g && E.headerImmersive,
    m && E.headerExit
  ].filter(Boolean).join(" "), v = [
    E.shell,
    y && E.shellSimple,
    g && E.shellImmersive
  ].filter(Boolean).join(" "), b = [
    E.content,
    y && E.contentSimple,
    g && E.contentImmersive,
    m && E.contentExit
  ].filter(Boolean).join(" "), S = /* @__PURE__ */ s(
    we,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? E.close : void 0,
      icon: /* @__PURE__ */ s(ke, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ x("div", { className: v, style: m ? Er : void 0, children: [
    /* @__PURE__ */ s("header", { className: N, children: y ? /* @__PURE__ */ x(le, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: E.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(Wn, { className: E.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: E.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: E.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? Nr.srOnly : E.headerTitle, children: o }),
      S
    ] }) : /* @__PURE__ */ x(le, { children: [
      /* @__PURE__ */ s("div", { className: E.logoSlot, children: /* @__PURE__ */ s(vn, { variant: "mark", tone: "auto", className: E.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: E.stepsWrap, children: /* @__PURE__ */ s(
        wr,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      S
    ] }) }),
    /* @__PURE__ */ s("div", { className: b, children: f })
  ] });
}
function Jr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function es({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), i = C(e), a = C("idle"), l = C(null), [c, d] = M(e), [m, h] = M(t), [_, f] = M("idle"), [u, p] = M(!1);
  function y(N) {
    r.current = N, i.current = N, a.current = "idle", d(N), h(o.current), f("idle");
  }
  ce(() => {
    if (n || Jr()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, xr)));
  }, [e, n]), ce(() => {
    _ === "idle" && e === c && h(t);
  }, [t, _, e, c]), B(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const g = [
    E.stepShell,
    _ === "exit" ? E.stepShellExit : "",
    u && _ !== "exit" ? E.stepShellFollowup : ""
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
let ae = 0, ge = null;
function ts() {
  if (ae += 1, ae > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ge = {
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
function ns() {
  if (ae = Math.max(0, ae - 1), ae > 0 || ge === null) return;
  const { body: e, documentElement: t } = document, n = ge;
  ge = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Le(e) {
  B(() => {
    if (e)
      return ts(), ns;
  }, [e]);
}
const J = [];
let ve = !1;
function tt(e) {
  if (e.key !== "Escape") return;
  const t = J[J.length - 1];
  t && (e.preventDefault(), t());
}
function os() {
  ve || (ve = !0, document.addEventListener("keydown", tt));
}
function rs() {
  J.length === 0 && ve && (document.removeEventListener("keydown", tt), ve = !1);
}
function $e(e, t = !0) {
  const n = C(e);
  n.current = e, B(() => {
    if (!t) return;
    const o = () => n.current();
    return J.push(o), os(), () => {
      const r = J.indexOf(o);
      r >= 0 && J.splice(r, 1), rs();
    };
  }, [t]);
}
const ss = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function is(e) {
  return Array.from(e.querySelectorAll(ss)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function je(e, t = !0) {
  B(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = is(e.current);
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
let be = 0;
const Ee = /* @__PURE__ */ new Set();
function as(e) {
  return Ee.add(e), () => Ee.delete(e);
}
function qe() {
  return be;
}
function We() {
  Ee.forEach((e) => e());
}
function ua() {
  return be += 1, We(), () => {
    be = Math.max(0, be - 1), We();
  };
}
function Me() {
  return Se(as, qe, qe);
}
function Be(e) {
  const t = C(null);
  B(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const ls = "_overlay_1erf4_3", cs = "_overlaySkipEnter_1erf4_25", ds = "_overlayExiting_1erf4_30", us = "_dialog_1erf4_43", fe = {
  overlay: ls,
  overlaySkipEnter: cs,
  overlayExiting: ds,
  dialog: us
};
function _s({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = C(null), l = Me(), c = l === 0;
  Le(!0), Be(!0), $e(n, !t), je(a, c && !t), B(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    fe.overlay,
    r && fe.overlaySkipEnter,
    t && fe.overlayExiting
  ].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: fe.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const fs = "_root_r2z1w_4", ms = "_slot_r2z1w_11", hs = "_rootStack_r2z1w_18", me = {
  root: fs,
  slot: ms,
  rootStack: hs
};
function he({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    Vt,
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
function _a({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [me.root, o === "stack" && me.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ x("footer", { className: r, children: [
    /* @__PURE__ */ s(he, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(he, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ x("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: me.slot, children: /* @__PURE__ */ s(he, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: me.slot, children: /* @__PURE__ */ s(he, { action: e, fallback: "primary" }) })
  ] });
}
const ps = "_stepColumn_1wf9x_4", gs = "_stepColumnFill_1wf9x_13", Pe = {
  stepColumn: ps,
  stepColumnFill: gs
};
function fa({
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
  const u = [Pe.stepColumn, _ && Pe.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(_s, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    Qr,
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
      children: c !== void 0 ? /* @__PURE__ */ s(es, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const bs = "_scrim_1mg36_3", ys = "_scrimExit_1mg36_13", vs = "_panel_1mg36_17", ws = "_panelExit_1mg36_34", ks = "_header_1mg36_38", Ns = "_title_1mg36_50", xs = "_body_1mg36_64", K = {
  scrim: bs,
  scrimExit: ys,
  panel: vs,
  panelExit: ws,
  header: ks,
  title: Ns,
  body: xs
}, ze = 240;
function Es() {
  return typeof window > "u" ? ze : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ze;
}
function ma({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = C(null), [m, h] = M(e), [_, f] = M(!1), u = Me(), p = u === 0;
  if (Le(e || _), Be(m), $e(t, m && !_), je(d, m && p), B(() => {
    if (e) {
      h(!0), f(!1);
      return;
    }
    if (!m) return;
    const g = Es();
    if (g === 0) {
      h(!1), f(!1);
      return;
    }
    f(!0);
    const N = window.setTimeout(() => {
      h(!1), f(!1);
    }, g);
    return () => window.clearTimeout(N);
  }, [e, m]), B(() => {
    !m || _ || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [m, _, e, p]), !m) return null;
  const y = [K.panel, r, _ && K.panelExit].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, _ && K.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ x(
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
              n ? /* @__PURE__ */ x("div", { className: [K.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: K.title, children: n }),
                /* @__PURE__ */ s(
                  we,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(ke, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Ss = "_scrim_1uked_3", Cs = "_scrimExit_1uked_17", Ls = "_sheet_1uked_21", $s = "_sheetExit_1uked_42", js = "_handleRow_1uked_46", Ms = "_handle_1uked_46", Bs = "_header_1uked_60", Rs = "_title_1uked_70", Is = "_body_1uked_84", U = {
  scrim: Ss,
  scrimExit: Cs,
  sheet: Ls,
  sheetExit: $s,
  handleRow: js,
  handle: Ms,
  header: Bs,
  title: Rs,
  body: Is
}, Ve = 320;
function Ts() {
  return typeof window > "u" ? Ve : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Ve;
}
function ha({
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
  const m = X(), h = C(null), [_, f] = M(e), [u, p] = M(!1), y = C(n);
  y.current = n;
  const g = Me(), N = g === 0;
  if (Le(e || u), Be(_), $e(t, _ && !u), je(h, _ && N), B(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = Ts();
    if (b === 0) {
      f(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const S = window.setTimeout(() => {
      f(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout(S);
  }, [e, _]), B(() => {
    !_ || u || !e || !N || h.current?.focus({ preventScroll: !0 });
  }, [_, u, e, N]), !_) return null;
  const v = [U.sheet, a, u && U.sheetExit].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: [U.scrim, u && U.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ x(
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
              /* @__PURE__ */ s("div", { className: U.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: U.handle }) }),
              o ? /* @__PURE__ */ x("div", { className: [U.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: U.title, children: o }),
                i ? /* @__PURE__ */ s(
                  we,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(ke, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ s("div", { className: [U.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const Ds = "_surface_1iaqz_1", Fs = "_pass_1iaqz_13", As = "_hero_1iaqz_20", Hs = "_featured_1iaqz_29", Os = "_subtle_1iaqz_34", qs = "_item_1iaqz_39", Ws = "_subtlePanel_1iaqz_44", Ps = "_itemPanel_1iaqz_48", se = {
  surface: Ds,
  pass: Fs,
  hero: As,
  featured: Hs,
  subtle: Os,
  item: qs,
  subtlePanel: Ws,
  itemPanel: Ps
};
function zs({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    se.surface,
    se[e],
    a && e === "subtle" && se.subtlePanel,
    a && e === "item" && se.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: se.pass, children: r }) });
}
const Vs = "_notice_1kjg4_1", Zs = "_icon_1kjg4_13", Us = "_info_1kjg4_25", Xs = "_warning_1kjg4_29", Ks = "_error_1kjg4_33", Ys = "_copy_1kjg4_37", Gs = "_title_1kjg4_46", Qs = "_action_1kjg4_50", Q = {
  notice: Vs,
  icon: Zs,
  info: Us,
  warning: Xs,
  error: Ks,
  copy: Ys,
  title: Gs,
  action: Qs
}, Js = {
  info: Yn,
  warning: Xn,
  error: Zn
};
function pa({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = Js[e], a = e === "error", l = [Q.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    zs,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [Q.icon, Q[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ x("span", { className: Q.copy, children: [
          t ? /* @__PURE__ */ s(Fe, { as: "span", variant: "ui-body-sm", className: Q.title, children: t }) : null,
          /* @__PURE__ */ s(Fe, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: Q.action, children: o }) : null
      ]
    }
  );
}
const ue = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, ei = ue["balance-roll-start"], ti = ue["balance-roll"], nt = ue["balance-stagger"], Ze = ue["balance-fold"], ni = ue["balance-settle"];
function oi() {
  return ei;
}
function ot() {
  return ti;
}
const ri = "_root_1ps7r_3", si = "_digitColumn_1ps7r_13", ii = "_digitTrack_1ps7r_21", ai = "_digitTrackRoll_1ps7r_28", li = "_digitHidden_1ps7r_37", ci = "_digitVisible_1ps7r_41", di = "_digitCell_1ps7r_46", ui = "_separator_1ps7r_53", _i = "_separatorVisible_1ps7r_61", fi = "_paddingFold_1ps7r_70", mi = "_collapsed_1ps7r_75", H = {
  root: ri,
  digitColumn: si,
  digitTrack: ii,
  digitTrackRoll: ai,
  digitHidden: li,
  digitVisible: ci,
  digitCell: di,
  separator: ui,
  separatorVisible: _i,
  paddingFold: fi,
  collapsed: mi
}, rt = 1;
function Ue(e) {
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
function Xe(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function Ke(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function st(e, t, n) {
  if (t !== "fromValue" || !n)
    return Ue(e).map((u, p, y) => {
      const g = y.slice(0, p).filter((N) => N.type === "digit").length;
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
  const o = Xe(n), r = Xe(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${Ke(r.intDigits)}.${"0".repeat(a)}` : Ke(r.intDigits), h = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return Ue(m).map((u) => {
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
function hi(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - Ze + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${Ze}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function it(e, t, n) {
  return t + Math.max(0, e - 1) * n + ni;
}
function ga(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = ot(),
  digitStaggerMs: r = nt
} = {}) {
  const i = st(e, t, n).filter((a) => a.type === "digit");
  return it(i.length, o, r);
}
function pi(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + rt * 10 + n;
}
function gi() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function bi({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = pi(e, t), m = o ? d : c, h = o && d !== c;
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
          children: Array.from({ length: (rt + 2) * 10 }, (_, f) => /* @__PURE__ */ s("span", { className: H.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function ba({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = oi(),
  rollDurationMs: l = ot(),
  digitStaggerMs: c = nt,
  onRollEnd: d
}) {
  const m = gi(), h = n && !m, [_, f] = M(!h || o === "fromValue"), [u, p] = M(!1), y = Ye(
    () => st(e, o, r),
    [e, o, r]
  );
  B(() => {
    if (!h) {
      f(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), p(!1);
      let P = 0;
      const F = window.requestAnimationFrame(() => {
        P = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(P);
      };
    }
    f(!1), p(!1);
    const b = i === 0 ? a : 0, S = window.setTimeout(() => {
      f(!0), p(!0);
    }, b);
    return () => window.clearTimeout(S);
  }, [h, o, a, i, e, r]);
  const g = C(d);
  B(() => {
    g.current = d;
  });
  const N = y.filter((b) => b.type === "digit").length;
  B(() => {
    if (!h) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      it(N, l, c)
    );
    return () => window.clearTimeout(b);
  }, [h, u, l, c, N]);
  const v = [H.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ s("span", { className: v, "aria-label": e, children: y.map((b) => {
    const S = hi(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      bi,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: S
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, _ && H.separatorVisible, S?.className].filter(Boolean).join(" "),
        style: S?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: v, "aria-label": e, children: e });
}
const yi = "_glyph_8bioo_1", vi = {
  glyph: yi
};
function ya({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    we,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: vi.glyph, children: n ? /* @__PURE__ */ s(eo, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(Qn, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const at = de(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ie("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ie(mt, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return ie(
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
at.displayName = "BaseIcon";
const wi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = de(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? ie(
        at,
        { fallback: a, ...l, ref: c },
        lt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function lt(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? lt(i) : void 0;
    return ie(o, c, d);
  });
}
const ki = {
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
}, Ni = wi("TokenUSDC", ki), xi = "_badge_qlmjk_1", Ei = "_md_qlmjk_10", Si = "_sm_qlmjk_15", Ci = "_icon_qlmjk_20", pe = {
  badge: xi,
  md: Ei,
  sm: Si,
  icon: Ci
};
function va({ size: e = "md", className: t }) {
  const n = [pe.badge, e === "sm" ? pe.sm : pe.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(Ni, { variant: "branded", className: pe.icon }) });
}
const Li = "_tag_8jmbz_1", $i = "_dot_8jmbz_18", ji = "_active_8jmbz_25", Mi = "_warning_8jmbz_26", Bi = "_error_8jmbz_27", Ri = "_neutral_8jmbz_28", Ii = "_lavender_8jmbz_29", xe = {
  tag: Li,
  dot: $i,
  active: ji,
  warning: Mi,
  error: Bi,
  neutral: Ri,
  lavender: Ii
};
function wa({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ x("span", { className: [xe.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [xe.dot, xe[t]].join(" ") }),
    e
  ] });
}
const Ti = "_track_6g3ol_1", Di = "_trackWash_6g3ol_11", Fi = "_trackPanel_6g3ol_15", Ai = "_trackSm_6g3ol_19", Hi = "_trackMd_6g3ol_24", Oi = "_trackScroll_6g3ol_28", qi = "_scroller_6g3ol_34", Wi = "_scrollerFadeEnd_6g3ol_45", Pi = "_scrollerFadeStart_6g3ol_46", zi = "_scrollerFadeBoth_6g3ol_47", Vi = "_scrollRow_6g3ol_98", Zi = "_indicator_6g3ol_105", Ui = "_indicatorScroll_6g3ol_117", Xi = "_tab_6g3ol_133", Ki = "_tabScroll_6g3ol_153", Yi = "_tabSm_6g3ol_158", Gi = "_tabMd_6g3ol_168", j = {
  track: Ti,
  trackWash: Di,
  trackPanel: Fi,
  trackSm: Ai,
  trackMd: Hi,
  trackScroll: Oi,
  scroller: qi,
  scrollerFadeEnd: Wi,
  scrollerFadeStart: Pi,
  scrollerFadeBoth: zi,
  scrollRow: Vi,
  indicator: Zi,
  indicatorScroll: Ui,
  tab: Xi,
  tabScroll: Ki,
  tabSm: Yi,
  tabMd: Gi
};
function ka({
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
  const d = C(null), m = C(null), h = C(null), _ = C([]), [f, u] = M({ left: 0, width: 0 }), [p, y] = M({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((w) => w.id === t)
  ), N = Math.max(e.length, 1), v = r === "scroll";
  ce(() => {
    if (!v) return;
    function w() {
      const I = _.current[g];
      I && u({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function L() {
      const I = m.current;
      if (!I) return;
      const $ = I.scrollWidth - I.clientWidth;
      y({
        start: I.scrollLeft > 1,
        end: $ - I.scrollLeft > 1
      });
    }
    w(), L();
    const R = h.current, q = m.current;
    if (!R || !q || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      w(), L();
    });
    return z.observe(R), z.observe(q), q.addEventListener("scroll", L, { passive: !0 }), () => {
      z.disconnect(), q.removeEventListener("scroll", L);
    };
  }, [v, e, g, o]), B(() => {
    const w = d.current, L = _.current[g];
    !w || !L || w.contains(document.activeElement) && (L.focus(), v && L.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [v, g]);
  function b(w) {
    const L = e[w];
    L && n(L.id);
  }
  function S(w) {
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
  const P = [
    j.track,
    i === "panel" ? j.trackPanel : j.trackWash,
    v ? j.trackScroll : o === "sm" ? j.trackSm : j.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", Y = e.map((w, L) => {
    const R = w.id === t, q = F ? `${a}-${w.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          _.current[L] = z;
        },
        type: "button",
        role: F ? "tab" : "radio",
        id: q ? `${q}-tab` : void 0,
        "data-selected": R ? "true" : void 0,
        "aria-selected": F ? R : void 0,
        "aria-checked": F ? void 0 : R,
        "aria-controls": q,
        tabIndex: R ? 0 : -1,
        className: [
          j.tab,
          o === "sm" ? j.tabSm : j.tabMd,
          v && j.tabScroll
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
      className: P,
      role: F ? "tablist" : "radiogroup",
      "aria-label": l,
      onKeyDown: S,
      style: { "--segment-count": N },
      children: v ? /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: [
            j.scroller,
            p.start && p.end && j.scrollerFadeBoth,
            p.start && !p.end && j.scrollerFadeStart,
            !p.start && p.end && j.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ x("div", { ref: h, className: j.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [j.indicator, j.indicatorScroll].join(" "),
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
      ) : /* @__PURE__ */ x(le, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: j.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Y
      ] })
    }
  );
}
const Na = Ge.shake;
export {
  la as AmountInput,
  vn as ArmadaLogo,
  Ve as BOTTOM_SHEET_EXIT_MS,
  ha as BottomSheet,
  Vt as Button,
  ao as ClearButton,
  _a as FlowFooter,
  _s as FlowModalOverlay,
  fa as FlowShell,
  we as IconButton,
  Po as MOBILE_LAYOUT_MAX_WIDTH_PX,
  et as MOBILE_LAYOUT_QUERY,
  Qr as ModalShell,
  es as ModalStepSwitch,
  pa as Notice,
  sa as NumericKeypad,
  ba as RollingBalanceValue,
  ze as SIDE_PANEL_EXIT_MS,
  ka as SegmentedControl,
  ma as SidePanel,
  Qe as Spinner,
  wr as Steps,
  zs as Surface,
  wa as Tag,
  Fe as Text,
  ra as TextArea,
  oa as TextField,
  ya as ThemeToggle,
  va as TokenBadge,
  na as Tooltip,
  qo as applyKeypadBackspace,
  Oo as applyKeypadDecimal,
  Ho as applyKeypadDigit,
  ia as applyKeypadKey,
  Ts as bottomSheetExitMs,
  Ao as formatAmountInputDisplay,
  Wo as hasActiveAmount,
  Na as incompleteCtaShakeClass,
  ca as modalActionRowEnter,
  da as modalStepBodyEnter,
  ua as registerNestedDialog,
  ga as rollSettleMs,
  Fo as sanitizeAmountEdit,
  ee as sanitizeAmountInput,
  Es as sidePanelExitMs,
  Xo as useAmountEntryMode,
  Le as useBodyScrollLock,
  $e as useEscapeKey,
  je as useFocusTrap,
  Uo as useMobileLayout,
  Me as useNestedDialogCount,
  aa as useNudgeShake,
  Be as useRestoreFocus
};
