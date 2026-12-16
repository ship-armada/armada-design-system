import { jsx as s, jsxs as k, Fragment as _e } from "react/jsx-runtime";
import * as y from "react";
import { useMemo as lt, createContext as Bt, useContext as It, forwardRef as he, useId as z, useSyncExternalStore as Le, useRef as C, useState as L, useEffect as j, isValidElement as Rt, cloneElement as Mt, useCallback as Ce, useLayoutEffect as me, createElement as ue, Fragment as Dt } from "react";
import { useFloating as Tt, autoUpdate as Ft, offset as At, flip as Ht, shift as Ot } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const Wt = "_shake_1hdv3_2", ct = {
  shake: Wt
}, qt = "_spinner_1ijdj_3", Pt = "_ring_1ijdj_10", Vt = "_md_1ijdj_14", zt = "_sm_1ijdj_24", Zt = "_lavender_1ijdj_34", Ut = "_current_1ijdj_38", Xt = "_tick_1ijdj_42", Kt = "_tickSweep_1ijdj_1", ee = {
  spinner: qt,
  ring: Pt,
  md: Vt,
  sm: zt,
  lavender: Zt,
  current: Ut,
  tick: Xt,
  tickSweep: Kt,
  static: "_static_1ijdj_92"
}, Yt = { sm: 12, md: 24 };
function dt({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Yt[e], r = lt(() => Array.from({ length: o }, (i, l) => l), [o]), a = [ee.spinner, ee[e], ee[t], n === "static" ? ee.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: a,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: ee.ring, children: r.map((i) => /* @__PURE__ */ s("span", { className: ee.tick, style: { "--i": i } }, i)) })
    }
  );
}
const ut = Bt("wash");
function J() {
  return It(ut);
}
function Ae({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ s(ut.Provider, { value: e, children: t });
}
const Gt = "_btn_sjdk7_4", Qt = "_sm_sjdk7_28", Jt = "_md_sjdk7_35", en = "_lg_sjdk7_42", tn = "_leading_sjdk7_49", nn = "_trailing_sjdk7_52", on = "_icon_sjdk7_56", rn = "_primary_sjdk7_80", sn = "_hero_sjdk7_85", an = "_secondary_sjdk7_95", ln = "_panel_sjdk7_100", cn = "_ghost_sjdk7_105", dn = "_loading_sjdk7_110", un = "_notReady_sjdk7_115", fn = "_disabled_sjdk7_120", V = {
  btn: Gt,
  sm: Qt,
  md: Jt,
  lg: en,
  leading: tn,
  trailing: nn,
  icon: on,
  primary: rn,
  hero: sn,
  secondary: an,
  panel: ln,
  ghost: cn,
  loading: dn,
  notReady: un,
  disabled: fn
};
function _n({
  variant: e = "primary",
  size: t = "md",
  surface: n,
  label: o,
  leadingIcon: r,
  trailingIcon: a,
  loading: i = !1,
  disabled: l = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: m,
  target: p,
  rel: h,
  onClick: f,
  type: u = "button",
  className: _
}) {
  const v = J(), b = n ?? v, w = a != null || i, x = c && !l, g = [
    V.btn,
    V[e],
    V[t],
    b === "panel" && V.panel,
    r != null && V.leading,
    w && V.trailing,
    i && V.loading,
    l && V.disabled,
    x && !i && V.notReady,
    _ ?? ""
  ].filter(Boolean).join(" "), $ = (T) => {
    if (i || l) {
      T.preventDefault();
      return;
    }
    if (c) {
      T.preventDefault(), d?.();
      return;
    }
    f?.();
  }, D = /* @__PURE__ */ k(_e, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: V.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    w ? /* @__PURE__ */ s("span", { className: V.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ s(dt, { size: "sm", tone: "current" }) : a }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: g,
      href: l ? void 0 : m,
      target: p,
      rel: h,
      "aria-disabled": l || x ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: $,
      children: D
    }
  ) : /* @__PURE__ */ s(
    "button",
    {
      type: u,
      className: g,
      disabled: l,
      "aria-disabled": x ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: $,
      children: D
    }
  );
}
const mn = "_button_2bqdl_4", hn = "_circle_2bqdl_22", pn = "_sm_2bqdl_36", gn = "_md_2bqdl_52", yn = "_lg_2bqdl_57", vn = "_icon_2bqdl_62", bn = "_label_2bqdl_87", wn = "_primary_2bqdl_91", kn = "_hero_2bqdl_96", xn = "_secondary_2bqdl_106", Nn = "_panel_2bqdl_111", En = "_ghost_2bqdl_116", Sn = "_loading_2bqdl_121", Cn = "_notReady_2bqdl_126", $n = "_disabled_2bqdl_131", U = {
  button: mn,
  circle: hn,
  sm: pn,
  md: gn,
  lg: yn,
  icon: vn,
  label: bn,
  primary: wn,
  hero: kn,
  secondary: xn,
  panel: Nn,
  ghost: En,
  loading: Sn,
  notReady: Cn,
  disabled: $n
}, pe = he(function({
  variant: t = "primary",
  size: n = "md",
  surface: o,
  icon: r,
  label: a,
  "aria-label": i,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: p,
  type: h = "button",
  className: f
}, u) {
  const _ = J(), v = o ?? _, b = d && !c, w = [
    U.button,
    U[t],
    U[n],
    v === "panel" && U.panel,
    l && U.loading,
    c && U.disabled,
    b && !l && U.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: u,
      type: h,
      className: w,
      onClick: (g) => {
        if (l || c) {
          g.preventDefault();
          return;
        }
        if (d) {
          g.preventDefault(), m?.();
          return;
        }
        p?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": b ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: U.circle, children: /* @__PURE__ */ s("span", { className: U.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(dt, { size: "sm", tone: "current" }) : r }) }),
        a !== void 0 ? /* @__PURE__ */ s("span", { className: `${U.label} armada-text-ui-label-md`, children: a }) : null
      ]
    }
  );
});
function Ln(e) {
  return `armada-text-${e}`;
}
const jn = "_root_14vmn_3", Bn = "_primary_14vmn_7", In = "_secondary_14vmn_11", Rn = "_muted_14vmn_15", Pe = {
  root: jn,
  primary: Bn,
  secondary: In,
  muted: Rn
};
function re({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const a = [Ln(e), Pe.root, Pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: a, ...r });
}
const Mn = "_gem_11k5t_3", Dn = "_deep_11k5t_10", Tn = "_current_11k5t_17", Fn = "_auto_11k5t_24", An = "_wordmark_11k5t_31", Ve = {
  gem: Mn,
  deep: Dn,
  current: Tn,
  auto: Fn,
  wordmark: An
}, Hn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], On = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Wn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const a = `${z().replace(/:/g, "")}-sunrise`, i = `url(#${a})`, l = [Ve[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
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
        Hn.map((d) => /* @__PURE__ */ s("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: On, className: Ve.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ k("linearGradient", { id: a, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ft = "(hover: hover) and (pointer: fine)";
function qn(e) {
  const t = window.matchMedia(ft);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Pn() {
  return window.matchMedia(ft).matches;
}
function Vn() {
  return !0;
}
function zn() {
  return Le(qn, Pn, Vn);
}
const Zn = "_wrapper_g3fmr_4", Un = "_tooltip_g3fmr_10", Xn = "_enter_g3fmr_30", Kn = "_centered_g3fmr_47", Yn = "_centeredText_g3fmr_58", Gn = "_rich_g3fmr_69", Qn = "_title_g3fmr_77", Jn = "_description_g3fmr_85", eo = "_bulletList_g3fmr_94", to = "_bulletItem_g3fmr_103", no = "_bulletDot_g3fmr_109", oo = "_bulletText_g3fmr_118", ro = "_action_g3fmr_126", so = "_actionText_g3fmr_142", ao = "_tail_g3fmr_154", H = {
  wrapper: Zn,
  tooltip: Un,
  enter: Xn,
  centered: Kn,
  centeredText: Yn,
  rich: Gn,
  title: Qn,
  description: Jn,
  bulletList: eo,
  bulletItem: to,
  bulletDot: no,
  bulletText: oo,
  action: ro,
  actionText: so,
  tail: ao
}, De = 8;
function nl(e) {
  const t = z(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, a = e.open !== void 0, i = zn(), [l, c] = L(!1), d = a ? !!e.open : l, m = () => c(!0), p = () => c(!1), { refs: h, floatingStyles: f, isPositioned: u, placement: _ } = Tt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [At(De), Ht({ padding: De }), Ot({ padding: De })],
    whileElementsMounted: Ft
  });
  j(() => {
    if (a || i || !d) return;
    function x(g) {
      const $ = n.current;
      $ && (g.target instanceof Node && $.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", x), () => document.removeEventListener("pointerdown", x);
  }, [a, i, d]);
  const [v, b = "center"] = _.split("-"), w = (x) => {
    x.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: [H.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !a && i ? m : void 0,
      onMouseLeave: !a && i ? p : void 0,
      onClick: !a && !i ? () => c((x) => !x) : void 0,
      onFocus: !a && i && !o ? m : void 0,
      onBlur: !a && i && !o ? p : void 0,
      onFocusCapture: !a && i && o ? m : void 0,
      onBlurCapture: !a && i && o ? p : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (x) => {
        n.current = x;
        const g = x?.querySelector("[data-tooltip-anchor]");
        h.setReference(g ?? x);
      },
      children: [
        io(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ k(
          "div",
          {
            id: t,
            ref: h.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
            className: [
              H.tooltip,
              H.tail,
              u && H.enter,
              e.variant === "centered" && H.centered,
              e.variant === "rich" && H.rich,
              e.variant === "action" && H.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": v,
            "data-align": b,
            children: [
              e.variant === "centered" && /* @__PURE__ */ s("p", { className: H.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ s("p", { className: H.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(_e, { children: [
                /* @__PURE__ */ s("p", { className: H.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: H.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: H.bulletList, children: e.bullets.map((x, g) => /* @__PURE__ */ k("li", { className: H.bulletItem, children: [
                  /* @__PURE__ */ s("span", { className: H.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ s("span", { className: H.bulletText, children: x })
                ] }, g)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function io(e, t) {
  if (!Rt(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Mt(n, { "aria-describedby": o || void 0 });
}
function lo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const co = /* @__PURE__ */ y.forwardRef(lo);
function uo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const fo = /* @__PURE__ */ y.forwardRef(uo);
function _o({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m4.5 12.75 6 6 9-13.5"
  }));
}
const mo = /* @__PURE__ */ y.forwardRef(_o);
function ho({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m8.25 4.5 7.5 7.5-7.5 7.5"
  }));
}
const po = /* @__PURE__ */ y.forwardRef(ho);
function go({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
  }));
}
const yo = /* @__PURE__ */ y.forwardRef(go);
function vo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const bo = /* @__PURE__ */ y.forwardRef(vo);
function wo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const ko = /* @__PURE__ */ y.forwardRef(wo);
function xo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const No = /* @__PURE__ */ y.forwardRef(xo);
function Eo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const So = /* @__PURE__ */ y.forwardRef(Eo);
function Co({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const $o = /* @__PURE__ */ y.forwardRef(Co);
function Lo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ y.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ y.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ y.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ge = /* @__PURE__ */ y.forwardRef(Lo), jo = "_clear_1qww1_3", Bo = "_hidden_1qww1_22", Io = "_wash_1qww1_28", Ro = "_panel_1qww1_33", Mo = "_icon_1qww1_48", ie = {
  clear: jo,
  hidden: Bo,
  wash: Io,
  panel: Ro,
  icon: Mo
};
function Do({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: r,
  onClick: a,
  className: i,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ s(
    "button",
    {
      ...c,
      type: "button",
      className: [
        ie.clear,
        e === "panel" ? ie.panel : ie.wash,
        n ? ie.hidden : "",
        i
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || l,
      onMouseDown: (d) => {
        d.preventDefault(), r?.(d);
      },
      onClick: (d) => {
        o?.(), a?.(d);
      },
      children: /* @__PURE__ */ s(ge, { className: ie.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const To = "_root_xeewa_4", Fo = "_field_xeewa_12", Ao = "_input_xeewa_37", Ho = "_slot_xeewa_44", Oo = "_label_xeewa_45", Wo = "_labelled_xeewa_51", qo = "_sizeMd_xeewa_55", Po = "_sizeLg_xeewa_60", Vo = "_insetEnd_xeewa_67", zo = "_surfaceWash_xeewa_79", Zo = "_surfacePanel_xeewa_83", Uo = "_inputUi_xeewa_124", Xo = "_inputMono_xeewa_131", Ko = "_control_xeewa_171", Yo = "_floating_xeewa_192", F = {
  root: To,
  field: Fo,
  input: Ao,
  slot: Ho,
  label: Oo,
  labelled: Wo,
  sizeMd: qo,
  sizeLg: Po,
  insetEnd: Vo,
  surfaceWash: zo,
  surfacePanel: Zo,
  inputUi: Uo,
  inputMono: Xo,
  control: Ko,
  floating: Yo
}, Go = {
  wash: F.surfaceWash,
  panel: F.surfacePanel
}, ol = he(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: a,
  clearable: i = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  hint: d,
  className: m,
  id: p,
  type: h = "text",
  value: f,
  defaultValue: u,
  label: _,
  onInput: v,
  disabled: b,
  "aria-label": w,
  "aria-describedby": x,
  ...g
}, $) {
  const D = J(), T = n ?? D, ae = z(), P = z(), W = p ?? (_ ? ae : void 0), Z = [x, d != null && d !== "" ? P : void 0].filter(Boolean).join(" ") || void 0, N = String(f ?? "").length > 0, [B, A] = L(
    () => String(u ?? "").length > 0
  ), E = f !== void 0 ? N : B, I = /* @__PURE__ */ s(
    "input",
    {
      ...g,
      ref: $,
      id: W,
      type: h,
      value: f,
      defaultValue: u,
      disabled: b,
      "aria-label": _ ? void 0 : w,
      "aria-describedby": Z,
      onInput: (R) => {
        f === void 0 && A(R.currentTarget.value.length > 0), v?.(R);
      },
      className: [F.input, o === "mono" ? F.inputMono : F.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k("span", { className: [F.root, m].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ k(
      "span",
      {
        className: [
          F.field,
          t === "lg" ? F.sizeLg : F.sizeMd,
          Go[T],
          _ ? F.labelled : "",
          _ && E ? F.floating : "",
          i && !b || a ? F.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ s("span", { className: F.slot, "aria-hidden": !0, children: r }) : null,
          _ ? /* @__PURE__ */ k("span", { className: F.control, children: [
            I,
            /* @__PURE__ */ s("label", { className: F.label, htmlFor: W, children: _ })
          ] }) : I,
          i && !b ? /* @__PURE__ */ s(Do, { surface: T, label: l, hidden: !N, onClear: c }) : null,
          a ? /* @__PURE__ */ s("span", { className: F.slot, "aria-hidden": !0, children: a }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ s(re, { id: P, as: "p", variant: "ui-label-sm", tone: "secondary", children: d }) : null
  ] });
}), Qo = "_root_k3c5z_3", Jo = "_input_k3c5z_10", er = "_surfaceWash_k3c5z_27", tr = "_surfacePanel_k3c5z_31", nr = "_count_k3c5z_71", le = {
  root: Qo,
  input: Jo,
  surfaceWash: er,
  surfacePanel: tr,
  count: nr
};
function rl({
  surface: e,
  showCount: t = !1,
  hint: n,
  className: o,
  id: r,
  maxLength: a,
  value: i,
  "aria-describedby": l,
  ...c
}) {
  const d = J(), m = e ?? d, p = z(), h = r ?? p, f = z(), u = z(), _ = String(i ?? "").length, v = t && a != null, b = n != null && n !== "", w = [l, b ? u : void 0, v ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [le.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...c,
        id: h,
        value: i,
        maxLength: a,
        "aria-describedby": w,
        className: [le.input, m === "panel" ? le.surfacePanel : le.surfaceWash].join(" ")
      }
    ),
    b ? /* @__PURE__ */ s(re, { id: u, as: "p", variant: "ui-label-sm", tone: "secondary", children: n }) : null,
    v ? /* @__PURE__ */ k("p", { id: f, className: le.count, children: [
      _,
      "/",
      a
    ] }) : null
  ] });
}
const or = "_root_dxxim_3", rr = "_rootFullWidth_dxxim_13", sr = "_key_dxxim_17", ar = "_keyBackspace_dxxim_54", ir = "_backspaceIcon_dxxim_58", ce = {
  root: or,
  rootFullWidth: rr,
  key: sr,
  keyBackspace: ar,
  backspaceIcon: ir
}, lr = [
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
function sl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ce.root, n && ce.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: lr.map((r) => {
    const a = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [ce.key, a && ce.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": a ? "Delete" : r === "." ? "Decimal point" : r,
        children: a ? /* @__PURE__ */ s(fo, { className: ce.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function se(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, r = 0;
  for (const a of t) {
    if (a >= "0" && a <= "9") {
      if (o) {
        if (r >= 6) continue;
        r += 1;
      }
      n += a;
      continue;
    }
    a === "." && !o && (o = !0, n += a);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function cr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function dr(e, t) {
  const n = cr(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const a = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return a === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function ur(e, t) {
  return se(dr(e, t));
}
function fr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function _r(e, t) {
  return /^\d$/.test(t) ? se(`${e}${t}`) : se(e);
}
function mr(e) {
  return e ? e.includes(".") ? se(e) : se(`${e}.`) : "0.";
}
function hr(e) {
  return e ? se(e.slice(0, -1)) : "";
}
function al(e, t) {
  return t === "backspace" ? hr(e) : t === "." ? mr(e) : _r(e, t);
}
function pr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const _t = "…", ze = 8, Ze = 4, Ue = 4, Xe = 4, Ke = 6, Ye = 6;
function gr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= ze + Ze + 3 ? null : { prefix: "", head: t.slice(0, ze), tail: t.slice(-Ze) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ue + Xe ? null : { prefix: "0x", head: n.slice(0, Ue), tail: n.slice(-Xe) };
  }
  return null;
}
function yr(e) {
  const t = gr(e);
  return t ? `${t.prefix}${t.head}${_t}${t.tail}` : e;
}
function vr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function il(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${_t}${t.slice(-Ye)}`;
}
const br = 479, mt = `(max-width: ${br}px)`;
function wr(e) {
  const t = window.matchMedia(mt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function kr() {
  return window.matchMedia(mt).matches;
}
function xr() {
  return !1;
}
function Nr() {
  return Le(wr, kr, xr);
}
function Er(e = typeof window > "u" ? "" : window.location.search) {
  const t = Nr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Sr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ll() {
  const [e, t] = L(!1), n = Ce(() => {
    Sr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Ce((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Cr = "_root_18koq_3", $r = "_keypad_18koq_10", Lr = "_field_18koq_16", jr = "_measure_18koq_31", Br = "_display_18koq_44", Ir = "_input_18koq_45", Rr = "_fieldHasValue_18koq_70", Mr = "_displayActive_18koq_74", Dr = "_displayError_18koq_79", Tr = "_inputInert_18koq_100", Fr = "_caret_18koq_104", Ar = "_caretError_18koq_123", Hr = "_describedBy_18koq_144", O = {
  root: Cr,
  keypad: $r,
  field: Lr,
  measure: jr,
  display: Br,
  input: Ir,
  fieldHasValue: Rr,
  displayActive: Mr,
  displayError: Dr,
  inputInert: Tr,
  caret: Fr,
  caretError: Ar,
  describedBy: Hr
};
function Or(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ge = 2, Wr = 2;
function qr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), a = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -a;
  if (!n) {
    const p = e.value.slice(t) || "0", h = l.measureText(p);
    return c - h.actualBoundingBoxLeft - Ge - Wr;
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
const cl = he(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: a = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, p) {
  const h = Er(), u = (a === "auto" ? h : a) === "keypad", _ = z(), v = C(null), b = C(null), w = C(null), [x, g] = L(!1), [$, D] = L(0), [T, ae] = L(null), P = fr(t), W = pr(t), Z = !!r, N = Ce(
    (E) => {
      v.current = E, Qe(p, E), Qe(l, E);
    },
    [p, l]
  ), B = C(!1);
  j(() => {
    if (B.current) return;
    if (!i || u) {
      B.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      B.current = !0;
      const I = v.current;
      I?.focus({ preventScroll: !0 }), I && document.activeElement === I && g(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [i, u]);
  const A = Ce(() => {
    const E = v.current;
    if (!E) return;
    const I = qr(E);
    D((R) => Math.abs(R - I) < 0.5 ? R : I);
  }, []);
  return j(() => {
    if (!x) return;
    const E = () => {
      document.activeElement === v.current && A();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [x, A]), me(() => {
    x && A();
  }, [x, P, T, A]), me(() => {
    const E = b.current, I = w.current;
    if (!E || !I) return;
    const R = () => {
      const be = getComputedStyle(E), $t = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), Lt = E.clientWidth - $t, jt = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), We = Or(I.scrollWidth, Lt, jt);
      ae((qe) => qe === We ? qe : We);
    };
    R();
    const ve = new ResizeObserver(R);
    return ve.observe(E), () => ve.disconnect();
  }, [P]), /* @__PURE__ */ k(
    "div",
    {
      ref: b,
      className: [O.root, u ? O.keypad : "", c ? ct.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [O.field, W ? O.fieldHasValue : ""].filter(Boolean).join(" "),
            style: T === null ? void 0 : { "--amount-font-size": String(T) },
            children: [
              /* @__PURE__ */ s("span", { ref: w, className: O.measure, "aria-hidden": !0, children: P || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [O.display, W ? O.displayActive : "", Z ? O.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? P : "0"
                }
              ),
              /* @__PURE__ */ s(
                "input",
                {
                  ref: N,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [O.input, u ? O.inputInert : ""].filter(Boolean).join(" "),
                  value: P,
                  onChange: (E) => n(ur(E.target.value, P)),
                  "aria-label": o,
                  "aria-invalid": Z || void 0,
                  "aria-describedby": Z ? _ : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    g(!0), A();
                  },
                  onBlur: () => g(!1)
                }
              ),
              x && !u ? /* @__PURE__ */ s(
                "span",
                {
                  className: [O.caret, Z ? O.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        Z ? /* @__PURE__ */ s("span", { id: _, className: O.describedBy, children: r }) : null
      ]
    }
  );
}), Pr = "_container_1w8ub_3", Vr = "_headerRow_1w8ub_10", zr = "_stepName_1w8ub_16", Zr = "_stepCount_1w8ub_25", Ur = "_progressBar_1w8ub_34", Xr = "_segment_1w8ub_40", Kr = "_active_1w8ub_47", Yr = "_error_1w8ub_51", Gr = "_confirmed_1w8ub_55", X = {
  container: Pr,
  headerRow: Vr,
  stepName: zr,
  stepCount: Zr,
  progressBar: Ur,
  segment: Xr,
  active: Kr,
  error: Yr,
  confirmed: Gr
};
function Qr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const a = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ k("div", { className: X.container, children: [
    /* @__PURE__ */ k("div", { className: X.headerRow, children: [
      /* @__PURE__ */ s("span", { className: X.stepName, children: a }),
      r ? null : /* @__PURE__ */ s("span", { className: X.stepCount, children: i })
    ] }),
    /* @__PURE__ */ s("div", { className: X.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        X.segment,
        n === "confirmed" && X.confirmed,
        n === "error" && d && X.error,
        n === "default" && d && X.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: m }, c);
    }) })
  ] });
}
const Jr = "_srOnly_1kuax_3", es = {
  srOnly: Jr
}, ts = 220, ns = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, os = "_shell_fyeea_3", rs = "_shellSimple_fyeea_20", ss = "_shellImmersive_fyeea_29", as = "_headerImmersive_fyeea_34", is = "_headerSideSlot_fyeea_42", ls = "_back_fyeea_43", cs = "_headerCenter_fyeea_44", ds = "_close_fyeea_48", us = "_contentImmersive_fyeea_54", fs = "_contentExit_fyeea_60", _s = "_stepBodyEnter_fyeea_67", ms = "_actionRowEnter_fyeea_68", hs = "_headerExit_fyeea_74", ps = "_header_fyeea_34", gs = "_headerSimple_fyeea_116", ys = "_headerTitle_fyeea_138", vs = "_backIcon_fyeea_186", bs = "_headerNoSteps_fyeea_232", ws = "_logoSlot_fyeea_236", ks = "_logo_fyeea_236", xs = "_stepsWrap_fyeea_247", Ns = "_content_fyeea_54", Es = "_contentSimple_fyeea_263", Ss = "_stepShell_fyeea_282", Cs = "_stepShellFollowup_fyeea_290", $s = "_stepShellExit_fyeea_294", S = {
  shell: os,
  shellSimple: rs,
  shellImmersive: ss,
  headerImmersive: as,
  headerSideSlot: is,
  back: ls,
  headerCenter: cs,
  close: ds,
  contentImmersive: us,
  contentExit: fs,
  stepBodyEnter: _s,
  actionRowEnter: ms,
  headerExit: hs,
  header: ps,
  headerSimple: gs,
  headerTitle: ys,
  backIcon: vs,
  headerNoSteps: bs,
  logoSlot: ws,
  logo: ks,
  stepsWrap: xs,
  content: Ns,
  contentSimple: Es,
  stepShell: Ss,
  stepShellFollowup: Cs,
  stepShellExit: $s
}, dl = S.actionRowEnter, ul = S.stepBodyEnter;
function Ls({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: r = !1,
  hideSteps: a = !1,
  chrome: i = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: p,
  closeButtonRef: h,
  children: f
}) {
  const u = C(null), _ = h ?? u, v = i === "simple", b = l === "immersive", w = [
    S.header,
    (a || v) && S.headerNoSteps,
    v && S.headerSimple,
    b && S.headerImmersive,
    m && S.headerExit
  ].filter(Boolean).join(" "), x = [
    S.shell,
    v && S.shellSimple,
    b && S.shellImmersive
  ].filter(Boolean).join(" "), g = [
    S.content,
    v && S.contentSimple,
    b && S.contentImmersive,
    m && S.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ s(
    pe,
    {
      ref: _,
      variant: b ? "secondary" : "ghost",
      size: "sm",
      className: b ? S.close : void 0,
      icon: /* @__PURE__ */ s(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: p
    }
  );
  return /* @__PURE__ */ k("div", { className: x, style: m ? ns : void 0, children: [
    /* @__PURE__ */ s("header", { className: w, children: v ? /* @__PURE__ */ k(_e, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(co, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: b ? es.srOnly : S.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ k(_e, { children: [
      /* @__PURE__ */ s("div", { className: S.logoSlot, children: /* @__PURE__ */ s(Wn, { variant: "mark", tone: "auto", className: S.logo }) }),
      a ? null : /* @__PURE__ */ s("div", { className: S.stepsWrap, children: /* @__PURE__ */ s(
        Qr,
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
    /* @__PURE__ */ s("div", { className: g, children: f })
  ] });
}
function js() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Bs({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), a = C(e), i = C("idle"), l = C(null), [c, d] = L(e), [m, p] = L(t), [h, f] = L("idle"), [u, _] = L(!1);
  function v(w) {
    r.current = w, a.current = w, i.current = "idle", d(w), p(o.current), f("idle");
  }
  me(() => {
    if (n || js()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && _(!0), v(e);
      return;
    }
    e !== r.current && (a.current = e, i.current !== "exit" && (i.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, _(!0), v(a.current);
    }, ts)));
  }, [e, n]), me(() => {
    h === "idle" && e === c && p(t);
  }, [t, h, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const b = [
    S.stepShell,
    h === "exit" ? S.stepShellExit : "",
    u && h !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "div",
    {
      className: b,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: m
    }
  );
}
let fe = 0, Se = null;
function Is() {
  if (fe += 1, fe > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  Se = {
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
function Rs() {
  if (fe = Math.max(0, fe - 1), fe > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Be(e) {
  j(() => {
    if (e)
      return Is(), Rs;
  }, [e]);
}
const oe = [];
let $e = !1;
function ht(e) {
  if (e.key !== "Escape") return;
  const t = oe[oe.length - 1];
  t && (e.preventDefault(), t());
}
function Ms() {
  $e || ($e = !0, document.addEventListener("keydown", ht));
}
function Ds() {
  oe.length === 0 && $e && (document.removeEventListener("keydown", ht), $e = !1);
}
function Ie(e, t = !0) {
  const n = C(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return oe.push(o), Ms(), () => {
      const r = oe.indexOf(o);
      r >= 0 && oe.splice(r, 1), Ds();
    };
  }, [t]);
}
const Ts = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Fs(e) {
  return Array.from(e.querySelectorAll(Ts)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Re(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const a = Fs(e.current);
      if (a.length === 0) {
        r.preventDefault();
        return;
      }
      const i = a[0], l = a[a.length - 1], c = document.activeElement, d = c === e.current;
      if (r.shiftKey) {
        (d || c === i || !e.current.contains(c)) && (r.preventDefault(), l?.focus());
        return;
      }
      (d || c === l) && (r.preventDefault(), i?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
const Q = [];
let As = 0, He = 0;
const Fe = /* @__PURE__ */ new Set();
function pt(e) {
  return Fe.add(e), () => Fe.delete(e);
}
function Je() {
  return He;
}
function gt() {
  Fe.forEach((e) => e());
}
function yt() {
  const e = ++As;
  return Q.push(e), He = Q.length, gt(), e;
}
function vt(e) {
  const t = Q.indexOf(e);
  t >= 0 && Q.splice(t, 1), He = Q.length, gt();
}
function Hs() {
  return Q[Q.length - 1] ?? 0;
}
function fl() {
  const e = yt();
  return () => vt(e);
}
function Os(e) {
  const t = Le(pt, Hs, () => 0), [n, o] = L(0);
  return j(() => {
    if (!e) return;
    const r = yt();
    return o(r), () => {
      vt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function Oe() {
  return Le(pt, Je, Je);
}
function Me(e) {
  const t = C(null);
  j(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ws = "_overlay_16axk_3", qs = "_overlaySkipEnter_16axk_25", Ps = "_overlayExiting_16axk_30", Vs = "_dialog_16axk_43", we = {
  overlay: Ws,
  overlaySkipEnter: qs,
  overlayExiting: Ps,
  dialog: Vs
};
function zs({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: a
}) {
  const i = C(null), l = Oe(), c = l === 0;
  Be(!0), Me(!0), Ie(n, !t), Re(i, c && !t), j(() => {
    if (t || !c) return;
    (o?.current ?? i.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    we.overlay,
    r && we.overlaySkipEnter,
    t && we.overlayExiting
  ].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: we.dialog,
        tabIndex: -1,
        children: a
      }
    ) }),
    document.body
  );
}
const Zs = "_root_r2z1w_4", Us = "_slot_r2z1w_11", Xs = "_rootStack_r2z1w_18", ke = {
  root: Zs,
  slot: Us,
  rootStack: Xs
};
function xe({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    _n,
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
function _l({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ke.root, o === "stack" && ke.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: r, children: [
    /* @__PURE__ */ s(xe, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(xe, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: ke.slot, children: /* @__PURE__ */ s(xe, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: ke.slot, children: /* @__PURE__ */ s(xe, { action: e, fallback: "primary" }) })
  ] });
}
const Ks = "_stepColumn_1wf9x_4", Ys = "_stepColumnFill_1wf9x_13", et = {
  stepColumn: Ks,
  stepColumnFill: Ys
};
function ml({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: r,
  status: a = "default",
  hideSteps: i = !1,
  exiting: l = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: m,
  onBack: p,
  fill: h = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [et.stepColumn, h && et.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(zs, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    Ls,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: a,
      hideSteps: i,
      exiting: l,
      chrome: d,
      headerCenter: m,
      onBack: p,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ s(Bs, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const Gs = "_scrim_uial2_3", Qs = "_scrimExit_uial2_13", Js = "_panel_uial2_17", ea = "_panelExit_uial2_34", ta = "_header_uial2_38", na = "_title_uial2_50", oa = "_body_uial2_64", G = {
  scrim: Gs,
  scrimExit: Qs,
  panel: Js,
  panelExit: ea,
  header: ta,
  title: na,
  body: oa
}, tt = 240;
function ra() {
  return typeof window > "u" ? tt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : tt;
}
function hl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: a,
  bodyClassName: i,
  children: l
}) {
  const c = z(), d = C(null), [m, p] = L(e), [h, f] = L(!1), u = Oe(), _ = u === 0;
  if (Be(e || h), Me(m), Ie(t, m && !h), Re(d, m && _), j(() => {
    if (e) {
      p(!0), f(!1);
      return;
    }
    if (!m) return;
    const b = ra();
    if (b === 0) {
      p(!1), f(!1);
      return;
    }
    f(!0);
    const w = window.setTimeout(() => {
      p(!1), f(!1);
    }, b);
    return () => window.clearTimeout(w);
  }, [e, m]), j(() => {
    !m || h || !e || !_ || d.current?.focus({ preventScroll: !0 });
  }, [m, h, e, _]), !m) return null;
  const v = [G.panel, r, h && G.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(Ae, { value: "panel", children: /* @__PURE__ */ s(
      "div",
      {
        className: [G.scrim, h && G.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": n ? c : void 0,
            "aria-label": n ? void 0 : o,
            "aria-hidden": u > 0 ? !0 : void 0,
            className: v,
            tabIndex: -1,
            ref: d,
            onClick: (b) => b.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ k("div", { className: [G.header, a].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: G.title, children: n }),
                /* @__PURE__ */ s(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ s("div", { className: [G.body, i].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const sa = "_scrim_1vfbl_3", aa = "_scrimExit_1vfbl_17", ia = "_sheet_1vfbl_21", la = "_sheetExit_1vfbl_42", ca = "_handleRow_1vfbl_46", da = "_handle_1vfbl_46", ua = "_header_1vfbl_60", fa = "_title_1vfbl_70", _a = "_body_1vfbl_84", K = {
  scrim: sa,
  scrimExit: aa,
  sheet: ia,
  sheetExit: la,
  handleRow: ca,
  handle: da,
  header: ua,
  title: fa,
  body: _a
}, nt = 320;
function ma() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function pl({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: r,
  showClose: a = !0,
  sheetClassName: i,
  headerClassName: l,
  bodyClassName: c,
  children: d
}) {
  const m = z(), p = C(null), [h, f] = L(e), [u, _] = L(!1), v = C(n);
  v.current = n;
  const b = Oe(), w = b === 0;
  if (Be(e || u), Me(h), Ie(t, h && !u), Re(p, h && w), j(() => {
    if (e) {
      f(!0), _(!1);
      return;
    }
    if (!h) return;
    const g = ma();
    if (g === 0) {
      f(!1), _(!1), v.current?.();
      return;
    }
    _(!0);
    const $ = window.setTimeout(() => {
      f(!1), _(!1), v.current?.();
    }, g);
    return () => window.clearTimeout($);
  }, [e, h]), j(() => {
    !h || u || !e || !w || p.current?.focus({ preventScroll: !0 });
  }, [h, u, e, w]), !h) return null;
  const x = [K.sheet, i, u && K.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(Ae, { value: "panel", children: /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, u && K.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? m : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": b > 0 ? !0 : void 0,
            className: x,
            tabIndex: -1,
            ref: p,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ s("div", { className: K.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: K.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [K.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: K.title, children: o }),
                a ? /* @__PURE__ */ s(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ s("div", { className: [K.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const ha = "_surface_137qj_1", pa = "_pass_137qj_13", ga = "_hero_137qj_20", ya = "_featured_137qj_25", va = "_subtle_137qj_30", ba = "_item_137qj_35", wa = "_subtlePanel_137qj_40", ka = "_itemPanel_137qj_44", de = {
  surface: ha,
  pass: pa,
  hero: ga,
  featured: ya,
  subtle: va,
  item: ba,
  subtlePanel: wa,
  itemPanel: ka
};
function bt({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  children: r,
  ...a
}) {
  const i = J(), c = (t ?? (e === "subtle" || e === "item" ? i : "wash")) === "panel", d = [
    de.surface,
    de[e],
    c && e === "subtle" && de.subtlePanel,
    c && e === "item" && de.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: d, ...a, children: /* @__PURE__ */ s("span", { className: de.pass, children: r }) });
}
const xa = "_row_n201u_4", Na = "_interactive_n201u_24", Ea = "_copy_n201u_28", Sa = "_title_n201u_36", Ca = "_subtitle_n201u_37", $a = "_trailing_n201u_59", La = "_end_n201u_64", ja = "_chevron_n201u_71", Ba = "_wash_n201u_79", Ia = "_panel_n201u_83", Y = {
  row: xa,
  interactive: Na,
  copy: Ea,
  title: Sa,
  subtitle: Ca,
  trailing: $a,
  end: La,
  chevron: ja,
  wash: Ba,
  panel: Ia
};
function gl({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  chevron: r = !0,
  surface: a,
  onClick: i,
  href: l,
  id: c,
  style: d,
  "aria-label": m,
  className: p
}) {
  const h = J(), f = a ?? h, u = l != null || i != null, _ = u && r, v = [Y.row, u && Y.interactive, Y[f], p].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    bt,
    {
      as: l != null ? "a" : u ? "button" : "div",
      level: "subtle",
      surface: f,
      id: c,
      style: d,
      className: v,
      href: l,
      "aria-label": m,
      type: l == null && u ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ k("span", { className: Y.copy, children: [
          /* @__PURE__ */ s("span", { className: Y.title, children: t }),
          n != null ? /* @__PURE__ */ s("span", { className: Y.subtitle, children: n }) : null
        ] }),
        o != null || _ ? /* @__PURE__ */ k("span", { className: Y.end, children: [
          o != null ? /* @__PURE__ */ s("span", { className: Y.trailing, children: o }) : null,
          _ ? /* @__PURE__ */ s(po, { className: Y.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Ra = "_overlay_12lq0_4", Ma = "_dialog_12lq0_16", Da = "_header_12lq0_28", Ta = "_title_12lq0_37", Fa = "_body_12lq0_48", Aa = "_footer_12lq0_56", te = {
  overlay: Ra,
  dialog: Ma,
  header: Da,
  title: Ta,
  body: Fa,
  footer: Aa
};
function yl({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  dismissible: r = !0,
  children: a,
  footer: i
}) {
  const l = z(), c = C(null), d = Os(e);
  return Be(e), Me(e), Ie(r ? t : () => {
  }, e && d), Re(c, e && d), j(() => {
    !e || !d || c.current?.focus({ preventScroll: !0 });
  }, [e, d]), e ? je(
    /* @__PURE__ */ s(Ae, { value: "panel", children: /* @__PURE__ */ s(
      "div",
      {
        className: te.overlay,
        role: "presentation",
        onClick: r ? t : void 0,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": l,
            className: te.dialog,
            tabIndex: -1,
            ref: c,
            onClick: (m) => m.stopPropagation(),
            children: [
              /* @__PURE__ */ k("div", { className: te.header, children: [
                /* @__PURE__ */ s("h2", { id: l, className: te.title, children: n }),
                r ? /* @__PURE__ */ s(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ k("div", { className: te.body, children: [
                o != null && o !== "" ? /* @__PURE__ */ s(re, { as: "p", variant: "ui-body-sm", children: o }) : null,
                a
              ] }),
              i != null ? /* @__PURE__ */ s("div", { className: te.footer, children: i }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  ) : null;
}
const Ha = "_notice_1kjg4_1", Oa = "_icon_1kjg4_13", Wa = "_info_1kjg4_25", qa = "_warning_1kjg4_29", Pa = "_error_1kjg4_33", Va = "_copy_1kjg4_37", za = "_title_1kjg4_46", Za = "_action_1kjg4_50", ne = {
  notice: Ha,
  icon: Oa,
  info: Wa,
  warning: qa,
  error: Pa,
  copy: Va,
  title: za,
  action: Za
}, Ua = {
  info: No,
  warning: ko,
  error: bo
};
function vl({ tone: e, title: t, body: n, action: o, className: r }) {
  const a = Ua[e], i = e === "error", l = [ne.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    bt,
    {
      level: "featured",
      className: l,
      role: i ? "alert" : "status",
      ...i ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [ne.icon, ne[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(a, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ k("span", { className: ne.copy, children: [
          t ? /* @__PURE__ */ s(re, { as: "span", variant: "ui-body-sm", className: ne.title, children: t }) : null,
          /* @__PURE__ */ s(re, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: ne.action, children: o }) : null
      ]
    }
  );
}
function bl({ address: e, className: t }) {
  const n = yr(e);
  return /* @__PURE__ */ s(re, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const Xa = "_root_10lop_1", Ka = "_group_10lop_15", ot = {
  root: Xa,
  group: Ka
};
function wl({ value: e, className: t }) {
  const n = [ot.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: vr(e).map((o, r) => /* @__PURE__ */ s("span", { className: ot.group, children: o }, r)) });
}
const Ya = "_copy_in4cf_1", Ga = "_icon_in4cf_25", Qa = "_copied_in4cf_30", Ne = {
  copy: Ya,
  icon: Ga,
  copied: Qa
}, Ja = 2e3;
function kl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, a] = L(!1), i = C(null);
  j(() => () => {
    i.current && clearTimeout(i.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    a(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => a(!1), Ja);
  }
  const c = [Ne.copy, r && Ne.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(mo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(yo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ye = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, ei = ye["balance-roll-start"], ti = ye["balance-roll"], wt = ye["balance-stagger"], rt = ye["balance-fold"], ni = ye["balance-settle"];
function oi() {
  return ei;
}
function kt() {
  return ti;
}
const ri = "_root_1ps7r_3", si = "_digitColumn_1ps7r_13", ai = "_digitTrack_1ps7r_21", ii = "_digitTrackRoll_1ps7r_28", li = "_digitHidden_1ps7r_37", ci = "_digitVisible_1ps7r_41", di = "_digitCell_1ps7r_46", ui = "_separator_1ps7r_53", fi = "_separatorVisible_1ps7r_61", _i = "_paddingFold_1ps7r_70", mi = "_collapsed_1ps7r_75", q = {
  root: ri,
  digitColumn: si,
  digitTrack: ai,
  digitTrackRoll: ii,
  digitHidden: li,
  digitVisible: ci,
  digitCell: di,
  separator: ui,
  separatorVisible: fi,
  paddingFold: _i,
  collapsed: mi
}, xt = 1;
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
function at(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((a) => Number(a)),
    fracDigits: r.split("").map((a) => Number(a))
  };
}
function it(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Nt(e, t, n) {
  if (t !== "fromValue" || !n)
    return st(e).map((u, _, v) => {
      const b = v.slice(0, _).filter((w) => w.type === "digit").length;
      return u.type === "separator" ? { type: "separator", char: u.char, key: u.key, digitIndex: b, inFrom: !0, inTo: !0 } : {
        type: "digit",
        key: u.key,
        digitIndex: b,
        fromDigit: 0,
        toDigit: u.digit,
        inFrom: !0,
        inTo: !0
      };
    });
  const o = at(n), r = at(e), a = Math.max(o.intDigits.length, r.intDigits.length, 1), i = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, _) => u < a ? u >= a - _.int : u - a < _.frac;
  for (; o.intDigits.length < a; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < a; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < i; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < i; ) r.fracDigits.push(0);
  const m = i > 0 ? `${it(r.intDigits)}.${"0".repeat(i)}` : it(r.intDigits), p = [...o.intDigits, ...o.fracDigits], h = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return st(m).map((u) => {
    if (u.type === "separator") {
      const v = u.char === ".";
      return {
        type: "separator",
        char: u.char,
        key: u.key,
        digitIndex: f,
        inFrom: v ? l.frac > 0 : d(f - 1, l),
        inTo: v ? c.frac > 0 : d(f - 1, c)
      };
    }
    const _ = {
      type: "digit",
      key: u.key,
      digitIndex: f,
      fromDigit: p[f] ?? 0,
      toDigit: h[f] ?? 0,
      inFrom: d(f, l),
      inTo: d(f, c)
    };
    return f += 1, _;
  });
}
function hi(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, a = t && !r, i = Math.max(0, n - rt + e.digitIndex * o);
  return {
    className: [q.paddingFold, !r && q.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${rt}ms`,
      transitionDelay: a ? `${i}ms` : void 0
    }
  };
}
function Et(e, t, n) {
  return t + Math.max(0, e - 1) * n + ni;
}
function xl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = kt(),
  digitStaggerMs: r = wt
} = {}) {
  const a = Nt(e, t, n).filter((i) => i.type === "digit");
  return Et(a.length, o, r);
}
function pi(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + xt * 10 + n;
}
function gi() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function yi({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: a,
  digitStaggerMs: i,
  fold: l
}) {
  const c = e, d = pi(e, t), m = o ? d : c, p = o && d !== c;
  return /* @__PURE__ */ s(
    "span",
    {
      className: [q.digitColumn, r ? q.digitVisible : q.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ s(
        "span",
        {
          className: p ? `${q.digitTrack} ${q.digitTrackRoll}` : q.digitTrack,
          style: {
            "--digit-offset": m,
            transitionDuration: p ? `${a}ms` : void 0,
            transitionDelay: p ? `${n * i}ms` : void 0
          },
          children: Array.from({ length: (xt + 2) * 10 }, (h, f) => /* @__PURE__ */ s("span", { className: q.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function Nl({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: a = 0,
  rollStartMs: i = oi(),
  rollDurationMs: l = kt(),
  digitStaggerMs: c = wt,
  onRollEnd: d
}) {
  const m = gi(), p = n && !m, [h, f] = L(!p || o === "fromValue"), [u, _] = L(!1), v = lt(
    () => Nt(e, o, r),
    [e, o, r]
  );
  j(() => {
    if (!p) {
      f(!0), _(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), _(!1);
      let D = 0;
      const T = window.requestAnimationFrame(() => {
        D = window.requestAnimationFrame(() => _(!0));
      });
      return () => {
        window.cancelAnimationFrame(T), window.cancelAnimationFrame(D);
      };
    }
    f(!1), _(!1);
    const g = a === 0 ? i : 0, $ = window.setTimeout(() => {
      f(!0), _(!0);
    }, g);
    return () => window.clearTimeout($);
  }, [p, o, i, a, e, r]);
  const b = C(d);
  j(() => {
    b.current = d;
  });
  const w = v.filter((g) => g.type === "digit").length;
  j(() => {
    if (!p) {
      b.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => b.current?.(),
      Et(w, l, c)
    );
    return () => window.clearTimeout(g);
  }, [p, u, l, c, w]);
  const x = [q.root, t].filter(Boolean).join(" ");
  return p ? /* @__PURE__ */ s("span", { className: x, "aria-label": e, children: v.map((g) => {
    const $ = hi(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ s(
      yi,
      {
        fromDigit: g.fromDigit,
        toDigit: g.toDigit,
        digitIndex: g.digitIndex,
        animating: u,
        visible: h,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: $
      },
      g.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [q.separator, h && q.separatorVisible, $?.className].filter(Boolean).join(" "),
        style: $?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: x, "aria-label": e, children: e });
}
const vi = "_glyph_8bioo_1", bi = {
  glyph: vi
};
function El({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    pe,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: bi.glyph, children: n ? /* @__PURE__ */ s($o, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(So, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const St = he(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ue("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ue(Dt, null, n);
    const a = o.className ? `web3icons ${o.className}` : "web3icons";
    return ue(
      "svg",
      {
        ref: r,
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
St.displayName = "BaseIcon";
const wi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = he(
    ({ variant: a = o, fallback: i, ...l }, c) => {
      const d = t[a];
      return d ? ue(
        St,
        { fallback: i, ...l, ref: c },
        Ct(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${a}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Ct(e) {
  return e.map((t, n) => {
    const [o, r, a] = t, { style: i, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...i && { style: i }
    }, d = a ? Ct(a) : void 0;
    return ue(o, c, d);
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
}, xi = wi("TokenUSDC", ki), Ni = "_badge_qlmjk_1", Ei = "_md_qlmjk_10", Si = "_sm_qlmjk_15", Ci = "_icon_qlmjk_20", Ee = {
  badge: Ni,
  md: Ei,
  sm: Si,
  icon: Ci
};
function Sl({ size: e = "md", className: t }) {
  const n = [Ee.badge, e === "sm" ? Ee.sm : Ee.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(xi, { variant: "branded", className: Ee.icon }) });
}
const $i = "_tag_8jmbz_1", Li = "_dot_8jmbz_18", ji = "_active_8jmbz_25", Bi = "_warning_8jmbz_26", Ii = "_error_8jmbz_27", Ri = "_neutral_8jmbz_28", Mi = "_lavender_8jmbz_29", Te = {
  tag: $i,
  dot: Li,
  active: ji,
  warning: Bi,
  error: Ii,
  neutral: Ri,
  lavender: Mi
};
function Cl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ k("span", { className: [Te.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Te.dot, Te[t]].join(" ") }),
    e
  ] });
}
const Di = "_track_1nm82_1", Ti = "_trackWash_1nm82_11", Fi = "_trackPanel_1nm82_15", Ai = "_trackFit_1nm82_19", Hi = "_trackFill_1nm82_24", Oi = "_trackScroll_1nm82_28", Wi = "_scroller_1nm82_34", qi = "_scrollerFadeEnd_1nm82_45", Pi = "_scrollerFadeStart_1nm82_46", Vi = "_scrollerFadeBoth_1nm82_47", zi = "_scrollRow_1nm82_98", Zi = "_indicator_1nm82_105", Ui = "_indicatorScroll_1nm82_117", Xi = "_tab_1nm82_133", Ki = "_tabScroll_1nm82_153", Yi = "_tabSm_1nm82_158", Gi = "_tabMd_1nm82_168", M = {
  track: Di,
  trackWash: Ti,
  trackPanel: Fi,
  trackFit: Ai,
  trackFill: Hi,
  trackScroll: Oi,
  scroller: Wi,
  scrollerFadeEnd: qi,
  scrollerFadeStart: Pi,
  scrollerFadeBoth: Vi,
  scrollRow: zi,
  indicator: Zi,
  indicatorScroll: Ui,
  tab: Xi,
  tabScroll: Ki,
  tabSm: Yi,
  tabMd: Gi
};
function $l({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  width: r = "fit",
  layout: a = "equal",
  surface: i,
  panelIdPrefix: l,
  "aria-label": c,
  className: d
}) {
  const m = J(), p = i ?? m, h = C(null), f = C(null), u = C(null), _ = C([]), [v, b] = L({ left: 0, width: 0 }), [w, x] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((N) => N.id === t)
  ), $ = Math.max(e.length, 1), D = a === "scroll";
  me(() => {
    if (!D) return;
    function N() {
      const R = _.current[g];
      R && b({ left: R.offsetLeft, width: R.offsetWidth });
    }
    function B() {
      const R = f.current;
      if (!R) return;
      const ve = R.scrollWidth - R.clientWidth;
      x({
        start: R.scrollLeft > 1,
        end: ve - R.scrollLeft > 1
      });
    }
    N(), B();
    const A = u.current, E = f.current;
    if (!A || !E || typeof ResizeObserver > "u") return;
    const I = new ResizeObserver(() => {
      N(), B();
    });
    return I.observe(A), I.observe(E), E.addEventListener("scroll", B, { passive: !0 }), () => {
      I.disconnect(), E.removeEventListener("scroll", B);
    };
  }, [D, e, g, o]), j(() => {
    const N = h.current, B = _.current[g];
    !N || !B || N.contains(document.activeElement) && (B.focus(), D && B.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [D, g]);
  function T(N) {
    const B = e[N];
    B && n(B.id);
  }
  function ae(N) {
    if (e.length !== 0) {
      if (N.key === "ArrowRight" || N.key === "ArrowDown") {
        N.preventDefault(), T((g + 1) % e.length);
        return;
      }
      if (N.key === "ArrowLeft" || N.key === "ArrowUp") {
        N.preventDefault(), T((g - 1 + e.length) % e.length);
        return;
      }
      if (N.key === "Home") {
        N.preventDefault(), T(0);
        return;
      }
      N.key === "End" && (N.preventDefault(), T(e.length - 1));
    }
  }
  const P = [
    M.track,
    p === "panel" ? M.trackPanel : M.trackWash,
    D ? M.trackScroll : r === "fill" ? M.trackFill : M.trackFit,
    d
  ].filter(Boolean).join(" "), W = l != null && l !== "", Z = e.map((N, B) => {
    const A = N.id === t, E = W ? `${l}-${N.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (I) => {
          _.current[B] = I;
        },
        type: "button",
        role: W ? "tab" : "radio",
        id: E ? `${E}-tab` : void 0,
        "data-selected": A ? "true" : void 0,
        "aria-selected": W ? A : void 0,
        "aria-checked": W ? void 0 : A,
        "aria-controls": E,
        tabIndex: A ? 0 : -1,
        className: [
          M.tab,
          o === "sm" ? M.tabSm : M.tabMd,
          D && M.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(N.id),
        children: N.label
      },
      N.id
    );
  });
  return /* @__PURE__ */ s(
    "div",
    {
      ref: h,
      className: P,
      role: W ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: ae,
      style: { "--segment-count": $ },
      children: D ? /* @__PURE__ */ s(
        "div",
        {
          ref: f,
          className: [
            M.scroller,
            w.start && w.end && M.scrollerFadeBoth,
            w.start && !w.end && M.scrollerFadeStart,
            !w.start && w.end && M.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ k("div", { ref: u, className: M.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [M.indicator, M.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${v.left}px)`,
                  width: v.width
                },
                "aria-hidden": !0
              }
            ),
            Z
          ] })
        }
      ) : /* @__PURE__ */ k(_e, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: M.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Z
      ] })
    }
  );
}
const Ll = ct.shake;
export {
  bl as Address,
  wl as AddressGroups,
  cl as AmountInput,
  Wn as ArmadaLogo,
  nt as BOTTOM_SHEET_EXIT_MS,
  pl as BottomSheet,
  _n as Button,
  Do as ClearButton,
  kl as CopyButton,
  yl as Dialog,
  _l as FlowFooter,
  zs as FlowModalOverlay,
  ml as FlowShell,
  pe as IconButton,
  gl as ListRow,
  br as MOBILE_LAYOUT_MAX_WIDTH_PX,
  mt as MOBILE_LAYOUT_QUERY,
  Ls as ModalShell,
  Bs as ModalStepSwitch,
  vl as Notice,
  sl as NumericKeypad,
  Nl as RollingBalanceValue,
  tt as SIDE_PANEL_EXIT_MS,
  $l as SegmentedControl,
  hl as SidePanel,
  dt as Spinner,
  Qr as Steps,
  bt as Surface,
  ut as SurfaceContext,
  Ae as SurfaceProvider,
  Cl as Tag,
  re as Text,
  rl as TextArea,
  ol as TextField,
  El as ThemeToggle,
  Sl as TokenBadge,
  nl as Tooltip,
  hr as applyKeypadBackspace,
  mr as applyKeypadDecimal,
  _r as applyKeypadDigit,
  al as applyKeypadKey,
  ma as bottomSheetExitMs,
  fr as formatAmountInputDisplay,
  il as formatHash,
  vr as groupAddress,
  pr as hasActiveAmount,
  Ll as incompleteCtaShakeClass,
  dl as modalActionRowEnter,
  ul as modalStepBodyEnter,
  fl as registerNestedDialog,
  xl as rollSettleMs,
  ur as sanitizeAmountEdit,
  se as sanitizeAmountInput,
  yr as shortAddress,
  ra as sidePanelExitMs,
  gr as splitAddressForDisplay,
  Er as useAmountEntryMode,
  Be as useBodyScrollLock,
  Ie as useEscapeKey,
  Re as useFocusTrap,
  Nr as useMobileLayout,
  Oe as useNestedDialogCount,
  ll as useNudgeShake,
  Os as useRegisterNestedDialog,
  Me as useRestoreFocus,
  J as useSurfaceContext
};
