import { jsx as s, jsxs as N, Fragment as ue } from "react/jsx-runtime";
import * as v from "react";
import { useMemo as lt, forwardRef as fe, useId as X, useSyncExternalStore as $e, useRef as S, useState as j, useEffect as B, isValidElement as Lt, cloneElement as jt, useCallback as Ee, useLayoutEffect as _e, createElement as ce, Fragment as Bt } from "react";
import { useFloating as It, autoUpdate as Mt, offset as Rt, flip as Dt, shift as Tt } from "@floating-ui/react";
import { createPortal as Ce } from "react-dom";
const Ft = "_shake_1hdv3_2", ct = {
  shake: Ft
}, At = "_spinner_1ijdj_3", Ht = "_ring_1ijdj_10", Ot = "_md_1ijdj_14", Wt = "_sm_1ijdj_24", qt = "_lavender_1ijdj_34", Pt = "_current_1ijdj_38", zt = "_tick_1ijdj_42", Vt = "_tickSweep_1ijdj_1", J = {
  spinner: At,
  ring: Ht,
  md: Ot,
  sm: Wt,
  lavender: qt,
  current: Pt,
  tick: zt,
  tickSweep: Vt,
  static: "_static_1ijdj_92"
}, Zt = { sm: 12, md: 24 };
function Fe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Zt[e], r = lt(() => Array.from({ length: o }, (a, l) => l), [o]), i = [J.spinner, J[e], J[t], n === "static" ? J.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: J.ring, children: r.map((a) => /* @__PURE__ */ s("span", { className: J.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Ut = "_btn_sjdk7_4", Xt = "_sm_sjdk7_28", Kt = "_md_sjdk7_35", Yt = "_lg_sjdk7_42", Gt = "_leading_sjdk7_49", Qt = "_trailing_sjdk7_52", Jt = "_icon_sjdk7_56", en = "_primary_sjdk7_80", tn = "_hero_sjdk7_85", nn = "_secondary_sjdk7_95", on = "_panel_sjdk7_100", rn = "_ghost_sjdk7_105", sn = "_loading_sjdk7_110", an = "_notReady_sjdk7_115", ln = "_disabled_sjdk7_120", O = {
  btn: Ut,
  sm: Xt,
  md: Kt,
  lg: Yt,
  leading: Gt,
  trailing: Qt,
  icon: Jt,
  primary: en,
  hero: tn,
  secondary: nn,
  panel: on,
  ghost: rn,
  loading: sn,
  notReady: an,
  disabled: ln
};
function cn({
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
  const y = i != null || a, g = c && !l, x = [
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
  ].filter(Boolean).join(" "), w = ($) => {
    if (a || l) {
      $.preventDefault();
      return;
    }
    if (c) {
      $.preventDefault(), d?.();
      return;
    }
    f?.();
  }, b = /* @__PURE__ */ N(ue, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(Fe, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: x,
      href: l ? void 0 : m,
      target: h,
      rel: _,
      "aria-disabled": l || g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: w,
      children: b
    }
  ) : /* @__PURE__ */ s(
    "button",
    {
      type: u,
      className: x,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: w,
      children: b
    }
  );
}
const dn = "_button_2bqdl_4", un = "_circle_2bqdl_22", _n = "_sm_2bqdl_36", fn = "_md_2bqdl_52", mn = "_lg_2bqdl_57", hn = "_icon_2bqdl_62", pn = "_label_2bqdl_87", gn = "_primary_2bqdl_91", bn = "_hero_2bqdl_96", yn = "_secondary_2bqdl_106", vn = "_panel_2bqdl_111", wn = "_ghost_2bqdl_116", kn = "_loading_2bqdl_121", Nn = "_notReady_2bqdl_126", xn = "_disabled_2bqdl_131", q = {
  button: dn,
  circle: un,
  sm: _n,
  md: fn,
  lg: mn,
  icon: hn,
  label: pn,
  primary: gn,
  hero: bn,
  secondary: yn,
  panel: vn,
  ghost: wn,
  loading: kn,
  notReady: Nn,
  disabled: xn
}, me = fe(function({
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
    q.button,
    q[t],
    q[n],
    o === "panel" && q.panel,
    l && q.loading,
    c && q.disabled,
    p && !l && q.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    "button",
    {
      ref: u,
      type: _,
      className: y,
      onClick: (x) => {
        if (l || c) {
          x.preventDefault();
          return;
        }
        if (d) {
          x.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: q.circle, children: /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(Fe, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${q.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function En(e) {
  return `armada-text-${e}`;
}
const Sn = "_root_14vmn_3", $n = "_primary_14vmn_7", Cn = "_secondary_14vmn_11", Ln = "_muted_14vmn_15", Pe = {
  root: Sn,
  primary: $n,
  secondary: Cn,
  muted: Ln
};
function De({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [En(e), Pe.root, Pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const jn = "_gem_11k5t_3", Bn = "_deep_11k5t_10", In = "_current_11k5t_17", Mn = "_auto_11k5t_24", Rn = "_wordmark_11k5t_31", ze = {
  gem: jn,
  deep: Bn,
  current: In,
  auto: Mn,
  wordmark: Rn
}, Dn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Tn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Fn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [ze[t], o].filter(Boolean).join(" ");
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
        Dn.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: Tn, className: ze.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ N("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const dt = "(hover: hover) and (pointer: fine)";
function An(e) {
  const t = window.matchMedia(dt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Hn() {
  return window.matchMedia(dt).matches;
}
function On() {
  return !0;
}
function Wn() {
  return $e(An, Hn, On);
}
const qn = "_wrapper_g3fmr_4", Pn = "_tooltip_g3fmr_10", zn = "_enter_g3fmr_30", Vn = "_centered_g3fmr_47", Zn = "_centeredText_g3fmr_58", Un = "_rich_g3fmr_69", Xn = "_title_g3fmr_77", Kn = "_description_g3fmr_85", Yn = "_bulletList_g3fmr_94", Gn = "_bulletItem_g3fmr_103", Qn = "_bulletDot_g3fmr_109", Jn = "_bulletText_g3fmr_118", eo = "_action_g3fmr_126", to = "_actionText_g3fmr_142", no = "_tail_g3fmr_154", D = {
  wrapper: qn,
  tooltip: Pn,
  enter: zn,
  centered: Vn,
  centeredText: Zn,
  rich: Un,
  title: Xn,
  description: Kn,
  bulletList: Yn,
  bulletItem: Gn,
  bulletDot: Qn,
  bulletText: Jn,
  action: eo,
  actionText: to,
  tail: no
}, Me = 8;
function Ga(e) {
  const t = X(), n = S(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = Wn(), [l, c] = j(!1), d = i ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: p } = It({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Rt(Me), Dt({ padding: Me }), Tt({ padding: Me })],
    whileElementsMounted: Mt
  });
  B(() => {
    if (i || a || !d) return;
    function w(b) {
      const $ = n.current;
      $ && (b.target instanceof Node && $.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", w), () => document.removeEventListener("pointerdown", w);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), x = (w) => {
    w.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ N(
    "div",
    {
      className: [D.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !i && a ? m : void 0,
      onMouseLeave: !i && a ? h : void 0,
      onClick: !i && !a ? () => c((w) => !w) : void 0,
      onFocus: !i && a && !o ? m : void 0,
      onBlur: !i && a && !o ? h : void 0,
      onFocusCapture: !i && a && o ? m : void 0,
      onBlurCapture: !i && a && o ? h : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (w) => {
        n.current = w;
        const b = w?.querySelector("[data-tooltip-anchor]");
        _.setReference(b ?? w);
      },
      children: [
        oo(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ N(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
            className: [
              D.tooltip,
              D.tail,
              u && D.enter,
              e.variant === "centered" && D.centered,
              e.variant === "rich" && D.rich,
              e.variant === "action" && D.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": y,
            "data-align": g,
            children: [
              e.variant === "centered" && /* @__PURE__ */ s("p", { className: D.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ s("p", { className: D.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ N(ue, { children: [
                /* @__PURE__ */ s("p", { className: D.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: D.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: D.bulletList, children: e.bullets.map((w, b) => /* @__PURE__ */ N("li", { className: D.bulletItem, children: [
                  /* @__PURE__ */ s("span", { className: D.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { className: D.bulletText, children: w })
                ] }, b)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function oo(e, t) {
  if (!Lt(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return jt(n, { "aria-describedby": o || void 0 });
}
function ro({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const so = /* @__PURE__ */ v.forwardRef(ro);
function io({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const ao = /* @__PURE__ */ v.forwardRef(io);
function lo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m4.5 12.75 6 6 9-13.5"
  }));
}
const co = /* @__PURE__ */ v.forwardRef(lo);
function uo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
  }));
}
const _o = /* @__PURE__ */ v.forwardRef(uo);
function fo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const mo = /* @__PURE__ */ v.forwardRef(fo);
function ho({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const po = /* @__PURE__ */ v.forwardRef(ho);
function go({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const bo = /* @__PURE__ */ v.forwardRef(go);
function yo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const vo = /* @__PURE__ */ v.forwardRef(yo);
function wo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const ko = /* @__PURE__ */ v.forwardRef(wo);
function No({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ v.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ v.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ v.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const he = /* @__PURE__ */ v.forwardRef(No), xo = "_clear_1qww1_3", Eo = "_hidden_1qww1_22", So = "_wash_1qww1_28", $o = "_panel_1qww1_33", Co = "_icon_1qww1_48", se = {
  clear: xo,
  hidden: Eo,
  wash: So,
  panel: $o,
  icon: Co
};
function Lo({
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
        se.clear,
        e === "panel" ? se.panel : se.wash,
        n ? se.hidden : "",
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
      children: /* @__PURE__ */ s(he, { className: se.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const jo = "_field_x0w5g_3", Bo = "_input_x0w5g_28", Io = "_slot_x0w5g_35", Mo = "_label_x0w5g_36", Ro = "_labelled_x0w5g_42", Do = "_sizeMd_x0w5g_46", To = "_sizeLg_x0w5g_51", Fo = "_insetEnd_x0w5g_58", Ao = "_surfaceWash_x0w5g_70", Ho = "_surfacePanel_x0w5g_74", Oo = "_inputUi_x0w5g_115", Wo = "_inputMono_x0w5g_122", qo = "_control_x0w5g_162", Po = "_floating_x0w5g_183", T = {
  field: jo,
  input: Bo,
  slot: Io,
  label: Mo,
  labelled: Ro,
  sizeMd: Do,
  sizeLg: To,
  insetEnd: Fo,
  surfaceWash: Ao,
  surfacePanel: Ho,
  inputUi: Oo,
  inputMono: Wo,
  control: qo,
  floating: Po
}, zo = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, Qa = fe(function({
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
  ...x
}, w) {
  const b = X(), $ = m ?? (u ? b : void 0), P = String(_ ?? "").length > 0, [F, Q] = j(
    () => String(f ?? "").length > 0
  ), k = _ !== void 0 ? P : F, C = /* @__PURE__ */ s(
    "input",
    {
      ...x,
      ref: w,
      id: $,
      type: h,
      value: _,
      defaultValue: f,
      disabled: y,
      "aria-label": u ? void 0 : g,
      onInput: (M) => {
        _ === void 0 && Q(M.currentTarget.value.length > 0), p?.(M);
      },
      className: [T.input, o === "mono" ? T.inputMono : T.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ N(
    "span",
    {
      className: [
        T.field,
        t === "lg" ? T.sizeLg : T.sizeMd,
        zo[n],
        u ? T.labelled : "",
        u && k ? T.floating : "",
        a && !y || i ? T.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ N("span", { className: T.control, children: [
          C,
          /* @__PURE__ */ s("label", { className: T.label, htmlFor: $, children: u })
        ] }) : C,
        a && !y ? /* @__PURE__ */ s(Lo, { surface: n, label: l, hidden: !P, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), Vo = "_root_k3c5z_3", Zo = "_input_k3c5z_10", Uo = "_surfaceWash_k3c5z_27", Xo = "_surfacePanel_k3c5z_31", Ko = "_count_k3c5z_71", ie = {
  root: Vo,
  input: Zo,
  surfaceWash: Uo,
  surfacePanel: Xo,
  count: Ko
};
function Ja({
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
  return /* @__PURE__ */ N("div", { className: [ie.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": f,
        className: [ie.input, e === "panel" ? ie.surfacePanel : ie.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ N("p", { id: m, className: ie.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const Yo = "_root_dxxim_3", Go = "_rootFullWidth_dxxim_13", Qo = "_key_dxxim_17", Jo = "_keyBackspace_dxxim_54", er = "_backspaceIcon_dxxim_58", ae = {
  root: Yo,
  rootFullWidth: Go,
  key: Qo,
  keyBackspace: Jo,
  backspaceIcon: er
}, tr = [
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
function el({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ae.root, n && ae.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: tr.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [ae.key, i && ae.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(ao, { className: ae.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function oe(e) {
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
function nr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function or(e, t) {
  const n = nr(e, t);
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
function rr(e, t) {
  return oe(or(e, t));
}
function sr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function ir(e, t) {
  return /^\d$/.test(t) ? oe(`${e}${t}`) : oe(e);
}
function ar(e) {
  return e ? e.includes(".") ? oe(e) : oe(`${e}.`) : "0.";
}
function lr(e) {
  return e ? oe(e.slice(0, -1)) : "";
}
function tl(e, t) {
  return t === "backspace" ? lr(e) : t === "." ? ar(e) : ir(e, t);
}
function cr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const ut = "…", Ve = 8, Ze = 4, Ue = 4, Xe = 4, Ke = 6, Ye = 6;
function dr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ve + Ze + 3 ? null : { prefix: "", head: t.slice(0, Ve), tail: t.slice(-Ze) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ue + Xe ? null : { prefix: "0x", head: n.slice(0, Ue), tail: n.slice(-Xe) };
  }
  return null;
}
function ur(e) {
  const t = dr(e);
  return t ? `${t.prefix}${t.head}${ut}${t.tail}` : e;
}
function _r(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function nl(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${ut}${t.slice(-Ye)}`;
}
const fr = 479, _t = `(max-width: ${fr}px)`;
function mr(e) {
  const t = window.matchMedia(_t);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function hr() {
  return window.matchMedia(_t).matches;
}
function pr() {
  return !1;
}
function gr() {
  return $e(mr, hr, pr);
}
function br(e = typeof window > "u" ? "" : window.location.search) {
  const t = gr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function yr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ol() {
  const [e, t] = j(!1), n = Ee(() => {
    yr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Ee((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const vr = "_root_4e6qr_3", wr = "_keypad_4e6qr_10", kr = "_field_4e6qr_16", Nr = "_measure_4e6qr_31", xr = "_display_4e6qr_44", Er = "_input_4e6qr_45", Sr = "_fieldHasValue_4e6qr_70", $r = "_displayActive_4e6qr_74", Cr = "_displayError_4e6qr_79", Lr = "_inputInert_4e6qr_100", jr = "_caret_4e6qr_104", Br = "_caretError_4e6qr_123", Ir = "_describedBy_4e6qr_144", A = {
  root: vr,
  keypad: wr,
  field: kr,
  measure: Nr,
  display: xr,
  input: Er,
  fieldHasValue: Sr,
  displayActive: $r,
  displayError: Cr,
  inputInert: Lr,
  caret: jr,
  caretError: Br,
  describedBy: Ir
};
function Mr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ge = 2, Rr = 2;
function Dr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = l.measureText(h);
    return c - _.actualBoundingBoxLeft - Ge - Rr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Ge;
}
function Qe(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const rl = fe(function({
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
  const _ = br(), u = (i === "auto" ? _ : i) === "keypad", p = X(), y = S(null), g = S(null), x = S(null), [w, b] = j(!1), [$, P] = j(0), [F, Q] = j(null), k = sr(t), C = cr(t), M = !!r, W = Ee(
    (L) => {
      y.current = L, Qe(h, L), Qe(l, L);
    },
    [h, l]
  ), z = S(!1);
  B(() => {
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
  const R = Ee(() => {
    const L = y.current;
    if (!L) return;
    const V = Dr(L);
    P((re) => Math.abs(re - V) < 0.5 ? re : V);
  }, []);
  return B(() => {
    if (!w) return;
    const L = () => {
      document.activeElement === y.current && R();
    };
    return document.addEventListener("selectionchange", L), () => document.removeEventListener("selectionchange", L);
  }, [w, R]), _e(() => {
    w && R();
  }, [w, k, F, R]), _e(() => {
    const L = g.current, V = x.current;
    if (!L || !V) return;
    const re = () => {
      const ge = getComputedStyle(L), St = (parseFloat(ge.paddingLeft) || 0) + (parseFloat(ge.paddingRight) || 0), $t = L.clientWidth - St, Ct = Number(ge.getPropertyValue("--semantic-component-amount-font-size")) || Number(ge.getPropertyValue("--primitives-fontSize-4xl")), We = Mr(V.scrollWidth, $t, Ct);
      Q((qe) => qe === We ? qe : We);
    };
    re();
    const Oe = new ResizeObserver(re);
    return Oe.observe(L), () => Oe.disconnect();
  }, [k]), /* @__PURE__ */ N(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? ct.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ N(
          "span",
          {
            className: [A.field, C ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: x, className: A.measure, "aria-hidden": !0, children: k || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, C ? A.displayActive : "", M ? A.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: C ? k : "0"
                }
              ),
              /* @__PURE__ */ s(
                "input",
                {
                  ref: W,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [A.input, u ? A.inputInert : ""].filter(Boolean).join(" "),
                  value: k,
                  onChange: (L) => n(rr(L.target.value, k)),
                  "aria-label": o,
                  "aria-invalid": M || void 0,
                  "aria-describedby": M ? p : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    b(!0), R();
                  },
                  onBlur: () => b(!1)
                }
              ),
              w && !u ? /* @__PURE__ */ s(
                "span",
                {
                  className: [A.caret, M ? A.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        M ? /* @__PURE__ */ s("span", { id: p, className: A.describedBy, children: r }) : null
      ]
    }
  );
}), Tr = "_container_1w8ub_3", Fr = "_headerRow_1w8ub_10", Ar = "_stepName_1w8ub_16", Hr = "_stepCount_1w8ub_25", Or = "_progressBar_1w8ub_34", Wr = "_segment_1w8ub_40", qr = "_active_1w8ub_47", Pr = "_error_1w8ub_51", zr = "_confirmed_1w8ub_55", Z = {
  container: Tr,
  headerRow: Fr,
  stepName: Ar,
  stepCount: Hr,
  progressBar: Or,
  segment: Wr,
  active: qr,
  error: Pr,
  confirmed: zr
};
function Vr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ N("div", { className: Z.container, children: [
    /* @__PURE__ */ N("div", { className: Z.headerRow, children: [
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
const Zr = "_srOnly_1kuax_3", Ur = {
  srOnly: Zr
}, Xr = 220, Kr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Yr = "_shell_1blb6_3", Gr = "_shellSimple_1blb6_20", Qr = "_shellImmersive_1blb6_29", Jr = "_headerImmersive_1blb6_34", es = "_headerSideSlot_1blb6_42", ts = "_back_1blb6_43", ns = "_headerCenter_1blb6_44", os = "_close_1blb6_48", rs = "_contentImmersive_1blb6_54", ss = "_contentExit_1blb6_60", is = "_stepBodyEnter_1blb6_67", as = "_actionRowEnter_1blb6_68", ls = "_headerExit_1blb6_74", cs = "_header_1blb6_34", ds = "_headerSimple_1blb6_116", us = "_headerTitle_1blb6_138", _s = "_backIcon_1blb6_186", fs = "_headerNoSteps_1blb6_232", ms = "_logoSlot_1blb6_236", hs = "_logo_1blb6_236", ps = "_stepsWrap_1blb6_247", gs = "_content_1blb6_54", bs = "_contentSimple_1blb6_263", ys = "_stepShell_1blb6_282", vs = "_stepShellFollowup_1blb6_290", ws = "_stepShellExit_1blb6_294", E = {
  shell: Yr,
  shellSimple: Gr,
  shellImmersive: Qr,
  headerImmersive: Jr,
  headerSideSlot: es,
  back: ts,
  headerCenter: ns,
  close: os,
  contentImmersive: rs,
  contentExit: ss,
  stepBodyEnter: is,
  actionRowEnter: as,
  headerExit: ls,
  header: cs,
  headerSimple: ds,
  headerTitle: us,
  backIcon: _s,
  headerNoSteps: fs,
  logoSlot: ms,
  logo: hs,
  stepsWrap: ps,
  content: gs,
  contentSimple: bs,
  stepShell: ys,
  stepShellFollowup: vs,
  stepShellExit: ws
}, sl = E.actionRowEnter, il = E.stepBodyEnter;
function ks({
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
  const u = S(null), p = _ ?? u, y = a === "simple", g = l === "immersive", x = [
    E.header,
    (i || y) && E.headerNoSteps,
    y && E.headerSimple,
    g && E.headerImmersive,
    m && E.headerExit
  ].filter(Boolean).join(" "), w = [
    E.shell,
    y && E.shellSimple,
    g && E.shellImmersive
  ].filter(Boolean).join(" "), b = [
    E.content,
    y && E.contentSimple,
    g && E.contentImmersive,
    m && E.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ s(
    me,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? E.close : void 0,
      icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ N("div", { className: w, style: m ? Kr : void 0, children: [
    /* @__PURE__ */ s("header", { className: x, children: y ? /* @__PURE__ */ N(ue, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: E.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(so, { className: E.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: E.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: E.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? Ur.srOnly : E.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ N(ue, { children: [
      /* @__PURE__ */ s("div", { className: E.logoSlot, children: /* @__PURE__ */ s(Fn, { variant: "mark", tone: "auto", className: E.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: E.stepsWrap, children: /* @__PURE__ */ s(
        Vr,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      $
    ] }) }),
    /* @__PURE__ */ s("div", { className: b, children: f })
  ] });
}
function Ns() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function xs({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = S(t);
  o.current = t;
  const r = S(e), i = S(e), a = S("idle"), l = S(null), [c, d] = j(e), [m, h] = j(t), [_, f] = j("idle"), [u, p] = j(!1);
  function y(x) {
    r.current = x, i.current = x, a.current = "idle", d(x), h(o.current), f("idle");
  }
  _e(() => {
    if (n || Ns()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, Xr)));
  }, [e, n]), _e(() => {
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
let de = 0, xe = null;
function Es() {
  if (de += 1, de > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  xe = {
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
function Ss() {
  if (de = Math.max(0, de - 1), de > 0 || xe === null) return;
  const { body: e, documentElement: t } = document, n = xe;
  xe = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Le(e) {
  B(() => {
    if (e)
      return Es(), Ss;
  }, [e]);
}
const ne = [];
let Se = !1;
function ft(e) {
  if (e.key !== "Escape") return;
  const t = ne[ne.length - 1];
  t && (e.preventDefault(), t());
}
function $s() {
  Se || (Se = !0, document.addEventListener("keydown", ft));
}
function Cs() {
  ne.length === 0 && Se && (document.removeEventListener("keydown", ft), Se = !1);
}
function je(e, t = !0) {
  const n = S(e);
  n.current = e, B(() => {
    if (!t) return;
    const o = () => n.current();
    return ne.push(o), $s(), () => {
      const r = ne.indexOf(o);
      r >= 0 && ne.splice(r, 1), Cs();
    };
  }, [t]);
}
const Ls = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function js(e) {
  return Array.from(e.querySelectorAll(Ls)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Be(e, t = !0) {
  B(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = js(e.current);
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
const G = [];
let Bs = 0, Ae = 0;
const Te = /* @__PURE__ */ new Set();
function mt(e) {
  return Te.add(e), () => Te.delete(e);
}
function Je() {
  return Ae;
}
function ht() {
  Te.forEach((e) => e());
}
function pt() {
  const e = ++Bs;
  return G.push(e), Ae = G.length, ht(), e;
}
function gt(e) {
  const t = G.indexOf(e);
  t >= 0 && G.splice(t, 1), Ae = G.length, ht();
}
function Is() {
  return G[G.length - 1] ?? 0;
}
function al() {
  const e = pt();
  return () => gt(e);
}
function Ms(e) {
  const t = $e(mt, Is, () => 0), [n, o] = j(0);
  return B(() => {
    if (!e) return;
    const r = pt();
    return o(r), () => {
      gt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function He() {
  return $e(mt, Je, Je);
}
function Ie(e) {
  const t = S(null);
  B(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Rs = "_overlay_1erf4_3", Ds = "_overlaySkipEnter_1erf4_25", Ts = "_overlayExiting_1erf4_30", Fs = "_dialog_1erf4_43", be = {
  overlay: Rs,
  overlaySkipEnter: Ds,
  overlayExiting: Ts,
  dialog: Fs
};
function As({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = S(null), l = He(), c = l === 0;
  Le(!0), Ie(!0), je(n, !t), Be(a, c && !t), B(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    be.overlay,
    r && be.overlaySkipEnter,
    t && be.overlayExiting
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
        className: be.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Hs = "_root_r2z1w_4", Os = "_slot_r2z1w_11", Ws = "_rootStack_r2z1w_18", ye = {
  root: Hs,
  slot: Os,
  rootStack: Ws
};
function ve({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    cn,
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
function ll({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ye.root, o === "stack" && ye.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ N("footer", { className: r, children: [
    /* @__PURE__ */ s(ve, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(ve, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ N("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: ye.slot, children: /* @__PURE__ */ s(ve, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: ye.slot, children: /* @__PURE__ */ s(ve, { action: e, fallback: "primary" }) })
  ] });
}
const qs = "_stepColumn_1wf9x_4", Ps = "_stepColumnFill_1wf9x_13", et = {
  stepColumn: qs,
  stepColumnFill: Ps
};
function cl({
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
  const u = [et.stepColumn, _ && et.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(As, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    ks,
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
      children: c !== void 0 ? /* @__PURE__ */ s(xs, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const zs = "_scrim_1mg36_3", Vs = "_scrimExit_1mg36_13", Zs = "_panel_1mg36_17", Us = "_panelExit_1mg36_34", Xs = "_header_1mg36_38", Ks = "_title_1mg36_50", Ys = "_body_1mg36_64", K = {
  scrim: zs,
  scrimExit: Vs,
  panel: Zs,
  panelExit: Us,
  header: Xs,
  title: Ks,
  body: Ys
}, tt = 240;
function Gs() {
  return typeof window > "u" ? tt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : tt;
}
function dl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = S(null), [m, h] = j(e), [_, f] = j(!1), u = He(), p = u === 0;
  if (Le(e || _), Ie(m), je(t, m && !_), Be(d, m && p), B(() => {
    if (e) {
      h(!0), f(!1);
      return;
    }
    if (!m) return;
    const g = Gs();
    if (g === 0) {
      h(!1), f(!1);
      return;
    }
    f(!0);
    const x = window.setTimeout(() => {
      h(!1), f(!1);
    }, g);
    return () => window.clearTimeout(x);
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
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Qs = "_scrim_1uked_3", Js = "_scrimExit_1uked_17", ei = "_sheet_1uked_21", ti = "_sheetExit_1uked_42", ni = "_handleRow_1uked_46", oi = "_handle_1uked_46", ri = "_header_1uked_60", si = "_title_1uked_70", ii = "_body_1uked_84", U = {
  scrim: Qs,
  scrimExit: Js,
  sheet: ei,
  sheetExit: ti,
  handleRow: ni,
  handle: oi,
  header: ri,
  title: si,
  body: ii
}, nt = 320;
function ai() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function ul({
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
  const m = X(), h = S(null), [_, f] = j(e), [u, p] = j(!1), y = S(n);
  y.current = n;
  const g = He(), x = g === 0;
  if (Le(e || u), Ie(_), je(t, _ && !u), Be(h, _ && x), B(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = ai();
    if (b === 0) {
      f(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const $ = window.setTimeout(() => {
      f(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout($);
  }, [e, _]), B(() => {
    !_ || u || !e || !x || h.current?.focus({ preventScroll: !0 });
  }, [_, u, e, x]), !_) return null;
  const w = [U.sheet, a, u && U.sheetExit].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: [U.scrim, u && U.scrimExit].filter(Boolean).join(" "),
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
            className: w,
            tabIndex: -1,
            ref: h,
            onClick: (b) => b.stopPropagation(),
            children: [
              /* @__PURE__ */ s("div", { className: U.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: U.handle }) }),
              o ? /* @__PURE__ */ N("div", { className: [U.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: U.title, children: o }),
                i ? /* @__PURE__ */ s(
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const li = "_surface_1iaqz_1", ci = "_pass_1iaqz_13", di = "_hero_1iaqz_20", ui = "_featured_1iaqz_29", _i = "_subtle_1iaqz_34", fi = "_item_1iaqz_39", mi = "_subtlePanel_1iaqz_44", hi = "_itemPanel_1iaqz_48", le = {
  surface: li,
  pass: ci,
  hero: di,
  featured: ui,
  subtle: _i,
  item: fi,
  subtlePanel: mi,
  itemPanel: hi
};
function bt({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    le.surface,
    le[e],
    a && e === "subtle" && le.subtlePanel,
    a && e === "item" && le.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: le.pass, children: r }) });
}
const pi = "_row_at4c5_4", gi = "_interactive_at4c5_24", bi = "_copy_at4c5_28", yi = "_title_at4c5_36", vi = "_subtitle_at4c5_37", wi = "_trailing_at4c5_59", ki = "_wash_at4c5_65", Ni = "_panel_at4c5_69", Y = {
  row: pi,
  interactive: gi,
  copy: bi,
  title: yi,
  subtitle: vi,
  trailing: wi,
  wash: ki,
  panel: Ni
};
function _l({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  surface: r = "wash",
  onClick: i,
  href: a,
  className: l
}) {
  const c = a != null || i != null, d = [Y.row, c && Y.interactive, Y[r], l].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    bt,
    {
      as: a != null ? "a" : c ? "button" : "div",
      level: "subtle",
      surface: r,
      className: d,
      href: a,
      type: a == null && c ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ N("span", { className: Y.copy, children: [
          /* @__PURE__ */ s("span", { className: Y.title, children: t }),
          n != null ? /* @__PURE__ */ s("span", { className: Y.subtitle, children: n }) : null
        ] }),
        o != null ? /* @__PURE__ */ s("span", { className: Y.trailing, children: o }) : null
      ]
    }
  );
}
const xi = "_overlay_b9uek_4", Ei = "_dialog_b9uek_16", Si = "_header_b9uek_28", $i = "_title_b9uek_37", Ci = "_body_b9uek_48", Li = "_footer_b9uek_56", ee = {
  overlay: xi,
  dialog: Ei,
  header: Si,
  title: $i,
  body: Ci,
  footer: Li
};
function fl({
  open: e,
  onClose: t,
  title: n,
  dismissible: o = !0,
  children: r,
  footer: i
}) {
  const a = X(), l = S(null), c = Ms(e);
  return Le(e), Ie(e), je(o ? t : () => {
  }, e && c), Be(l, e && c), B(() => {
    !e || !c || l.current?.focus({ preventScroll: !0 });
  }, [e, c]), e ? Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: ee.overlay,
        role: "presentation",
        onClick: o ? t : void 0,
        children: /* @__PURE__ */ N(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": a,
            className: ee.dialog,
            tabIndex: -1,
            ref: l,
            onClick: (d) => d.stopPropagation(),
            children: [
              /* @__PURE__ */ N("div", { className: ee.header, children: [
                /* @__PURE__ */ s("h2", { id: a, className: ee.title, children: n }),
                o ? /* @__PURE__ */ s(
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ s("div", { className: ee.body, children: r }),
              i != null ? /* @__PURE__ */ s("div", { className: ee.footer, children: i }) : null
            ]
          }
        )
      }
    ),
    document.body
  ) : null;
}
const ji = "_btn_1t9ao_4", Bi = "_icon_1t9ao_35", Ii = "_text_1t9ao_47", Mi = "_loading_1t9ao_51", we = {
  btn: ji,
  icon: Bi,
  text: Ii,
  loading: Mi
};
function ml({
  label: e,
  icon: t,
  onClick: n,
  ariaLabel: o = "Wallet",
  disabled: r = !1,
  loading: i = !1,
  className: a
}) {
  return /* @__PURE__ */ N(
    "button",
    {
      type: "button",
      className: [we.btn, i && we.loading, a].filter(Boolean).join(" "),
      onClick: n,
      "aria-label": o,
      "aria-busy": i ? !0 : void 0,
      disabled: r,
      children: [
        /* @__PURE__ */ s("span", { className: we.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ s(Fe, { size: "sm", tone: "current" }) : t }),
        /* @__PURE__ */ s("span", { className: we.text, children: e })
      ]
    }
  );
}
const Ri = "_notice_1kjg4_1", Di = "_icon_1kjg4_13", Ti = "_info_1kjg4_25", Fi = "_warning_1kjg4_29", Ai = "_error_1kjg4_33", Hi = "_copy_1kjg4_37", Oi = "_title_1kjg4_46", Wi = "_action_1kjg4_50", te = {
  notice: Ri,
  icon: Di,
  info: Ti,
  warning: Fi,
  error: Ai,
  copy: Hi,
  title: Oi,
  action: Wi
}, qi = {
  info: bo,
  warning: po,
  error: mo
};
function hl({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = qi[e], a = e === "error", l = [te.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    bt,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [te.icon, te[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ N("span", { className: te.copy, children: [
          t ? /* @__PURE__ */ s(De, { as: "span", variant: "ui-body-sm", className: te.title, children: t }) : null,
          /* @__PURE__ */ s(De, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: te.action, children: o }) : null
      ]
    }
  );
}
function pl({ address: e, className: t }) {
  const n = ur(e);
  return /* @__PURE__ */ s(De, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const Pi = "_root_10lop_1", zi = "_group_10lop_15", ot = {
  root: Pi,
  group: zi
};
function gl({ value: e, className: t }) {
  const n = [ot.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: _r(e).map((o, r) => /* @__PURE__ */ s("span", { className: ot.group, children: o }, r)) });
}
const Vi = "_copy_in4cf_1", Zi = "_icon_in4cf_25", Ui = "_copied_in4cf_30", ke = {
  copy: Vi,
  icon: Zi,
  copied: Ui
}, Xi = 2e3;
function bl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = j(!1), a = S(null);
  B(() => () => {
    a.current && clearTimeout(a.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => i(!1), Xi);
  }
  const c = [ke.copy, r && ke.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(co, { className: ke.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(_o, { className: ke.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const pe = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, Ki = pe["balance-roll-start"], Yi = pe["balance-roll"], yt = pe["balance-stagger"], rt = pe["balance-fold"], Gi = pe["balance-settle"];
function Qi() {
  return Ki;
}
function vt() {
  return Yi;
}
const Ji = "_root_1ps7r_3", ea = "_digitColumn_1ps7r_13", ta = "_digitTrack_1ps7r_21", na = "_digitTrackRoll_1ps7r_28", oa = "_digitHidden_1ps7r_37", ra = "_digitVisible_1ps7r_41", sa = "_digitCell_1ps7r_46", ia = "_separator_1ps7r_53", aa = "_separatorVisible_1ps7r_61", la = "_paddingFold_1ps7r_70", ca = "_collapsed_1ps7r_75", H = {
  root: Ji,
  digitColumn: ea,
  digitTrack: ta,
  digitTrackRoll: na,
  digitHidden: oa,
  digitVisible: ra,
  digitCell: sa,
  separator: ia,
  separatorVisible: aa,
  paddingFold: la,
  collapsed: ca
}, wt = 1;
function st(e) {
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
function it(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function at(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function kt(e, t, n) {
  if (t !== "fromValue" || !n)
    return st(e).map((u, p, y) => {
      const g = y.slice(0, p).filter((x) => x.type === "digit").length;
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
  const o = it(n), r = it(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${at(r.intDigits)}.${"0".repeat(a)}` : at(r.intDigits), h = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return st(m).map((u) => {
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
function da(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - rt + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${rt}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function Nt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Gi;
}
function yl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = vt(),
  digitStaggerMs: r = yt
} = {}) {
  const i = kt(e, t, n).filter((a) => a.type === "digit");
  return Nt(i.length, o, r);
}
function ua(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + wt * 10 + n;
}
function _a() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function fa({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = ua(e, t), m = o ? d : c, h = o && d !== c;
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
          children: Array.from({ length: (wt + 2) * 10 }, (_, f) => /* @__PURE__ */ s("span", { className: H.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function vl({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = Qi(),
  rollDurationMs: l = vt(),
  digitStaggerMs: c = yt,
  onRollEnd: d
}) {
  const m = _a(), h = n && !m, [_, f] = j(!h || o === "fromValue"), [u, p] = j(!1), y = lt(
    () => kt(e, o, r),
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
    const b = i === 0 ? a : 0, $ = window.setTimeout(() => {
      f(!0), p(!0);
    }, b);
    return () => window.clearTimeout($);
  }, [h, o, a, i, e, r]);
  const g = S(d);
  B(() => {
    g.current = d;
  });
  const x = y.filter((b) => b.type === "digit").length;
  B(() => {
    if (!h) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      Nt(x, l, c)
    );
    return () => window.clearTimeout(b);
  }, [h, u, l, c, x]);
  const w = [H.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: y.map((b) => {
    const $ = da(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      fa,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: $
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, _ && H.separatorVisible, $?.className].filter(Boolean).join(" "),
        style: $?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: e });
}
const ma = "_glyph_8bioo_1", ha = {
  glyph: ma
};
function wl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    me,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: ha.glyph, children: n ? /* @__PURE__ */ s(ko, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(vo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const xt = fe(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ce("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ce(Bt, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return ce(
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
xt.displayName = "BaseIcon";
const pa = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = fe(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? ce(
        xt,
        { fallback: a, ...l, ref: c },
        Et(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Et(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? Et(i) : void 0;
    return ce(o, c, d);
  });
}
const ga = {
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
}, ba = pa("TokenUSDC", ga), ya = "_badge_qlmjk_1", va = "_md_qlmjk_10", wa = "_sm_qlmjk_15", ka = "_icon_qlmjk_20", Ne = {
  badge: ya,
  md: va,
  sm: wa,
  icon: ka
};
function kl({ size: e = "md", className: t }) {
  const n = [Ne.badge, e === "sm" ? Ne.sm : Ne.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(ba, { variant: "branded", className: Ne.icon }) });
}
const Na = "_tag_8jmbz_1", xa = "_dot_8jmbz_18", Ea = "_active_8jmbz_25", Sa = "_warning_8jmbz_26", $a = "_error_8jmbz_27", Ca = "_neutral_8jmbz_28", La = "_lavender_8jmbz_29", Re = {
  tag: Na,
  dot: xa,
  active: Ea,
  warning: Sa,
  error: $a,
  neutral: Ca,
  lavender: La
};
function Nl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ N("span", { className: [Re.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Re.dot, Re[t]].join(" ") }),
    e
  ] });
}
const ja = "_track_6g3ol_1", Ba = "_trackWash_6g3ol_11", Ia = "_trackPanel_6g3ol_15", Ma = "_trackSm_6g3ol_19", Ra = "_trackMd_6g3ol_24", Da = "_trackScroll_6g3ol_28", Ta = "_scroller_6g3ol_34", Fa = "_scrollerFadeEnd_6g3ol_45", Aa = "_scrollerFadeStart_6g3ol_46", Ha = "_scrollerFadeBoth_6g3ol_47", Oa = "_scrollRow_6g3ol_98", Wa = "_indicator_6g3ol_105", qa = "_indicatorScroll_6g3ol_117", Pa = "_tab_6g3ol_133", za = "_tabScroll_6g3ol_153", Va = "_tabSm_6g3ol_158", Za = "_tabMd_6g3ol_168", I = {
  track: ja,
  trackWash: Ba,
  trackPanel: Ia,
  trackSm: Ma,
  trackMd: Ra,
  trackScroll: Da,
  scroller: Ta,
  scrollerFadeEnd: Fa,
  scrollerFadeStart: Aa,
  scrollerFadeBoth: Ha,
  scrollRow: Oa,
  indicator: Wa,
  indicatorScroll: qa,
  tab: Pa,
  tabScroll: za,
  tabSm: Va,
  tabMd: Za
};
function xl({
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
  const d = S(null), m = S(null), h = S(null), _ = S([]), [f, u] = j({ left: 0, width: 0 }), [p, y] = j({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((k) => k.id === t)
  ), x = Math.max(e.length, 1), w = r === "scroll";
  _e(() => {
    if (!w) return;
    function k() {
      const R = _.current[g];
      R && u({ left: R.offsetLeft, width: R.offsetWidth });
    }
    function C() {
      const R = m.current;
      if (!R) return;
      const L = R.scrollWidth - R.clientWidth;
      y({
        start: R.scrollLeft > 1,
        end: L - R.scrollLeft > 1
      });
    }
    k(), C();
    const M = h.current, W = m.current;
    if (!M || !W || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      k(), C();
    });
    return z.observe(M), z.observe(W), W.addEventListener("scroll", C, { passive: !0 }), () => {
      z.disconnect(), W.removeEventListener("scroll", C);
    };
  }, [w, e, g, o]), B(() => {
    const k = d.current, C = _.current[g];
    !k || !C || k.contains(document.activeElement) && (C.focus(), w && C.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [w, g]);
  function b(k) {
    const C = e[k];
    C && n(C.id);
  }
  function $(k) {
    if (e.length !== 0) {
      if (k.key === "ArrowRight" || k.key === "ArrowDown") {
        k.preventDefault(), b((g + 1) % e.length);
        return;
      }
      if (k.key === "ArrowLeft" || k.key === "ArrowUp") {
        k.preventDefault(), b((g - 1 + e.length) % e.length);
        return;
      }
      if (k.key === "Home") {
        k.preventDefault(), b(0);
        return;
      }
      k.key === "End" && (k.preventDefault(), b(e.length - 1));
    }
  }
  const P = [
    I.track,
    i === "panel" ? I.trackPanel : I.trackWash,
    w ? I.trackScroll : o === "sm" ? I.trackSm : I.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", Q = e.map((k, C) => {
    const M = k.id === t, W = F ? `${a}-${k.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          _.current[C] = z;
        },
        type: "button",
        role: F ? "tab" : "radio",
        id: W ? `${W}-tab` : void 0,
        "data-selected": M ? "true" : void 0,
        "aria-selected": F ? M : void 0,
        "aria-checked": F ? void 0 : M,
        "aria-controls": W,
        tabIndex: M ? 0 : -1,
        className: [
          I.tab,
          o === "sm" ? I.tabSm : I.tabMd,
          w && I.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(k.id),
        children: k.label
      },
      k.id
    );
  });
  return /* @__PURE__ */ s(
    "div",
    {
      ref: d,
      className: P,
      role: F ? "tablist" : "radiogroup",
      "aria-label": l,
      onKeyDown: $,
      style: { "--segment-count": x },
      children: w ? /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: [
            I.scroller,
            p.start && p.end && I.scrollerFadeBoth,
            p.start && !p.end && I.scrollerFadeStart,
            !p.start && p.end && I.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ N("div", { ref: h, className: I.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [I.indicator, I.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${f.left}px)`,
                  width: f.width
                },
                "aria-hidden": !0
              }
            ),
            Q
          ] })
        }
      ) : /* @__PURE__ */ N(ue, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: I.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Q
      ] })
    }
  );
}
const El = ct.shake;
export {
  pl as Address,
  gl as AddressGroups,
  rl as AmountInput,
  Fn as ArmadaLogo,
  nt as BOTTOM_SHEET_EXIT_MS,
  ul as BottomSheet,
  cn as Button,
  Lo as ClearButton,
  bl as CopyButton,
  fl as Dialog,
  ll as FlowFooter,
  As as FlowModalOverlay,
  cl as FlowShell,
  me as IconButton,
  _l as ListRow,
  fr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  _t as MOBILE_LAYOUT_QUERY,
  ks as ModalShell,
  xs as ModalStepSwitch,
  hl as Notice,
  el as NumericKeypad,
  vl as RollingBalanceValue,
  tt as SIDE_PANEL_EXIT_MS,
  xl as SegmentedControl,
  dl as SidePanel,
  Fe as Spinner,
  Vr as Steps,
  bt as Surface,
  Nl as Tag,
  De as Text,
  Ja as TextArea,
  Qa as TextField,
  wl as ThemeToggle,
  kl as TokenBadge,
  Ga as Tooltip,
  ml as WalletButton,
  lr as applyKeypadBackspace,
  ar as applyKeypadDecimal,
  ir as applyKeypadDigit,
  tl as applyKeypadKey,
  ai as bottomSheetExitMs,
  sr as formatAmountInputDisplay,
  nl as formatHash,
  _r as groupAddress,
  cr as hasActiveAmount,
  El as incompleteCtaShakeClass,
  sl as modalActionRowEnter,
  il as modalStepBodyEnter,
  al as registerNestedDialog,
  yl as rollSettleMs,
  rr as sanitizeAmountEdit,
  oe as sanitizeAmountInput,
  ur as shortAddress,
  Gs as sidePanelExitMs,
  dr as splitAddressForDisplay,
  br as useAmountEntryMode,
  Le as useBodyScrollLock,
  je as useEscapeKey,
  Be as useFocusTrap,
  gr as useMobileLayout,
  He as useNestedDialogCount,
  ol as useNudgeShake,
  Ms as useRegisterNestedDialog,
  Ie as useRestoreFocus
};
