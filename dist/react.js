import { jsx as a, jsxs as k, Fragment as _e } from "react/jsx-runtime";
import * as b from "react";
import { useMemo as lt, createContext as Bt, useContext as It, forwardRef as he, useId as z, useSyncExternalStore as Le, useRef as C, useState as L, useEffect as j, isValidElement as Rt, cloneElement as Mt, useCallback as Ce, useLayoutEffect as me, createElement as ue, Fragment as Dt } from "react";
import { useFloating as Tt, autoUpdate as Ft, offset as At, flip as Ht, shift as Ot } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const qt = "_shake_1hdv3_2", ct = {
  shake: qt
}, Wt = "_spinner_1ijdj_3", Pt = "_ring_1ijdj_10", Vt = "_md_1ijdj_14", zt = "_sm_1ijdj_24", Zt = "_lavender_1ijdj_34", Ut = "_current_1ijdj_38", Xt = "_tick_1ijdj_42", Kt = "_tickSweep_1ijdj_1", ee = {
  spinner: Wt,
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
  const o = Yt[e], r = lt(() => Array.from({ length: o }, (i, l) => l), [o]), s = [ee.spinner, ee[e], ee[t], n === "static" ? ee.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ a("span", { className: ee.ring, children: r.map((i) => /* @__PURE__ */ a("span", { className: ee.tick, style: { "--i": i } }, i)) })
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
  return /* @__PURE__ */ a(ut.Provider, { value: e, children: t });
}
const Gt = "_btn_sjdk7_4", Qt = "_sm_sjdk7_28", Jt = "_md_sjdk7_35", en = "_lg_sjdk7_42", tn = "_leading_sjdk7_49", nn = "_trailing_sjdk7_52", on = "_icon_sjdk7_56", rn = "_primary_sjdk7_80", an = "_hero_sjdk7_85", sn = "_secondary_sjdk7_95", ln = "_panel_sjdk7_100", cn = "_ghost_sjdk7_105", dn = "_loading_sjdk7_110", un = "_notReady_sjdk7_115", fn = "_disabled_sjdk7_120", V = {
  btn: Gt,
  sm: Qt,
  md: Jt,
  lg: en,
  leading: tn,
  trailing: nn,
  icon: on,
  primary: rn,
  hero: an,
  secondary: sn,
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
  trailingIcon: s,
  loading: i = !1,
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
  const v = J(), y = n ?? v, w = s != null || i, x = c && !l, g = [
    V.btn,
    V[e],
    V[t],
    y === "panel" && V.panel,
    r != null && V.leading,
    w && V.trailing,
    i && V.loading,
    l && V.disabled,
    x && !i && V.notReady,
    p ?? ""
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
    r != null ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ a("span", { children: o }),
    w ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ a(dt, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ a(
    "a",
    {
      className: g,
      href: l ? void 0 : m,
      target: h,
      rel: _,
      "aria-disabled": l || x ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: $,
      children: D
    }
  ) : /* @__PURE__ */ a(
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
  label: s,
  "aria-label": i,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: h,
  type: _ = "button",
  className: f
}, u) {
  const p = J(), v = o ?? p, y = d && !c, w = [
    U.button,
    U[t],
    U[n],
    v === "panel" && U.panel,
    l && U.loading,
    c && U.disabled,
    y && !l && U.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: u,
      type: _,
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
        h?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": y ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: U.circle, children: /* @__PURE__ */ a("span", { className: U.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ a(dt, { size: "sm", tone: "current" }) : r }) }),
        s !== void 0 ? /* @__PURE__ */ a("span", { className: `${U.label} armada-text-ui-label-md`, children: s }) : null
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
  const s = [Ln(e), Pe.root, Pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(t, { className: s, ...r });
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
function qn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const s = `${z().replace(/:/g, "")}-sunrise`, i = `url(#${s})`, l = [Ve[t], o].filter(Boolean).join(" ");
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
        Hn.map((d) => /* @__PURE__ */ a("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ a("path", { d: On, className: Ve.wordmark }) : null,
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ k("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ a("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ a("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ a("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ft = "(hover: hover) and (pointer: fine)";
function Wn(e) {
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
  return Le(Wn, Pn, Vn);
}
const Zn = "_wrapper_g3fmr_4", Un = "_tooltip_g3fmr_10", Xn = "_enter_g3fmr_30", Kn = "_centered_g3fmr_47", Yn = "_centeredText_g3fmr_58", Gn = "_rich_g3fmr_69", Qn = "_title_g3fmr_77", Jn = "_description_g3fmr_85", eo = "_bulletList_g3fmr_94", to = "_bulletItem_g3fmr_103", no = "_bulletDot_g3fmr_109", oo = "_bulletText_g3fmr_118", ro = "_action_g3fmr_126", ao = "_actionText_g3fmr_142", so = "_tail_g3fmr_154", H = {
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
  actionText: ao,
  tail: so
}, De = 8;
function Qi(e) {
  const t = z(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, s = e.open !== void 0, i = zn(), [l, c] = L(!1), d = s ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: p } = Tt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [At(De), Ht({ padding: De }), Ot({ padding: De })],
    whileElementsMounted: Ft
  });
  j(() => {
    if (s || i || !d) return;
    function x(g) {
      const $ = n.current;
      $ && (g.target instanceof Node && $.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", x), () => document.removeEventListener("pointerdown", x);
  }, [s, i, d]);
  const [v, y = "center"] = p.split("-"), w = (x) => {
    x.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: [H.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !s && i ? m : void 0,
      onMouseLeave: !s && i ? h : void 0,
      onClick: !s && !i ? () => c((x) => !x) : void 0,
      onFocus: !s && i && !o ? m : void 0,
      onBlur: !s && i && !o ? h : void 0,
      onFocusCapture: !s && i && o ? m : void 0,
      onBlurCapture: !s && i && o ? h : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (x) => {
        n.current = x;
        const g = x?.querySelector("[data-tooltip-anchor]");
        _.setReference(g ?? x);
      },
      children: [
        io(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ k(
          "div",
          {
            id: t,
            ref: _.setFloating,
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
            "data-align": y,
            children: [
              e.variant === "centered" && /* @__PURE__ */ a("p", { className: H.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ a("p", { className: H.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(_e, { children: [
                /* @__PURE__ */ a("p", { className: H.title, children: e.title }),
                e.description && /* @__PURE__ */ a("p", { className: H.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ a("ul", { className: H.bulletList, children: e.bullets.map((x, g) => /* @__PURE__ */ k("li", { className: H.bulletItem, children: [
                  /* @__PURE__ */ a("span", { className: H.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ a("span", { className: H.bulletText, children: x })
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
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const co = /* @__PURE__ */ b.forwardRef(lo);
function uo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const fo = /* @__PURE__ */ b.forwardRef(uo);
function _o({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m4.5 12.75 6 6 9-13.5"
  }));
}
const mo = /* @__PURE__ */ b.forwardRef(_o);
function ho({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
  }));
}
const po = /* @__PURE__ */ b.forwardRef(ho);
function go({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const yo = /* @__PURE__ */ b.forwardRef(go);
function vo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const bo = /* @__PURE__ */ b.forwardRef(vo);
function wo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const ko = /* @__PURE__ */ b.forwardRef(wo);
function xo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const No = /* @__PURE__ */ b.forwardRef(xo);
function Eo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const So = /* @__PURE__ */ b.forwardRef(Eo);
function Co({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ b.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ b.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ b.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ge = /* @__PURE__ */ b.forwardRef(Co), $o = "_clear_1qww1_3", Lo = "_hidden_1qww1_22", jo = "_wash_1qww1_28", Bo = "_panel_1qww1_33", Io = "_icon_1qww1_48", ie = {
  clear: $o,
  hidden: Lo,
  wash: jo,
  panel: Bo,
  icon: Io
};
function Ro({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: r,
  onClick: s,
  className: i,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ a(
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
        o?.(), s?.(d);
      },
      children: /* @__PURE__ */ a(ge, { className: ie.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Mo = "_root_xeewa_4", Do = "_field_xeewa_12", To = "_input_xeewa_37", Fo = "_slot_xeewa_44", Ao = "_label_xeewa_45", Ho = "_labelled_xeewa_51", Oo = "_sizeMd_xeewa_55", qo = "_sizeLg_xeewa_60", Wo = "_insetEnd_xeewa_67", Po = "_surfaceWash_xeewa_79", Vo = "_surfacePanel_xeewa_83", zo = "_inputUi_xeewa_124", Zo = "_inputMono_xeewa_131", Uo = "_control_xeewa_171", Xo = "_floating_xeewa_192", F = {
  root: Mo,
  field: Do,
  input: To,
  slot: Fo,
  label: Ao,
  labelled: Ho,
  sizeMd: Oo,
  sizeLg: qo,
  insetEnd: Wo,
  surfaceWash: Po,
  surfacePanel: Vo,
  inputUi: zo,
  inputMono: Zo,
  control: Uo,
  floating: Xo
}, Ko = {
  wash: F.surfaceWash,
  panel: F.surfacePanel
}, Ji = he(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: s,
  clearable: i = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  hint: d,
  className: m,
  id: h,
  type: _ = "text",
  value: f,
  defaultValue: u,
  label: p,
  onInput: v,
  disabled: y,
  "aria-label": w,
  "aria-describedby": x,
  ...g
}, $) {
  const D = J(), T = n ?? D, se = z(), P = z(), q = h ?? (p ? se : void 0), Z = [x, d != null && d !== "" ? P : void 0].filter(Boolean).join(" ") || void 0, N = String(f ?? "").length > 0, [B, A] = L(
    () => String(u ?? "").length > 0
  ), E = f !== void 0 ? N : B, I = /* @__PURE__ */ a(
    "input",
    {
      ...g,
      ref: $,
      id: q,
      type: _,
      value: f,
      defaultValue: u,
      disabled: y,
      "aria-label": p ? void 0 : w,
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
          Ko[T],
          p ? F.labelled : "",
          p && E ? F.floating : "",
          i && !y || s ? F.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: r }) : null,
          p ? /* @__PURE__ */ k("span", { className: F.control, children: [
            I,
            /* @__PURE__ */ a("label", { className: F.label, htmlFor: q, children: p })
          ] }) : I,
          i && !y ? /* @__PURE__ */ a(Ro, { surface: T, label: l, hidden: !N, onClear: c }) : null,
          s ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: s }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ a(re, { id: P, as: "p", variant: "ui-label-sm", tone: "secondary", children: d }) : null
  ] });
}), Yo = "_root_k3c5z_3", Go = "_input_k3c5z_10", Qo = "_surfaceWash_k3c5z_27", Jo = "_surfacePanel_k3c5z_31", er = "_count_k3c5z_71", le = {
  root: Yo,
  input: Go,
  surfaceWash: Qo,
  surfacePanel: Jo,
  count: er
};
function el({
  surface: e,
  showCount: t = !1,
  hint: n,
  className: o,
  id: r,
  maxLength: s,
  value: i,
  "aria-describedby": l,
  ...c
}) {
  const d = J(), m = e ?? d, h = z(), _ = r ?? h, f = z(), u = z(), p = String(i ?? "").length, v = t && s != null, y = n != null && n !== "", w = [l, y ? u : void 0, v ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [le.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a(
      "textarea",
      {
        ...c,
        id: _,
        value: i,
        maxLength: s,
        "aria-describedby": w,
        className: [le.input, m === "panel" ? le.surfacePanel : le.surfaceWash].join(" ")
      }
    ),
    y ? /* @__PURE__ */ a(re, { id: u, as: "p", variant: "ui-label-sm", tone: "secondary", children: n }) : null,
    v ? /* @__PURE__ */ k("p", { id: f, className: le.count, children: [
      p,
      "/",
      s
    ] }) : null
  ] });
}
const tr = "_root_dxxim_3", nr = "_rootFullWidth_dxxim_13", or = "_key_dxxim_17", rr = "_keyBackspace_dxxim_54", ar = "_backspaceIcon_dxxim_58", ce = {
  root: tr,
  rootFullWidth: nr,
  key: or,
  keyBackspace: rr,
  backspaceIcon: ar
}, sr = [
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
function tl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ce.root, n && ce.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, role: "group", "aria-label": "Amount keypad", children: sr.map((r) => {
    const s = r === "backspace";
    return /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: [ce.key, s && ce.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": s ? "Delete" : r === "." ? "Decimal point" : r,
        children: s ? /* @__PURE__ */ a(fo, { className: ce.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function ae(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, r = 0;
  for (const s of t) {
    if (s >= "0" && s <= "9") {
      if (o) {
        if (r >= 6) continue;
        r += 1;
      }
      n += s;
      continue;
    }
    s === "." && !o && (o = !0, n += s);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function ir(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function lr(e, t) {
  const n = ir(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const s = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return s === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function cr(e, t) {
  return ae(lr(e, t));
}
function dr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function ur(e, t) {
  return /^\d$/.test(t) ? ae(`${e}${t}`) : ae(e);
}
function fr(e) {
  return e ? e.includes(".") ? ae(e) : ae(`${e}.`) : "0.";
}
function _r(e) {
  return e ? ae(e.slice(0, -1)) : "";
}
function nl(e, t) {
  return t === "backspace" ? _r(e) : t === "." ? fr(e) : ur(e, t);
}
function mr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const _t = "…", ze = 8, Ze = 4, Ue = 4, Xe = 4, Ke = 6, Ye = 6;
function hr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= ze + Ze + 3 ? null : { prefix: "", head: t.slice(0, ze), tail: t.slice(-Ze) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ue + Xe ? null : { prefix: "0x", head: n.slice(0, Ue), tail: n.slice(-Xe) };
  }
  return null;
}
function pr(e) {
  const t = hr(e);
  return t ? `${t.prefix}${t.head}${_t}${t.tail}` : e;
}
function gr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function ol(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${_t}${t.slice(-Ye)}`;
}
const yr = 479, mt = `(max-width: ${yr}px)`;
function vr(e) {
  const t = window.matchMedia(mt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function br() {
  return window.matchMedia(mt).matches;
}
function wr() {
  return !1;
}
function kr() {
  return Le(vr, br, wr);
}
function xr(e = typeof window > "u" ? "" : window.location.search) {
  const t = kr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Nr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function rl() {
  const [e, t] = L(!1), n = Ce(() => {
    Nr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Ce((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Er = "_root_18koq_3", Sr = "_keypad_18koq_10", Cr = "_field_18koq_16", $r = "_measure_18koq_31", Lr = "_display_18koq_44", jr = "_input_18koq_45", Br = "_fieldHasValue_18koq_70", Ir = "_displayActive_18koq_74", Rr = "_displayError_18koq_79", Mr = "_inputInert_18koq_100", Dr = "_caret_18koq_104", Tr = "_caretError_18koq_123", Fr = "_describedBy_18koq_144", O = {
  root: Er,
  keypad: Sr,
  field: Cr,
  measure: $r,
  display: Lr,
  input: jr,
  fieldHasValue: Br,
  displayActive: Ir,
  displayError: Rr,
  inputInert: Mr,
  caret: Dr,
  caretError: Tr,
  describedBy: Fr
};
function Ar(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ge = 2, Hr = 2;
function Or(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), s = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -s;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = l.measureText(h);
    return c - _.actualBoundingBoxLeft - Ge - Hr;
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
const al = he(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: s = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, h) {
  const _ = xr(), u = (s === "auto" ? _ : s) === "keypad", p = z(), v = C(null), y = C(null), w = C(null), [x, g] = L(!1), [$, D] = L(0), [T, se] = L(null), P = dr(t), q = mr(t), Z = !!r, N = Ce(
    (E) => {
      v.current = E, Qe(h, E), Qe(l, E);
    },
    [h, l]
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
    const I = Or(E);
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
    const E = y.current, I = w.current;
    if (!E || !I) return;
    const R = () => {
      const be = getComputedStyle(E), $t = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), Lt = E.clientWidth - $t, jt = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), qe = Ar(I.scrollWidth, Lt, jt);
      se((We) => We === qe ? We : qe);
    };
    R();
    const ve = new ResizeObserver(R);
    return ve.observe(E), () => ve.disconnect();
  }, [P]), /* @__PURE__ */ k(
    "div",
    {
      ref: y,
      className: [O.root, u ? O.keypad : "", c ? ct.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [O.field, q ? O.fieldHasValue : ""].filter(Boolean).join(" "),
            style: T === null ? void 0 : { "--amount-font-size": String(T) },
            children: [
              /* @__PURE__ */ a("span", { ref: w, className: O.measure, "aria-hidden": !0, children: P || "0" }),
              /* @__PURE__ */ a(
                "span",
                {
                  className: [O.display, q ? O.displayActive : "", Z ? O.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: q ? P : "0"
                }
              ),
              /* @__PURE__ */ a(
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
                  onChange: (E) => n(cr(E.target.value, P)),
                  "aria-label": o,
                  "aria-invalid": Z || void 0,
                  "aria-describedby": Z ? p : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    g(!0), A();
                  },
                  onBlur: () => g(!1)
                }
              ),
              x && !u ? /* @__PURE__ */ a(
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
        Z ? /* @__PURE__ */ a("span", { id: p, className: O.describedBy, children: r }) : null
      ]
    }
  );
}), qr = "_container_1w8ub_3", Wr = "_headerRow_1w8ub_10", Pr = "_stepName_1w8ub_16", Vr = "_stepCount_1w8ub_25", zr = "_progressBar_1w8ub_34", Zr = "_segment_1w8ub_40", Ur = "_active_1w8ub_47", Xr = "_error_1w8ub_51", Kr = "_confirmed_1w8ub_55", X = {
  container: qr,
  headerRow: Wr,
  stepName: Pr,
  stepCount: Vr,
  progressBar: zr,
  segment: Zr,
  active: Ur,
  error: Xr,
  confirmed: Kr
};
function Yr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const s = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ k("div", { className: X.container, children: [
    /* @__PURE__ */ k("div", { className: X.headerRow, children: [
      /* @__PURE__ */ a("span", { className: X.stepName, children: s }),
      r ? null : /* @__PURE__ */ a("span", { className: X.stepCount, children: i })
    ] }),
    /* @__PURE__ */ a("div", { className: X.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        X.segment,
        n === "confirmed" && X.confirmed,
        n === "error" && d && X.error,
        n === "default" && d && X.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ a("div", { className: m }, c);
    }) })
  ] });
}
const Gr = "_srOnly_1kuax_3", Qr = {
  srOnly: Gr
}, Jr = 220, ea = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, ta = "_shell_fyeea_3", na = "_shellSimple_fyeea_20", oa = "_shellImmersive_fyeea_29", ra = "_headerImmersive_fyeea_34", aa = "_headerSideSlot_fyeea_42", sa = "_back_fyeea_43", ia = "_headerCenter_fyeea_44", la = "_close_fyeea_48", ca = "_contentImmersive_fyeea_54", da = "_contentExit_fyeea_60", ua = "_stepBodyEnter_fyeea_67", fa = "_actionRowEnter_fyeea_68", _a = "_headerExit_fyeea_74", ma = "_header_fyeea_34", ha = "_headerSimple_fyeea_116", pa = "_headerTitle_fyeea_138", ga = "_backIcon_fyeea_186", ya = "_headerNoSteps_fyeea_232", va = "_logoSlot_fyeea_236", ba = "_logo_fyeea_236", wa = "_stepsWrap_fyeea_247", ka = "_content_fyeea_54", xa = "_contentSimple_fyeea_263", Na = "_stepShell_fyeea_282", Ea = "_stepShellFollowup_fyeea_290", Sa = "_stepShellExit_fyeea_294", S = {
  shell: ta,
  shellSimple: na,
  shellImmersive: oa,
  headerImmersive: ra,
  headerSideSlot: aa,
  back: sa,
  headerCenter: ia,
  close: la,
  contentImmersive: ca,
  contentExit: da,
  stepBodyEnter: ua,
  actionRowEnter: fa,
  headerExit: _a,
  header: ma,
  headerSimple: ha,
  headerTitle: pa,
  backIcon: ga,
  headerNoSteps: ya,
  logoSlot: va,
  logo: ba,
  stepsWrap: wa,
  content: ka,
  contentSimple: xa,
  stepShell: Na,
  stepShellFollowup: Ea,
  stepShellExit: Sa
}, sl = S.actionRowEnter, il = S.stepBodyEnter;
function Ca({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: r = !1,
  hideSteps: s = !1,
  chrome: i = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: h,
  closeButtonRef: _,
  children: f
}) {
  const u = C(null), p = _ ?? u, v = i === "simple", y = l === "immersive", w = [
    S.header,
    (s || v) && S.headerNoSteps,
    v && S.headerSimple,
    y && S.headerImmersive,
    m && S.headerExit
  ].filter(Boolean).join(" "), x = [
    S.shell,
    v && S.shellSimple,
    y && S.shellImmersive
  ].filter(Boolean).join(" "), g = [
    S.content,
    v && S.contentSimple,
    y && S.contentImmersive,
    m && S.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ a(
    pe,
    {
      ref: p,
      variant: y ? "secondary" : "ghost",
      size: "sm",
      className: y ? S.close : void 0,
      icon: /* @__PURE__ */ a(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ k("div", { className: x, style: m ? ea : void 0, children: [
    /* @__PURE__ */ a("header", { className: w, children: v ? /* @__PURE__ */ k(_e, { children: [
      d ? /* @__PURE__ */ a("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ a(co, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ a("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ a("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ a("h1", { className: y ? Qr.srOnly : S.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ k(_e, { children: [
      /* @__PURE__ */ a("div", { className: S.logoSlot, children: /* @__PURE__ */ a(qn, { variant: "mark", tone: "auto", className: S.logo }) }),
      s ? null : /* @__PURE__ */ a("div", { className: S.stepsWrap, children: /* @__PURE__ */ a(
        Yr,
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
    /* @__PURE__ */ a("div", { className: g, children: f })
  ] });
}
function $a() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function La({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), s = C(e), i = C("idle"), l = C(null), [c, d] = L(e), [m, h] = L(t), [_, f] = L("idle"), [u, p] = L(!1);
  function v(w) {
    r.current = w, s.current = w, i.current = "idle", d(w), h(o.current), f("idle");
  }
  me(() => {
    if (n || $a()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), v(e);
      return;
    }
    e !== r.current && (s.current = e, i.current !== "exit" && (i.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), v(s.current);
    }, Jr)));
  }, [e, n]), me(() => {
    _ === "idle" && e === c && h(t);
  }, [t, _, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const y = [
    S.stepShell,
    _ === "exit" ? S.stepShellExit : "",
    u && _ !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "div",
    {
      className: y,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: m
    }
  );
}
let fe = 0, Se = null;
function ja() {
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
function Ba() {
  if (fe = Math.max(0, fe - 1), fe > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Be(e) {
  j(() => {
    if (e)
      return ja(), Ba;
  }, [e]);
}
const oe = [];
let $e = !1;
function ht(e) {
  if (e.key !== "Escape") return;
  const t = oe[oe.length - 1];
  t && (e.preventDefault(), t());
}
function Ia() {
  $e || ($e = !0, document.addEventListener("keydown", ht));
}
function Ra() {
  oe.length === 0 && $e && (document.removeEventListener("keydown", ht), $e = !1);
}
function Ie(e, t = !0) {
  const n = C(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return oe.push(o), Ia(), () => {
      const r = oe.indexOf(o);
      r >= 0 && oe.splice(r, 1), Ra();
    };
  }, [t]);
}
const Ma = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Da(e) {
  return Array.from(e.querySelectorAll(Ma)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Re(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const s = Da(e.current);
      if (s.length === 0) {
        r.preventDefault();
        return;
      }
      const i = s[0], l = s[s.length - 1], c = document.activeElement, d = c === e.current;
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
let Ta = 0, He = 0;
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
  const e = ++Ta;
  return Q.push(e), He = Q.length, gt(), e;
}
function vt(e) {
  const t = Q.indexOf(e);
  t >= 0 && Q.splice(t, 1), He = Q.length, gt();
}
function Fa() {
  return Q[Q.length - 1] ?? 0;
}
function ll() {
  const e = yt();
  return () => vt(e);
}
function Aa(e) {
  const t = Le(pt, Fa, () => 0), [n, o] = L(0);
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
const Ha = "_overlay_16axk_3", Oa = "_overlaySkipEnter_16axk_25", qa = "_overlayExiting_16axk_30", Wa = "_dialog_16axk_43", we = {
  overlay: Ha,
  overlaySkipEnter: Oa,
  overlayExiting: qa,
  dialog: Wa
};
function Pa({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: s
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
    /* @__PURE__ */ a("div", { className: d, children: /* @__PURE__ */ a(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: we.dialog,
        tabIndex: -1,
        children: s
      }
    ) }),
    document.body
  );
}
const Va = "_root_r2z1w_4", za = "_slot_r2z1w_11", Za = "_rootStack_r2z1w_18", ke = {
  root: Va,
  slot: za,
  rootStack: Za
};
function xe({ action: e, fallback: t }) {
  return /* @__PURE__ */ a(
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
function cl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ke.root, o === "stack" && ke.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: r, children: [
    /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ a(xe, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: r, children: [
    t ? /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }) })
  ] });
}
const Ua = "_stepColumn_1wf9x_4", Xa = "_stepColumnFill_1wf9x_13", et = {
  stepColumn: Ua,
  stepColumnFill: Xa
};
function dl({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: r,
  status: s = "default",
  hideSteps: i = !1,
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
  return /* @__PURE__ */ a(Pa, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ a(
    Ca,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: s,
      hideSteps: i,
      exiting: l,
      chrome: d,
      headerCenter: m,
      onBack: h,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ a(La, { stepKey: c, skipExit: l, children: /* @__PURE__ */ a("div", { className: u, children: f }) }) : /* @__PURE__ */ a("div", { className: u, children: f })
    }
  ) });
}
const Ka = "_scrim_uial2_3", Ya = "_scrimExit_uial2_13", Ga = "_panel_uial2_17", Qa = "_panelExit_uial2_34", Ja = "_header_uial2_38", es = "_title_uial2_50", ts = "_body_uial2_64", Y = {
  scrim: Ka,
  scrimExit: Ya,
  panel: Ga,
  panelExit: Qa,
  header: Ja,
  title: es,
  body: ts
}, tt = 240;
function ns() {
  return typeof window > "u" ? tt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : tt;
}
function ul({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: s,
  bodyClassName: i,
  children: l
}) {
  const c = z(), d = C(null), [m, h] = L(e), [_, f] = L(!1), u = Oe(), p = u === 0;
  if (Be(e || _), Me(m), Ie(t, m && !_), Re(d, m && p), j(() => {
    if (e) {
      h(!0), f(!1);
      return;
    }
    if (!m) return;
    const y = ns();
    if (y === 0) {
      h(!1), f(!1);
      return;
    }
    f(!0);
    const w = window.setTimeout(() => {
      h(!1), f(!1);
    }, y);
    return () => window.clearTimeout(w);
  }, [e, m]), j(() => {
    !m || _ || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [m, _, e, p]), !m) return null;
  const v = [Y.panel, r, _ && Y.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(Ae, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [Y.scrim, _ && Y.scrimExit].filter(Boolean).join(" "),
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
            onClick: (y) => y.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ k("div", { className: [Y.header, s].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: c, className: Y.title, children: n }),
                /* @__PURE__ */ a(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ a("div", { className: [Y.body, i].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const os = "_scrim_1vfbl_3", rs = "_scrimExit_1vfbl_17", as = "_sheet_1vfbl_21", ss = "_sheetExit_1vfbl_42", is = "_handleRow_1vfbl_46", ls = "_handle_1vfbl_46", cs = "_header_1vfbl_60", ds = "_title_1vfbl_70", us = "_body_1vfbl_84", K = {
  scrim: os,
  scrimExit: rs,
  sheet: as,
  sheetExit: ss,
  handleRow: is,
  handle: ls,
  header: cs,
  title: ds,
  body: us
}, nt = 320;
function fs() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function fl({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: r,
  showClose: s = !0,
  sheetClassName: i,
  headerClassName: l,
  bodyClassName: c,
  children: d
}) {
  const m = z(), h = C(null), [_, f] = L(e), [u, p] = L(!1), v = C(n);
  v.current = n;
  const y = Oe(), w = y === 0;
  if (Be(e || u), Me(_), Ie(t, _ && !u), Re(h, _ && w), j(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const g = fs();
    if (g === 0) {
      f(!1), p(!1), v.current?.();
      return;
    }
    p(!0);
    const $ = window.setTimeout(() => {
      f(!1), p(!1), v.current?.();
    }, g);
    return () => window.clearTimeout($);
  }, [e, _]), j(() => {
    !_ || u || !e || !w || h.current?.focus({ preventScroll: !0 });
  }, [_, u, e, w]), !_) return null;
  const x = [K.sheet, i, u && K.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(Ae, { value: "panel", children: /* @__PURE__ */ a(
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
            "aria-hidden": y > 0 ? !0 : void 0,
            className: x,
            tabIndex: -1,
            ref: h,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ a("div", { className: K.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ a("span", { className: K.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [K.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: m, className: K.title, children: o }),
                s ? /* @__PURE__ */ a(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ a("div", { className: [K.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const _s = "_surface_137qj_1", ms = "_pass_137qj_13", hs = "_hero_137qj_20", ps = "_featured_137qj_25", gs = "_subtle_137qj_30", ys = "_item_137qj_35", vs = "_subtlePanel_137qj_40", bs = "_itemPanel_137qj_44", de = {
  surface: _s,
  pass: ms,
  hero: hs,
  featured: ps,
  subtle: gs,
  item: ys,
  subtlePanel: vs,
  itemPanel: bs
};
function bt({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  children: r,
  ...s
}) {
  const i = J(), c = (t ?? (e === "subtle" || e === "item" ? i : "wash")) === "panel", d = [
    de.surface,
    de[e],
    c && e === "subtle" && de.subtlePanel,
    c && e === "item" && de.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(n, { className: d, ...s, children: /* @__PURE__ */ a("span", { className: de.pass, children: r }) });
}
const ws = "_row_at4c5_4", ks = "_interactive_at4c5_24", xs = "_copy_at4c5_28", Ns = "_title_at4c5_36", Es = "_subtitle_at4c5_37", Ss = "_trailing_at4c5_59", Cs = "_wash_at4c5_65", $s = "_panel_at4c5_69", G = {
  row: ws,
  interactive: ks,
  copy: xs,
  title: Ns,
  subtitle: Es,
  trailing: Ss,
  wash: Cs,
  panel: $s
};
function _l({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  surface: r,
  onClick: s,
  href: i,
  id: l,
  style: c,
  "aria-label": d,
  className: m
}) {
  const h = J(), _ = r ?? h, f = i != null || s != null, u = [G.row, f && G.interactive, G[_], m].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    bt,
    {
      as: i != null ? "a" : f ? "button" : "div",
      level: "subtle",
      surface: _,
      id: l,
      style: c,
      className: u,
      href: i,
      "aria-label": d,
      type: i == null && f ? "button" : void 0,
      onClick: s,
      children: [
        e,
        /* @__PURE__ */ k("span", { className: G.copy, children: [
          /* @__PURE__ */ a("span", { className: G.title, children: t }),
          n != null ? /* @__PURE__ */ a("span", { className: G.subtitle, children: n }) : null
        ] }),
        o != null ? /* @__PURE__ */ a("span", { className: G.trailing, children: o }) : null
      ]
    }
  );
}
const Ls = "_overlay_12lq0_4", js = "_dialog_12lq0_16", Bs = "_header_12lq0_28", Is = "_title_12lq0_37", Rs = "_body_12lq0_48", Ms = "_footer_12lq0_56", te = {
  overlay: Ls,
  dialog: js,
  header: Bs,
  title: Is,
  body: Rs,
  footer: Ms
};
function ml({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  dismissible: r = !0,
  children: s,
  footer: i
}) {
  const l = z(), c = C(null), d = Aa(e);
  return Be(e), Me(e), Ie(r ? t : () => {
  }, e && d), Re(c, e && d), j(() => {
    !e || !d || c.current?.focus({ preventScroll: !0 });
  }, [e, d]), e ? je(
    /* @__PURE__ */ a(Ae, { value: "panel", children: /* @__PURE__ */ a(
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
                /* @__PURE__ */ a("h2", { id: l, className: te.title, children: n }),
                r ? /* @__PURE__ */ a(
                  pe,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ k("div", { className: te.body, children: [
                o != null && o !== "" ? /* @__PURE__ */ a(re, { as: "p", variant: "ui-body-sm", children: o }) : null,
                s
              ] }),
              i != null ? /* @__PURE__ */ a("div", { className: te.footer, children: i }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  ) : null;
}
const Ds = "_notice_1kjg4_1", Ts = "_icon_1kjg4_13", Fs = "_info_1kjg4_25", As = "_warning_1kjg4_29", Hs = "_error_1kjg4_33", Os = "_copy_1kjg4_37", qs = "_title_1kjg4_46", Ws = "_action_1kjg4_50", ne = {
  notice: Ds,
  icon: Ts,
  info: Fs,
  warning: As,
  error: Hs,
  copy: Os,
  title: qs,
  action: Ws
}, Ps = {
  info: ko,
  warning: bo,
  error: yo
};
function hl({ tone: e, title: t, body: n, action: o, className: r }) {
  const s = Ps[e], i = e === "error", l = [ne.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    bt,
    {
      level: "featured",
      className: l,
      role: i ? "alert" : "status",
      ...i ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ a("span", { className: [ne.icon, ne[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ a(s, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ k("span", { className: ne.copy, children: [
          t ? /* @__PURE__ */ a(re, { as: "span", variant: "ui-body-sm", className: ne.title, children: t }) : null,
          /* @__PURE__ */ a(re, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ a("span", { className: ne.action, children: o }) : null
      ]
    }
  );
}
function pl({ address: e, className: t }) {
  const n = pr(e);
  return /* @__PURE__ */ a(re, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const Vs = "_root_10lop_1", zs = "_group_10lop_15", ot = {
  root: Vs,
  group: zs
};
function gl({ value: e, className: t }) {
  const n = [ot.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, children: gr(e).map((o, r) => /* @__PURE__ */ a("span", { className: ot.group, children: o }, r)) });
}
const Zs = "_copy_in4cf_1", Us = "_icon_in4cf_25", Xs = "_copied_in4cf_30", Ne = {
  copy: Zs,
  icon: Us,
  copied: Xs
}, Ks = 2e3;
function yl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, s] = L(!1), i = C(null);
  j(() => () => {
    i.current && clearTimeout(i.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    s(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => s(!1), Ks);
  }
  const c = [Ne.copy, r && Ne.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ a(mo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ a(po, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ye = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, Ys = ye["balance-roll-start"], Gs = ye["balance-roll"], wt = ye["balance-stagger"], rt = ye["balance-fold"], Qs = ye["balance-settle"];
function Js() {
  return Ys;
}
function kt() {
  return Gs;
}
const ei = "_root_1ps7r_3", ti = "_digitColumn_1ps7r_13", ni = "_digitTrack_1ps7r_21", oi = "_digitTrackRoll_1ps7r_28", ri = "_digitHidden_1ps7r_37", ai = "_digitVisible_1ps7r_41", si = "_digitCell_1ps7r_46", ii = "_separator_1ps7r_53", li = "_separatorVisible_1ps7r_61", ci = "_paddingFold_1ps7r_70", di = "_collapsed_1ps7r_75", W = {
  root: ei,
  digitColumn: ti,
  digitTrack: ni,
  digitTrackRoll: oi,
  digitHidden: ri,
  digitVisible: ai,
  digitCell: si,
  separator: ii,
  separatorVisible: li,
  paddingFold: ci,
  collapsed: di
}, xt = 1;
function at(e) {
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
function st(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((s) => Number(s)),
    fracDigits: r.split("").map((s) => Number(s))
  };
}
function it(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Nt(e, t, n) {
  if (t !== "fromValue" || !n)
    return at(e).map((u, p, v) => {
      const y = v.slice(0, p).filter((w) => w.type === "digit").length;
      return u.type === "separator" ? { type: "separator", char: u.char, key: u.key, digitIndex: y, inFrom: !0, inTo: !0 } : {
        type: "digit",
        key: u.key,
        digitIndex: y,
        fromDigit: 0,
        toDigit: u.digit,
        inFrom: !0,
        inTo: !0
      };
    });
  const o = st(n), r = st(e), s = Math.max(o.intDigits.length, r.intDigits.length, 1), i = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < s ? u >= s - p.int : u - s < p.frac;
  for (; o.intDigits.length < s; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < s; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < i; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < i; ) r.fracDigits.push(0);
  const m = i > 0 ? `${it(r.intDigits)}.${"0".repeat(i)}` : it(r.intDigits), h = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return at(m).map((u) => {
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
function ui(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, s = t && !r, i = Math.max(0, n - rt + e.digitIndex * o);
  return {
    className: [W.paddingFold, !r && W.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${rt}ms`,
      transitionDelay: s ? `${i}ms` : void 0
    }
  };
}
function Et(e, t, n) {
  return t + Math.max(0, e - 1) * n + Qs;
}
function vl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = kt(),
  digitStaggerMs: r = wt
} = {}) {
  const s = Nt(e, t, n).filter((i) => i.type === "digit");
  return Et(s.length, o, r);
}
function fi(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + xt * 10 + n;
}
function _i() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function mi({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: s,
  digitStaggerMs: i,
  fold: l
}) {
  const c = e, d = fi(e, t), m = o ? d : c, h = o && d !== c;
  return /* @__PURE__ */ a(
    "span",
    {
      className: [W.digitColumn, r ? W.digitVisible : W.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(
        "span",
        {
          className: h ? `${W.digitTrack} ${W.digitTrackRoll}` : W.digitTrack,
          style: {
            "--digit-offset": m,
            transitionDuration: h ? `${s}ms` : void 0,
            transitionDelay: h ? `${n * i}ms` : void 0
          },
          children: Array.from({ length: (xt + 2) * 10 }, (_, f) => /* @__PURE__ */ a("span", { className: W.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function bl({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: s = 0,
  rollStartMs: i = Js(),
  rollDurationMs: l = kt(),
  digitStaggerMs: c = wt,
  onRollEnd: d
}) {
  const m = _i(), h = n && !m, [_, f] = L(!h || o === "fromValue"), [u, p] = L(!1), v = lt(
    () => Nt(e, o, r),
    [e, o, r]
  );
  j(() => {
    if (!h) {
      f(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), p(!1);
      let D = 0;
      const T = window.requestAnimationFrame(() => {
        D = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(T), window.cancelAnimationFrame(D);
      };
    }
    f(!1), p(!1);
    const g = s === 0 ? i : 0, $ = window.setTimeout(() => {
      f(!0), p(!0);
    }, g);
    return () => window.clearTimeout($);
  }, [h, o, i, s, e, r]);
  const y = C(d);
  j(() => {
    y.current = d;
  });
  const w = v.filter((g) => g.type === "digit").length;
  j(() => {
    if (!h) {
      y.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => y.current?.(),
      Et(w, l, c)
    );
    return () => window.clearTimeout(g);
  }, [h, u, l, c, w]);
  const x = [W.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: v.map((g) => {
    const $ = ui(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ a(
      mi,
      {
        fromDigit: g.fromDigit,
        toDigit: g.toDigit,
        digitIndex: g.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: $
      },
      g.key
    ) : /* @__PURE__ */ a(
      "span",
      {
        className: [W.separator, _ && W.separatorVisible, $?.className].filter(Boolean).join(" "),
        style: $?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: e });
}
const hi = "_glyph_8bioo_1", pi = {
  glyph: hi
};
function wl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ a(
    pe,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ a("span", { className: pi.glyph, children: n ? /* @__PURE__ */ a(So, { strokeWidth: 1.5 }) : /* @__PURE__ */ a(No, { strokeWidth: 1.5 }) }),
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
    const s = o.className ? `web3icons ${o.className}` : "web3icons";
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
        className: s
      },
      t
    );
  }
);
St.displayName = "BaseIcon";
const gi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = he(
    ({ variant: s = o, fallback: i, ...l }, c) => {
      const d = t[s];
      return d ? ue(
        St,
        { fallback: i, ...l, ref: c },
        Ct(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${s}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Ct(e) {
  return e.map((t, n) => {
    const [o, r, s] = t, { style: i, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...i && { style: i }
    }, d = s ? Ct(s) : void 0;
    return ue(o, c, d);
  });
}
const yi = {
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
}, vi = gi("TokenUSDC", yi), bi = "_badge_qlmjk_1", wi = "_md_qlmjk_10", ki = "_sm_qlmjk_15", xi = "_icon_qlmjk_20", Ee = {
  badge: bi,
  md: wi,
  sm: ki,
  icon: xi
};
function kl({ size: e = "md", className: t }) {
  const n = [Ee.badge, e === "sm" ? Ee.sm : Ee.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ a(vi, { variant: "branded", className: Ee.icon }) });
}
const Ni = "_tag_8jmbz_1", Ei = "_dot_8jmbz_18", Si = "_active_8jmbz_25", Ci = "_warning_8jmbz_26", $i = "_error_8jmbz_27", Li = "_neutral_8jmbz_28", ji = "_lavender_8jmbz_29", Te = {
  tag: Ni,
  dot: Ei,
  active: Si,
  warning: Ci,
  error: $i,
  neutral: Li,
  lavender: ji
};
function xl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ k("span", { className: [Te.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ a("span", { className: [Te.dot, Te[t]].join(" ") }),
    e
  ] });
}
const Bi = "_track_1nm82_1", Ii = "_trackWash_1nm82_11", Ri = "_trackPanel_1nm82_15", Mi = "_trackFit_1nm82_19", Di = "_trackFill_1nm82_24", Ti = "_trackScroll_1nm82_28", Fi = "_scroller_1nm82_34", Ai = "_scrollerFadeEnd_1nm82_45", Hi = "_scrollerFadeStart_1nm82_46", Oi = "_scrollerFadeBoth_1nm82_47", qi = "_scrollRow_1nm82_98", Wi = "_indicator_1nm82_105", Pi = "_indicatorScroll_1nm82_117", Vi = "_tab_1nm82_133", zi = "_tabScroll_1nm82_153", Zi = "_tabSm_1nm82_158", Ui = "_tabMd_1nm82_168", M = {
  track: Bi,
  trackWash: Ii,
  trackPanel: Ri,
  trackFit: Mi,
  trackFill: Di,
  trackScroll: Ti,
  scroller: Fi,
  scrollerFadeEnd: Ai,
  scrollerFadeStart: Hi,
  scrollerFadeBoth: Oi,
  scrollRow: qi,
  indicator: Wi,
  indicatorScroll: Pi,
  tab: Vi,
  tabScroll: zi,
  tabSm: Zi,
  tabMd: Ui
};
function Nl({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  width: r = "fit",
  layout: s = "equal",
  surface: i,
  panelIdPrefix: l,
  "aria-label": c,
  className: d
}) {
  const m = J(), h = i ?? m, _ = C(null), f = C(null), u = C(null), p = C([]), [v, y] = L({ left: 0, width: 0 }), [w, x] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((N) => N.id === t)
  ), $ = Math.max(e.length, 1), D = s === "scroll";
  me(() => {
    if (!D) return;
    function N() {
      const R = p.current[g];
      R && y({ left: R.offsetLeft, width: R.offsetWidth });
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
    const N = _.current, B = p.current[g];
    !N || !B || N.contains(document.activeElement) && (B.focus(), D && B.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [D, g]);
  function T(N) {
    const B = e[N];
    B && n(B.id);
  }
  function se(N) {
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
    h === "panel" ? M.trackPanel : M.trackWash,
    D ? M.trackScroll : r === "fill" ? M.trackFill : M.trackFit,
    d
  ].filter(Boolean).join(" "), q = l != null && l !== "", Z = e.map((N, B) => {
    const A = N.id === t, E = q ? `${l}-${N.id}` : void 0;
    return /* @__PURE__ */ a(
      "button",
      {
        ref: (I) => {
          p.current[B] = I;
        },
        type: "button",
        role: q ? "tab" : "radio",
        id: E ? `${E}-tab` : void 0,
        "data-selected": A ? "true" : void 0,
        "aria-selected": q ? A : void 0,
        "aria-checked": q ? void 0 : A,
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
  return /* @__PURE__ */ a(
    "div",
    {
      ref: _,
      className: P,
      role: q ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: se,
      style: { "--segment-count": $ },
      children: D ? /* @__PURE__ */ a(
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
            /* @__PURE__ */ a(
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
        /* @__PURE__ */ a(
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
const El = ct.shake;
export {
  pl as Address,
  gl as AddressGroups,
  al as AmountInput,
  qn as ArmadaLogo,
  nt as BOTTOM_SHEET_EXIT_MS,
  fl as BottomSheet,
  _n as Button,
  Ro as ClearButton,
  yl as CopyButton,
  ml as Dialog,
  cl as FlowFooter,
  Pa as FlowModalOverlay,
  dl as FlowShell,
  pe as IconButton,
  _l as ListRow,
  yr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  mt as MOBILE_LAYOUT_QUERY,
  Ca as ModalShell,
  La as ModalStepSwitch,
  hl as Notice,
  tl as NumericKeypad,
  bl as RollingBalanceValue,
  tt as SIDE_PANEL_EXIT_MS,
  Nl as SegmentedControl,
  ul as SidePanel,
  dt as Spinner,
  Yr as Steps,
  bt as Surface,
  ut as SurfaceContext,
  Ae as SurfaceProvider,
  xl as Tag,
  re as Text,
  el as TextArea,
  Ji as TextField,
  wl as ThemeToggle,
  kl as TokenBadge,
  Qi as Tooltip,
  _r as applyKeypadBackspace,
  fr as applyKeypadDecimal,
  ur as applyKeypadDigit,
  nl as applyKeypadKey,
  fs as bottomSheetExitMs,
  dr as formatAmountInputDisplay,
  ol as formatHash,
  gr as groupAddress,
  mr as hasActiveAmount,
  El as incompleteCtaShakeClass,
  sl as modalActionRowEnter,
  il as modalStepBodyEnter,
  ll as registerNestedDialog,
  vl as rollSettleMs,
  cr as sanitizeAmountEdit,
  ae as sanitizeAmountInput,
  pr as shortAddress,
  ns as sidePanelExitMs,
  hr as splitAddressForDisplay,
  xr as useAmountEntryMode,
  Be as useBodyScrollLock,
  Ie as useEscapeKey,
  Re as useFocusTrap,
  kr as useMobileLayout,
  Oe as useNestedDialogCount,
  rl as useNudgeShake,
  Aa as useRegisterNestedDialog,
  Me as useRestoreFocus,
  J as useSurfaceContext
};
