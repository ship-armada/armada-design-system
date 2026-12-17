import { jsx as s, jsxs as k, Fragment as _e } from "react/jsx-runtime";
import * as b from "react";
import { useMemo as dt, createContext as Mt, useContext as Dt, forwardRef as he, useId as V, useSyncExternalStore as Le, useRef as C, useState as L, useEffect as j, isValidElement as ut, cloneElement as Ft, useCallback as Ce, useLayoutEffect as me, Children as Tt, createElement as ue, Fragment as At } from "react";
import { useFloating as Ht, autoUpdate as zt, offset as Ot, flip as Wt, shift as qt } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const Pt = "_shake_1v9hx_2", ft = {
  shake: Pt
}, Vt = "_spinner_1yjf6_3", Zt = "_ring_1yjf6_10", Ut = "_md_1yjf6_14", Xt = "_sm_1yjf6_24", Gt = "_lavender_1yjf6_34", Kt = "_current_1yjf6_38", Yt = "_tick_1yjf6_42", Qt = "_tickSweep_1yjf6_1", ee = {
  spinner: Vt,
  ring: Zt,
  md: Ut,
  sm: Xt,
  lavender: Gt,
  current: Kt,
  tick: Yt,
  tickSweep: Qt,
  static: "_static_1yjf6_92"
}, Jt = { sm: 12, md: 24 };
function _t({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Jt[e], r = dt(() => Array.from({ length: o }, (i, l) => l), [o]), a = [ee.spinner, ee[e], ee[t], n === "static" ? ee.static : ""].filter(Boolean).join(" ");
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
const mt = Mt("wash");
function J() {
  return Dt(mt);
}
function He({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ s(mt.Provider, { value: e, children: t });
}
const en = "_btn_sjdk7_4", tn = "_sm_sjdk7_28", nn = "_md_sjdk7_35", on = "_lg_sjdk7_42", rn = "_leading_sjdk7_49", sn = "_trailing_sjdk7_52", an = "_icon_sjdk7_56", ln = "_primary_sjdk7_80", cn = "_hero_sjdk7_85", dn = "_secondary_sjdk7_95", un = "_panel_sjdk7_100", fn = "_ghost_sjdk7_105", _n = "_loading_sjdk7_110", mn = "_notReady_sjdk7_115", hn = "_disabled_sjdk7_120", P = {
  btn: en,
  sm: tn,
  md: nn,
  lg: on,
  leading: rn,
  trailing: sn,
  icon: an,
  primary: ln,
  hero: cn,
  secondary: dn,
  panel: un,
  ghost: fn,
  loading: _n,
  notReady: mn,
  disabled: hn
};
function pn({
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
  href: _,
  target: p,
  rel: h,
  onClick: f,
  type: u = "button",
  className: m
}) {
  const v = J(), y = n ?? v, w = a != null || i, x = c && !l, g = [
    P.btn,
    P[e],
    P[t],
    y === "panel" && P.panel,
    r != null && P.leading,
    w && P.trailing,
    i && P.loading,
    l && P.disabled,
    x && !i && P.notReady,
    m ?? ""
  ].filter(Boolean).join(" "), $ = (F) => {
    if (i || l) {
      F.preventDefault();
      return;
    }
    if (c) {
      F.preventDefault(), d?.();
      return;
    }
    f?.();
  }, D = /* @__PURE__ */ k(_e, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: P.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    w ? /* @__PURE__ */ s("span", { className: P.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ s(_t, { size: "sm", tone: "current" }) : a }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: g,
      href: l ? void 0 : _,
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
const gn = "_button_2bqdl_4", vn = "_circle_2bqdl_22", yn = "_sm_2bqdl_36", bn = "_md_2bqdl_52", wn = "_lg_2bqdl_57", kn = "_icon_2bqdl_62", xn = "_label_2bqdl_87", Nn = "_primary_2bqdl_91", En = "_hero_2bqdl_96", Sn = "_secondary_2bqdl_106", Cn = "_panel_2bqdl_111", $n = "_ghost_2bqdl_116", Ln = "_loading_2bqdl_121", jn = "_notReady_2bqdl_126", Rn = "_disabled_2bqdl_131", U = {
  button: gn,
  circle: vn,
  sm: yn,
  md: bn,
  lg: wn,
  icon: kn,
  label: xn,
  primary: Nn,
  hero: En,
  secondary: Sn,
  panel: Cn,
  ghost: $n,
  loading: Ln,
  notReady: jn,
  disabled: Rn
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
  onNotReadyClick: _,
  onClick: p,
  type: h = "button",
  className: f
}, u) {
  const m = J(), v = o ?? m, y = d && !c, w = [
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
      type: h,
      className: w,
      onClick: (g) => {
        if (l || c) {
          g.preventDefault();
          return;
        }
        if (d) {
          g.preventDefault(), _?.();
          return;
        }
        p?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": y ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: U.circle, children: /* @__PURE__ */ s("span", { className: U.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(_t, { size: "sm", tone: "current" }) : r }) }),
        a !== void 0 ? /* @__PURE__ */ s("span", { className: `${U.label} armada-text-ui-label-md`, children: a }) : null
      ]
    }
  );
});
function Bn(e) {
  return `armada-text-${e}`;
}
const In = "_root_14vmn_3", Mn = "_primary_14vmn_7", Dn = "_secondary_14vmn_11", Fn = "_muted_14vmn_15", Pe = {
  root: In,
  primary: Mn,
  secondary: Dn,
  muted: Fn
};
function oe({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const a = [Bn(e), Pe.root, Pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: a, ...r });
}
const Tn = "_gem_11k5t_3", An = "_deep_11k5t_10", Hn = "_current_11k5t_17", zn = "_auto_11k5t_24", On = "_wordmark_11k5t_31", Ve = {
  gem: Tn,
  deep: An,
  current: Hn,
  auto: zn,
  wordmark: On
}, Wn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], qn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Pn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const a = `${V().replace(/:/g, "")}-sunrise`, i = `url(#${a})`, l = [Ve[t], o].filter(Boolean).join(" ");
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
        Wn.map((d) => /* @__PURE__ */ s("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: qn, className: Ve.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ k("linearGradient", { id: a, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ht = "(hover: hover) and (pointer: fine)";
function Vn(e) {
  const t = window.matchMedia(ht);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Zn() {
  return window.matchMedia(ht).matches;
}
function Un() {
  return !0;
}
function Xn() {
  return Le(Vn, Zn, Un);
}
const Gn = "_wrapper_1tz4z_4", Kn = "_tooltip_1tz4z_10", Yn = "_enter_1tz4z_30", Qn = "_centered_1tz4z_47", Jn = "_centeredText_1tz4z_58", eo = "_rich_1tz4z_69", to = "_title_1tz4z_77", no = "_description_1tz4z_85", oo = "_bulletList_1tz4z_94", ro = "_bulletItem_1tz4z_103", so = "_bulletDot_1tz4z_109", ao = "_bulletText_1tz4z_118", io = "_action_1tz4z_126", lo = "_actionText_1tz4z_142", co = "_tail_1tz4z_154", H = {
  wrapper: Gn,
  tooltip: Kn,
  enter: Yn,
  centered: Qn,
  centeredText: Jn,
  rich: eo,
  title: to,
  description: no,
  bulletList: oo,
  bulletItem: ro,
  bulletDot: so,
  bulletText: ao,
  action: io,
  actionText: lo,
  tail: co
}, De = 8;
function cl(e) {
  const t = V(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, a = e.open !== void 0, i = Xn(), [l, c] = L(!1), d = a ? !!e.open : l, _ = () => c(!0), p = () => c(!1), { refs: h, floatingStyles: f, isPositioned: u, placement: m } = Ht({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Ot(De), Wt({ padding: De }), qt({ padding: De })],
    whileElementsMounted: zt
  });
  j(() => {
    if (a || i || !d) return;
    function x(g) {
      const $ = n.current;
      $ && (g.target instanceof Node && $.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", x), () => document.removeEventListener("pointerdown", x);
  }, [a, i, d]);
  const [v, y = "center"] = m.split("-"), w = (x) => {
    x.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: [H.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !a && i ? _ : void 0,
      onMouseLeave: !a && i ? p : void 0,
      onClick: !a && !i ? () => c((x) => !x) : void 0,
      onFocus: !a && i && !o ? _ : void 0,
      onBlur: !a && i && !o ? p : void 0,
      onFocusCapture: !a && i && o ? _ : void 0,
      onBlurCapture: !a && i && o ? p : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (x) => {
        n.current = x;
        const g = x?.querySelector("[data-tooltip-anchor]");
        h.setReference(g ?? x);
      },
      children: [
        uo(e.children, d && !o ? t : void 0),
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
            "data-align": y,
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
function uo(e, t) {
  if (!ut(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ft(n, { "aria-describedby": o || void 0 });
}
function fo({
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
const _o = /* @__PURE__ */ b.forwardRef(fo);
function mo({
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
const ho = /* @__PURE__ */ b.forwardRef(mo);
function po({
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
const go = /* @__PURE__ */ b.forwardRef(po);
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
    d: "m8.25 4.5 7.5 7.5-7.5 7.5"
  }));
}
const yo = /* @__PURE__ */ b.forwardRef(vo);
function bo({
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
const wo = /* @__PURE__ */ b.forwardRef(bo);
function ko({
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
const xo = /* @__PURE__ */ b.forwardRef(ko);
function No({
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
const Eo = /* @__PURE__ */ b.forwardRef(No);
function So({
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
const Co = /* @__PURE__ */ b.forwardRef(So);
function $o({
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
const Lo = /* @__PURE__ */ b.forwardRef($o);
function jo({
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
const Ro = /* @__PURE__ */ b.forwardRef(jo);
function Bo({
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
const ge = /* @__PURE__ */ b.forwardRef(Bo), Io = "_clear_1qww1_3", Mo = "_hidden_1qww1_22", Do = "_wash_1qww1_28", Fo = "_panel_1qww1_33", To = "_icon_1qww1_48", ae = {
  clear: Io,
  hidden: Mo,
  wash: Do,
  panel: Fo,
  icon: To
};
function Ao({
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
        ae.clear,
        e === "panel" ? ae.panel : ae.wash,
        n ? ae.hidden : "",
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
      children: /* @__PURE__ */ s(ge, { className: ae.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Ho = "_root_xeewa_4", zo = "_field_xeewa_12", Oo = "_input_xeewa_37", Wo = "_slot_xeewa_44", qo = "_label_xeewa_45", Po = "_labelled_xeewa_51", Vo = "_sizeMd_xeewa_55", Zo = "_sizeLg_xeewa_60", Uo = "_insetEnd_xeewa_67", Xo = "_surfaceWash_xeewa_79", Go = "_surfacePanel_xeewa_83", Ko = "_inputUi_xeewa_124", Yo = "_inputMono_xeewa_131", Qo = "_control_xeewa_171", Jo = "_floating_xeewa_192", T = {
  root: Ho,
  field: zo,
  input: Oo,
  slot: Wo,
  label: qo,
  labelled: Po,
  sizeMd: Vo,
  sizeLg: Zo,
  insetEnd: Uo,
  surfaceWash: Xo,
  surfacePanel: Go,
  inputUi: Ko,
  inputMono: Yo,
  control: Qo,
  floating: Jo
}, er = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, dl = he(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: a,
  clearable: i = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  hint: d,
  className: _,
  id: p,
  type: h = "text",
  value: f,
  defaultValue: u,
  label: m,
  onInput: v,
  disabled: y,
  "aria-label": w,
  "aria-describedby": x,
  ...g
}, $) {
  const D = J(), F = n ?? D, se = V(), q = V(), O = p ?? (m ? se : void 0), Z = [x, d != null && d !== "" ? q : void 0].filter(Boolean).join(" ") || void 0, N = String(f ?? "").length > 0, [R, A] = L(
    () => String(u ?? "").length > 0
  ), E = f !== void 0 ? N : R, B = /* @__PURE__ */ s(
    "input",
    {
      ...g,
      ref: $,
      id: O,
      type: h,
      value: f,
      defaultValue: u,
      disabled: y,
      "aria-label": m ? void 0 : w,
      "aria-describedby": Z,
      onInput: (I) => {
        f === void 0 && A(I.currentTarget.value.length > 0), v?.(I);
      },
      className: [T.input, o === "mono" ? T.inputMono : T.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k("span", { className: [T.root, _].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ k(
      "span",
      {
        className: [
          T.field,
          t === "lg" ? T.sizeLg : T.sizeMd,
          er[F],
          m ? T.labelled : "",
          m && E ? T.floating : "",
          i && !y || a ? T.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
          m ? /* @__PURE__ */ k("span", { className: T.control, children: [
            B,
            /* @__PURE__ */ s("label", { className: T.label, htmlFor: O, children: m })
          ] }) : B,
          i && !y ? /* @__PURE__ */ s(Ao, { surface: F, label: l, hidden: !N, onClear: c }) : null,
          a ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: a }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ s(oe, { id: q, as: "p", variant: "role-supporting", tone: "secondary", children: d }) : null
  ] });
}), tr = "_root_k3c5z_3", nr = "_input_k3c5z_10", or = "_surfaceWash_k3c5z_27", rr = "_surfacePanel_k3c5z_31", sr = "_count_k3c5z_71", ie = {
  root: tr,
  input: nr,
  surfaceWash: or,
  surfacePanel: rr,
  count: sr
};
function ul({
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
  const d = J(), _ = e ?? d, p = V(), h = r ?? p, f = V(), u = V(), m = String(i ?? "").length, v = t && a != null, y = n != null && n !== "", w = [l, y ? u : void 0, v ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [ie.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...c,
        id: h,
        value: i,
        maxLength: a,
        "aria-describedby": w,
        className: [ie.input, _ === "panel" ? ie.surfacePanel : ie.surfaceWash].join(" ")
      }
    ),
    y ? /* @__PURE__ */ s(oe, { id: u, as: "p", variant: "role-supporting", tone: "secondary", children: n }) : null,
    v ? /* @__PURE__ */ k("p", { id: f, className: ie.count, children: [
      m,
      "/",
      a
    ] }) : null
  ] });
}
const ar = "_root_1g6y0_3", ir = "_rootFullWidth_1g6y0_13", lr = "_key_1g6y0_17", cr = "_keyBackspace_1g6y0_54", dr = "_backspaceIcon_1g6y0_58", le = {
  root: ar,
  rootFullWidth: ir,
  key: lr,
  keyBackspace: cr,
  backspaceIcon: dr
}, ur = [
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
function fl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [le.root, n && le.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: ur.map((r) => {
    const a = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [le.key, a && le.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": a ? "Delete" : r === "." ? "Decimal point" : r,
        children: a ? /* @__PURE__ */ s(ho, { className: le.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function re(e) {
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
function fr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function _r(e, t) {
  const n = fr(e, t);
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
function mr(e, t) {
  return re(_r(e, t));
}
function hr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function pr(e, t) {
  return /^\d$/.test(t) ? re(`${e}${t}`) : re(e);
}
function gr(e) {
  return e ? e.includes(".") ? re(e) : re(`${e}.`) : "0.";
}
function vr(e) {
  return e ? re(e.slice(0, -1)) : "";
}
function _l(e, t) {
  return t === "backspace" ? vr(e) : t === "." ? gr(e) : pr(e, t);
}
function yr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const pt = "…", Ze = 8, Ue = 4, Xe = 4, Ge = 4, Ke = 6, Ye = 6;
function br(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ze + Ue + 3 ? null : { prefix: "", head: t.slice(0, Ze), tail: t.slice(-Ue) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Xe + Ge ? null : { prefix: "0x", head: n.slice(0, Xe), tail: n.slice(-Ge) };
  }
  return null;
}
function wr(e) {
  const t = br(e);
  return t ? `${t.prefix}${t.head}${pt}${t.tail}` : e;
}
function kr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function ml(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${pt}${t.slice(-Ye)}`;
}
const xr = 479, gt = `(max-width: ${xr}px)`;
function Nr(e) {
  const t = window.matchMedia(gt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Er() {
  return window.matchMedia(gt).matches;
}
function Sr() {
  return !1;
}
function Cr() {
  return Le(Nr, Er, Sr);
}
function $r(e = typeof window > "u" ? "" : window.location.search) {
  const t = Cr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Lr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hl() {
  const [e, t] = L(!1), n = Ce(() => {
    Lr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Ce((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const jr = "_root_n3nbl_3", Rr = "_keypad_n3nbl_10", Br = "_field_n3nbl_16", Ir = "_measure_n3nbl_31", Mr = "_display_n3nbl_44", Dr = "_input_n3nbl_45", Fr = "_fieldHasValue_n3nbl_71", Tr = "_displayActive_n3nbl_75", Ar = "_displayError_n3nbl_80", Hr = "_inputInert_n3nbl_101", zr = "_caret_n3nbl_105", Or = "_caretError_n3nbl_124", Wr = "_describedBy_n3nbl_145", z = {
  root: jr,
  keypad: Rr,
  field: Br,
  measure: Ir,
  display: Mr,
  input: Dr,
  fieldHasValue: Fr,
  displayActive: Tr,
  displayError: Ar,
  inputInert: Hr,
  caret: zr,
  caretError: Or,
  describedBy: Wr
};
function qr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Qe = 2, Pr = 2;
function Vr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), a = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -a;
  if (!n) {
    const p = e.value.slice(t) || "0", h = l.measureText(p);
    return c - h.actualBoundingBoxLeft - Qe - Pr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Qe;
}
function Je(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const pl = he(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: a = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: _
}, p) {
  const h = $r(), u = (a === "auto" ? h : a) === "keypad", m = V(), v = C(null), y = C(null), w = C(null), [x, g] = L(!1), [$, D] = L(0), [F, se] = L(null), q = hr(t), O = yr(t), Z = !!r, N = Ce(
    (E) => {
      v.current = E, Je(p, E), Je(l, E);
    },
    [p, l]
  ), R = C(!1);
  j(() => {
    if (R.current) return;
    if (!i || u) {
      R.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      R.current = !0;
      const B = v.current;
      B?.focus({ preventScroll: !0 }), B && document.activeElement === B && g(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [i, u]);
  const A = Ce(() => {
    const E = v.current;
    if (!E) return;
    const B = Vr(E);
    D((I) => Math.abs(I - B) < 0.5 ? I : B);
  }, []);
  return j(() => {
    if (!x) return;
    const E = () => {
      document.activeElement === v.current && A();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [x, A]), me(() => {
    x && A();
  }, [x, q, F, A]), me(() => {
    const E = y.current, B = w.current;
    if (!E || !B) return;
    const I = () => {
      const be = getComputedStyle(E), Rt = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), Bt = E.clientWidth - Rt, It = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), We = qr(B.scrollWidth, Bt, It);
      se((qe) => qe === We ? qe : We);
    };
    I();
    const ye = new ResizeObserver(I);
    return ye.observe(E), () => ye.disconnect();
  }, [q]), /* @__PURE__ */ k(
    "div",
    {
      ref: y,
      className: [z.root, u ? z.keypad : "", c ? ft.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [z.field, O ? z.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: w, className: z.measure, "aria-hidden": !0, children: q || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [z.display, O ? z.displayActive : "", Z ? z.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: O ? q : "0"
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
                  className: [z.input, u ? z.inputInert : ""].filter(Boolean).join(" "),
                  value: q,
                  onChange: (E) => n(mr(E.target.value, q)),
                  "aria-label": o,
                  "aria-invalid": Z || void 0,
                  "aria-describedby": Z ? m : void 0,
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
                  className: [z.caret, Z ? z.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        Z ? /* @__PURE__ */ s("span", { id: m, className: z.describedBy, children: r }) : null
      ]
    }
  );
}), Zr = "_container_1w8ub_3", Ur = "_headerRow_1w8ub_10", Xr = "_stepName_1w8ub_16", Gr = "_stepCount_1w8ub_25", Kr = "_progressBar_1w8ub_34", Yr = "_segment_1w8ub_40", Qr = "_active_1w8ub_47", Jr = "_error_1w8ub_51", es = "_confirmed_1w8ub_55", X = {
  container: Zr,
  headerRow: Ur,
  stepName: Xr,
  stepCount: Gr,
  progressBar: Kr,
  segment: Yr,
  active: Qr,
  error: Jr,
  confirmed: es
};
function ts({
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
      const d = c < t, _ = [
        X.segment,
        n === "confirmed" && X.confirmed,
        n === "error" && d && X.error,
        n === "default" && d && X.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: _ }, c);
    }) })
  ] });
}
const ns = "_srOnly_1kuax_3", os = {
  srOnly: ns
}, rs = 220, ss = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, as = "_shell_1v0r1_3", is = "_shellSimple_1v0r1_18", ls = "_shellImmersive_1v0r1_27", cs = "_headerImmersive_1v0r1_32", ds = "_headerSideSlot_1v0r1_40", us = "_back_1v0r1_41", fs = "_headerCenter_1v0r1_42", _s = "_close_1v0r1_46", ms = "_contentImmersive_1v0r1_52", hs = "_contentExit_1v0r1_58", ps = "_stepBodyEnter_1v0r1_65", gs = "_actionRowEnter_1v0r1_66", vs = "_headerExit_1v0r1_72", ys = "_header_1v0r1_32", bs = "_headerSimple_1v0r1_114", ws = "_headerTitle_1v0r1_136", ks = "_backIcon_1v0r1_184", xs = "_headerNoSteps_1v0r1_230", Ns = "_logoSlot_1v0r1_234", Es = "_logo_1v0r1_234", Ss = "_stepsWrap_1v0r1_245", Cs = "_content_1v0r1_52", $s = "_contentSimple_1v0r1_261", Ls = "_stepShell_1v0r1_280", js = "_stepShellFollowup_1v0r1_288", Rs = "_stepShellExit_1v0r1_292", S = {
  shell: as,
  shellSimple: is,
  shellImmersive: ls,
  headerImmersive: cs,
  headerSideSlot: ds,
  back: us,
  headerCenter: fs,
  close: _s,
  contentImmersive: ms,
  contentExit: hs,
  stepBodyEnter: ps,
  actionRowEnter: gs,
  headerExit: vs,
  header: ys,
  headerSimple: bs,
  headerTitle: ws,
  backIcon: ks,
  headerNoSteps: xs,
  logoSlot: Ns,
  logo: Es,
  stepsWrap: Ss,
  content: Cs,
  contentSimple: $s,
  stepShell: Ls,
  stepShellFollowup: js,
  stepShellExit: Rs
}, gl = S.actionRowEnter, vl = S.stepBodyEnter;
function Bs({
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
  exiting: _ = !1,
  onClose: p,
  closeButtonRef: h,
  children: f
}) {
  const u = C(null), m = h ?? u, v = i === "simple", y = l === "immersive", w = [
    S.header,
    (a || v) && S.headerNoSteps,
    v && S.headerSimple,
    y && S.headerImmersive,
    _ && S.headerExit
  ].filter(Boolean).join(" "), x = [
    S.shell,
    v && S.shellSimple,
    y && S.shellImmersive
  ].filter(Boolean).join(" "), g = [
    S.content,
    v && S.contentSimple,
    y && S.contentImmersive,
    _ && S.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ s(
    pe,
    {
      ref: m,
      variant: y ? "secondary" : "ghost",
      size: "sm",
      className: y ? S.close : void 0,
      icon: /* @__PURE__ */ s(ge, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: p
    }
  );
  return /* @__PURE__ */ k("div", { className: x, style: _ ? ss : void 0, children: [
    /* @__PURE__ */ s("header", { className: w, children: v ? /* @__PURE__ */ k(_e, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(_o, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: y ? os.srOnly : S.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ k(_e, { children: [
      /* @__PURE__ */ s("div", { className: S.logoSlot, children: /* @__PURE__ */ s(Pn, { variant: "mark", tone: "auto", className: S.logo }) }),
      a ? null : /* @__PURE__ */ s("div", { className: S.stepsWrap, children: /* @__PURE__ */ s(
        ts,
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
function Is() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ms({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), a = C(e), i = C("idle"), l = C(null), [c, d] = L(e), [_, p] = L(t), [h, f] = L("idle"), [u, m] = L(!1);
  function v(w) {
    r.current = w, a.current = w, i.current = "idle", d(w), p(o.current), f("idle");
  }
  me(() => {
    if (n || Is()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && m(!0), v(e);
      return;
    }
    e !== r.current && (a.current = e, i.current !== "exit" && (i.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, m(!0), v(a.current);
    }, rs)));
  }, [e, n]), me(() => {
    h === "idle" && e === c && p(t);
  }, [t, h, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const y = [
    S.stepShell,
    h === "exit" ? S.stepShellExit : "",
    u && h !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "div",
    {
      className: y,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let fe = 0, Se = null;
function Ds() {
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
function Fs() {
  if (fe = Math.max(0, fe - 1), fe > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Re(e) {
  j(() => {
    if (e)
      return Ds(), Fs;
  }, [e]);
}
const ne = [];
let $e = !1;
function vt(e) {
  if (e.key !== "Escape") return;
  const t = ne[ne.length - 1];
  t && (e.preventDefault(), t());
}
function Ts() {
  $e || ($e = !0, document.addEventListener("keydown", vt));
}
function As() {
  ne.length === 0 && $e && (document.removeEventListener("keydown", vt), $e = !1);
}
function Be(e, t = !0) {
  const n = C(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return ne.push(o), Ts(), () => {
      const r = ne.indexOf(o);
      r >= 0 && ne.splice(r, 1), As();
    };
  }, [t]);
}
const Hs = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function zs(e) {
  return Array.from(e.querySelectorAll(Hs)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Ie(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const a = zs(e.current);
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
let Os = 0, ze = 0;
const Ae = /* @__PURE__ */ new Set();
function yt(e) {
  return Ae.add(e), () => Ae.delete(e);
}
function et() {
  return ze;
}
function bt() {
  Ae.forEach((e) => e());
}
function wt() {
  const e = ++Os;
  return Q.push(e), ze = Q.length, bt(), e;
}
function kt(e) {
  const t = Q.indexOf(e);
  t >= 0 && Q.splice(t, 1), ze = Q.length, bt();
}
function Ws() {
  return Q[Q.length - 1] ?? 0;
}
function yl() {
  const e = wt();
  return () => kt(e);
}
function qs(e) {
  const t = Le(yt, Ws, () => 0), [n, o] = L(0);
  return j(() => {
    if (!e) return;
    const r = wt();
    return o(r), () => {
      kt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function Oe() {
  return Le(yt, et, et);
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
const Ps = "_overlay_16axk_3", Vs = "_overlaySkipEnter_16axk_25", Zs = "_overlayExiting_16axk_30", Us = "_dialog_16axk_43", we = {
  overlay: Ps,
  overlaySkipEnter: Vs,
  overlayExiting: Zs,
  dialog: Us
};
function Xs({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: a
}) {
  const i = C(null), l = Oe(), c = l === 0;
  Re(!0), Me(!0), Be(n, !t), Ie(i, c && !t), j(() => {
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
const Gs = "_root_r2z1w_4", Ks = "_slot_r2z1w_11", Ys = "_rootStack_r2z1w_18", ke = {
  root: Gs,
  slot: Ks,
  rootStack: Ys
};
function xe({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    pn,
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
function Qs(e) {
  return e.variant !== "ghost" ? e : (console.warn("FlowFooter: the secondary action cannot be ghost."), { ...e, variant: "secondary" });
}
function bl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ke.root, o === "stack" && ke.rootStack, n].filter(Boolean).join(" "), a = t ? Qs(t) : void 0;
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: r, children: [
    /* @__PURE__ */ s(xe, { action: e, fallback: "primary" }),
    a ? /* @__PURE__ */ s(xe, { action: a, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: r, children: [
    a ? /* @__PURE__ */ s("div", { className: ke.slot, children: /* @__PURE__ */ s(xe, { action: a, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: ke.slot, children: /* @__PURE__ */ s(xe, { action: e, fallback: "primary" }) })
  ] });
}
const Js = "_stepColumn_mpztm_4", ea = "_stepColumnFill_mpztm_13", tt = {
  stepColumn: Js,
  stepColumnFill: ea
};
function wl({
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
  headerCenter: _,
  onBack: p,
  fill: h = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [tt.stepColumn, h && tt.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(Xs, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    Bs,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: a,
      hideSteps: i,
      exiting: l,
      chrome: d,
      headerCenter: _,
      onBack: p,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ s(Ms, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const ta = "_scrim_1luaq_3", na = "_scrimExit_1luaq_13", oa = "_panel_1luaq_17", ra = "_panelExit_1luaq_34", sa = "_header_1luaq_38", aa = "_title_1luaq_50", ia = "_body_1luaq_64", Y = {
  scrim: ta,
  scrimExit: na,
  panel: oa,
  panelExit: ra,
  header: sa,
  title: aa,
  body: ia
}, nt = 240;
function la() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function kl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: a,
  bodyClassName: i,
  children: l
}) {
  const c = V(), d = C(null), [_, p] = L(e), [h, f] = L(!1), u = Oe(), m = u === 0;
  if (Re(e || h), Me(_), Be(t, _ && !h), Ie(d, _ && m), j(() => {
    if (e) {
      p(!0), f(!1);
      return;
    }
    if (!_) return;
    const y = la();
    if (y === 0) {
      p(!1), f(!1);
      return;
    }
    f(!0);
    const w = window.setTimeout(() => {
      p(!1), f(!1);
    }, y);
    return () => window.clearTimeout(w);
  }, [e, _]), j(() => {
    !_ || h || !e || !m || d.current?.focus({ preventScroll: !0 });
  }, [_, h, e, m]), !_) return null;
  const v = [Y.panel, r, h && Y.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(He, { value: "panel", children: /* @__PURE__ */ s(
      "div",
      {
        className: [Y.scrim, h && Y.scrimExit].filter(Boolean).join(" "),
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
              n ? /* @__PURE__ */ k("div", { className: [Y.header, a].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: Y.title, children: n }),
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
              /* @__PURE__ */ s("div", { className: [Y.body, i].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const ca = "_scrim_1n038_3", da = "_scrimExit_1n038_17", ua = "_sheet_1n038_21", fa = "_sheetExit_1n038_42", _a = "_handleRow_1n038_46", ma = "_handle_1n038_46", ha = "_header_1n038_60", pa = "_title_1n038_70", ga = "_body_1n038_84", G = {
  scrim: ca,
  scrimExit: da,
  sheet: ua,
  sheetExit: fa,
  handleRow: _a,
  handle: ma,
  header: ha,
  title: pa,
  body: ga
}, ot = 320;
function va() {
  return typeof window > "u" ? ot : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ot;
}
function xl({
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
  const _ = V(), p = C(null), [h, f] = L(e), [u, m] = L(!1), v = C(n);
  v.current = n;
  const y = Oe(), w = y === 0;
  if (Re(e || u), Me(h), Be(t, h && !u), Ie(p, h && w), j(() => {
    if (e) {
      f(!0), m(!1);
      return;
    }
    if (!h) return;
    const g = va();
    if (g === 0) {
      f(!1), m(!1), v.current?.();
      return;
    }
    m(!0);
    const $ = window.setTimeout(() => {
      f(!1), m(!1), v.current?.();
    }, g);
    return () => window.clearTimeout($);
  }, [e, h]), j(() => {
    !h || u || !e || !w || p.current?.focus({ preventScroll: !0 });
  }, [h, u, e, w]), !h) return null;
  const x = [G.sheet, i, u && G.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(He, { value: "panel", children: /* @__PURE__ */ s(
      "div",
      {
        className: [G.scrim, u && G.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? _ : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": y > 0 ? !0 : void 0,
            className: x,
            tabIndex: -1,
            ref: p,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ s("div", { className: G.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: G.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [G.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: _, className: G.title, children: o }),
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
              /* @__PURE__ */ s("div", { className: [G.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const ya = "_surface_137qj_1", ba = "_pass_137qj_13", wa = "_hero_137qj_20", ka = "_featured_137qj_25", xa = "_subtle_137qj_30", Na = "_item_137qj_35", Ea = "_subtlePanel_137qj_40", Sa = "_itemPanel_137qj_44", ce = {
  surface: ya,
  pass: ba,
  hero: wa,
  featured: ka,
  subtle: xa,
  item: Na,
  subtlePanel: Ea,
  itemPanel: Sa
};
function Ca(e) {
  const t = e.trim();
  return t.includes("(") || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(t) ? t : t.startsWith("--") ? `var(${t})` : t.startsWith("primitives-") || t.startsWith("semantic-") ? `var(--${t})` : `var(--primitives-${t})`;
}
function xt({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  nestedPad: r,
  style: a,
  children: i,
  ...l
}) {
  const c = J(), _ = (t ?? (e === "subtle" || e === "item" ? c : "wash")) === "panel", p = [
    ce.surface,
    ce[e],
    _ && e === "subtle" && ce.subtlePanel,
    _ && e === "item" && ce.itemPanel,
    o
  ].filter(Boolean).join(" "), h = r ? { ...a, "--surface-nested-pad": Ca(r) } : a;
  return /* @__PURE__ */ s(n, { className: p, style: h, ...l, children: /* @__PURE__ */ s("span", { className: ce.pass, children: i }) });
}
const $a = "_row_zde3h_4", La = "_interactive_zde3h_24", ja = "_copy_zde3h_28", Ra = "_title_zde3h_36", Ba = "_subtitle_zde3h_37", Ia = "_trailing_zde3h_49", Ma = "_end_zde3h_54", Da = "_chevron_zde3h_61", Fa = "_wash_zde3h_69", Ta = "_panel_zde3h_73", K = {
  row: $a,
  interactive: La,
  copy: ja,
  title: Ra,
  subtitle: Ba,
  trailing: Ia,
  end: Ma,
  chevron: Da,
  wash: Fa,
  panel: Ta
};
function Nl({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  chevron: r = !0,
  surface: a,
  onClick: i,
  href: l,
  id: c,
  nestedPad: d,
  style: _,
  "aria-label": p,
  className: h
}) {
  const f = J(), u = a ?? f, m = l != null || i != null, v = m && r, y = [K.row, m && K.interactive, K[u], h].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    xt,
    {
      as: l != null ? "a" : m ? "button" : "div",
      level: "subtle",
      surface: u,
      id: c,
      nestedPad: d,
      style: _,
      className: y,
      href: l,
      "aria-label": p,
      type: l == null && m ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ k("span", { className: K.copy, children: [
          /* @__PURE__ */ s("span", { className: `${K.title} armada-text-role-row-title`, children: t }),
          n != null ? /* @__PURE__ */ s("span", { className: `${K.subtitle} armada-text-role-meta`, children: n }) : null
        ] }),
        o != null || v ? /* @__PURE__ */ k("span", { className: K.end, children: [
          o != null ? /* @__PURE__ */ s("span", { className: K.trailing, children: o }) : null,
          v ? /* @__PURE__ */ s(yo, { className: K.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Aa = "_overlay_119tq_4", Ha = "_dialog_119tq_16", za = "_header_119tq_28", Oa = "_title_119tq_37", Wa = "_body_119tq_44", qa = "_footer_119tq_52", te = {
  overlay: Aa,
  dialog: Ha,
  header: za,
  title: Oa,
  body: Wa,
  footer: qa
};
function El({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  dismissible: r = !0,
  children: a,
  footer: i
}) {
  const l = V(), c = C(null), d = qs(e);
  return Re(e), Me(e), Be(r ? t : () => {
  }, e && d), Ie(c, e && d), j(() => {
    !e || !d || c.current?.focus({ preventScroll: !0 });
  }, [e, d]), e ? je(
    /* @__PURE__ */ s(He, { value: "panel", children: /* @__PURE__ */ s(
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
            onClick: (_) => _.stopPropagation(),
            children: [
              /* @__PURE__ */ k("div", { className: te.header, children: [
                /* @__PURE__ */ s("h2", { id: l, className: `${te.title} armada-text-role-title`, children: n }),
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
                o != null && o !== "" ? /* @__PURE__ */ s(oe, { as: "p", variant: "ui-body-sm", children: o }) : null,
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
const Pa = "_notice_x8lsl_1", Va = "_icon_x8lsl_13", Za = "_info_x8lsl_25", Ua = "_warning_x8lsl_29", Xa = "_error_x8lsl_33", Ga = "_copy_x8lsl_37", Ka = "_action_x8lsl_46", de = {
  notice: Pa,
  icon: Va,
  info: Za,
  warning: Ua,
  error: Xa,
  copy: Ga,
  action: Ka
}, Ya = {
  info: Co,
  warning: Eo,
  error: xo
};
function Qa({ tone: e, title: t, body: n, action: o, className: r }) {
  const a = Ya[e], i = e === "error", l = [de.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    xt,
    {
      level: "featured",
      className: l,
      role: i ? "alert" : "status",
      ...i ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [de.icon, de[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(a, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ k("span", { className: de.copy, children: [
          t ? /* @__PURE__ */ s(oe, { as: "span", variant: "role-title", children: t }) : null,
          /* @__PURE__ */ s(oe, { as: "span", variant: "role-supporting", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: de.action, children: o }) : null
      ]
    }
  );
}
const Ja = "_stack_qd7rp_1", ei = {
  stack: Ja
}, Fe = { error: 0, warning: 1, info: 2 };
function Sl({ children: e, className: t }) {
  const n = Tt.toArray(e).sort((o, r) => rt(o) - rt(r));
  return /* @__PURE__ */ s("div", { className: [ei.stack, t].filter(Boolean).join(" "), children: n });
}
function rt(e) {
  if (!ut(e) || e.type !== Qa) return Fe.info + 1;
  const t = e.props.tone;
  return t != null ? Fe[t] : Fe.info + 1;
}
function Cl({ address: e, className: t }) {
  const n = wr(e);
  return /* @__PURE__ */ s(oe, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const ti = "_root_10lop_1", ni = "_group_10lop_15", st = {
  root: ti,
  group: ni
};
function $l({ value: e, className: t }) {
  const n = [st.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: kr(e).map((o, r) => /* @__PURE__ */ s("span", { className: st.group, children: o }, r)) });
}
const oi = "_copy_in4cf_1", ri = "_icon_in4cf_25", si = "_copied_in4cf_30", Ne = {
  copy: oi,
  icon: ri,
  copied: si
}, ai = 2e3;
function Ll({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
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
    a(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => a(!1), ai);
  }
  const c = [Ne.copy, r && Ne.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(go, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(wo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ve = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, ii = ve["balance-roll-start"], li = ve["balance-roll"], Nt = ve["balance-stagger"], at = ve["balance-fold"], ci = ve["balance-settle"];
function di() {
  return ii;
}
function Et() {
  return li;
}
const ui = "_root_b6o2y_3", fi = "_digitColumn_b6o2y_13", _i = "_digitTrack_b6o2y_21", mi = "_digitTrackRoll_b6o2y_28", hi = "_digitHidden_b6o2y_37", pi = "_digitVisible_b6o2y_41", gi = "_digitCell_b6o2y_46", vi = "_separator_b6o2y_53", yi = "_separatorVisible_b6o2y_61", bi = "_paddingFold_b6o2y_70", wi = "_collapsed_b6o2y_75", W = {
  root: ui,
  digitColumn: fi,
  digitTrack: _i,
  digitTrackRoll: mi,
  digitHidden: hi,
  digitVisible: pi,
  digitCell: gi,
  separator: vi,
  separatorVisible: yi,
  paddingFold: bi,
  collapsed: wi
}, St = 1;
function it(e) {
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
function lt(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((a) => Number(a)),
    fracDigits: r.split("").map((a) => Number(a))
  };
}
function ct(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Ct(e, t, n) {
  if (t !== "fromValue" || !n)
    return it(e).map((u, m, v) => {
      const y = v.slice(0, m).filter((w) => w.type === "digit").length;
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
  const o = lt(n), r = lt(e), a = Math.max(o.intDigits.length, r.intDigits.length, 1), i = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, m) => u < a ? u >= a - m.int : u - a < m.frac;
  for (; o.intDigits.length < a; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < a; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < i; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < i; ) r.fracDigits.push(0);
  const _ = i > 0 ? `${ct(r.intDigits)}.${"0".repeat(i)}` : ct(r.intDigits), p = [...o.intDigits, ...o.fracDigits], h = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return it(_).map((u) => {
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
    const m = {
      type: "digit",
      key: u.key,
      digitIndex: f,
      fromDigit: p[f] ?? 0,
      toDigit: h[f] ?? 0,
      inFrom: d(f, l),
      inTo: d(f, c)
    };
    return f += 1, m;
  });
}
function ki(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, a = t && !r, i = Math.max(0, n - at + e.digitIndex * o);
  return {
    className: [W.paddingFold, !r && W.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${at}ms`,
      transitionDelay: a ? `${i}ms` : void 0
    }
  };
}
function $t(e, t, n) {
  return t + Math.max(0, e - 1) * n + ci;
}
function jl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = Et(),
  digitStaggerMs: r = Nt
} = {}) {
  const a = Ct(e, t, n).filter((i) => i.type === "digit");
  return $t(a.length, o, r);
}
function xi(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + St * 10 + n;
}
function Ni() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ei({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: a,
  digitStaggerMs: i,
  fold: l
}) {
  const c = e, d = xi(e, t), _ = o ? d : c, p = o && d !== c;
  return /* @__PURE__ */ s(
    "span",
    {
      className: [W.digitColumn, r ? W.digitVisible : W.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ s(
        "span",
        {
          className: p ? `${W.digitTrack} ${W.digitTrackRoll}` : W.digitTrack,
          style: {
            "--digit-offset": _,
            transitionDuration: p ? `${a}ms` : void 0,
            transitionDelay: p ? `${n * i}ms` : void 0
          },
          children: Array.from({ length: (St + 2) * 10 }, (h, f) => /* @__PURE__ */ s("span", { className: W.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function Rl({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: a = 0,
  rollStartMs: i = di(),
  rollDurationMs: l = Et(),
  digitStaggerMs: c = Nt,
  onRollEnd: d
}) {
  const _ = Ni(), p = n && !_, [h, f] = L(!p || o === "fromValue"), [u, m] = L(!1), v = dt(
    () => Ct(e, o, r),
    [e, o, r]
  );
  j(() => {
    if (!p) {
      f(!0), m(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), m(!1);
      let D = 0;
      const F = window.requestAnimationFrame(() => {
        D = window.requestAnimationFrame(() => m(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(D);
      };
    }
    f(!1), m(!1);
    const g = a === 0 ? i : 0, $ = window.setTimeout(() => {
      f(!0), m(!0);
    }, g);
    return () => window.clearTimeout($);
  }, [p, o, i, a, e, r]);
  const y = C(d);
  j(() => {
    y.current = d;
  });
  const w = v.filter((g) => g.type === "digit").length;
  j(() => {
    if (!p) {
      y.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => y.current?.(),
      $t(w, l, c)
    );
    return () => window.clearTimeout(g);
  }, [p, u, l, c, w]);
  const x = [W.root, t].filter(Boolean).join(" ");
  return p ? /* @__PURE__ */ s("span", { className: x, "aria-label": e, children: v.map((g) => {
    const $ = ki(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ s(
      Ei,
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
        className: [W.separator, h && W.separatorVisible, $?.className].filter(Boolean).join(" "),
        style: $?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: x, "aria-label": e, children: e });
}
const Si = "_glyph_8bioo_1", Ci = {
  glyph: Si
};
function Bl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    pe,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: Ci.glyph, children: n ? /* @__PURE__ */ s(Ro, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(Lo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const Lt = he(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ue("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ue(At, null, n);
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
Lt.displayName = "BaseIcon";
const $i = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = he(
    ({ variant: a = o, fallback: i, ...l }, c) => {
      const d = t[a];
      return d ? ue(
        Lt,
        { fallback: i, ...l, ref: c },
        jt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${a}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function jt(e) {
  return e.map((t, n) => {
    const [o, r, a] = t, { style: i, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...i && { style: i }
    }, d = a ? jt(a) : void 0;
    return ue(o, c, d);
  });
}
const Li = {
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
}, ji = $i("TokenUSDC", Li), Ri = "_badge_qlmjk_1", Bi = "_md_qlmjk_10", Ii = "_sm_qlmjk_15", Mi = "_icon_qlmjk_20", Ee = {
  badge: Ri,
  md: Bi,
  sm: Ii,
  icon: Mi
};
function Il({ size: e = "md", className: t }) {
  const n = [Ee.badge, e === "sm" ? Ee.sm : Ee.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(ji, { variant: "branded", className: Ee.icon }) });
}
const Di = "_tag_8jmbz_1", Fi = "_dot_8jmbz_18", Ti = "_active_8jmbz_25", Ai = "_warning_8jmbz_26", Hi = "_error_8jmbz_27", zi = "_neutral_8jmbz_28", Oi = "_lavender_8jmbz_29", Te = {
  tag: Di,
  dot: Fi,
  active: Ti,
  warning: Ai,
  error: Hi,
  neutral: zi,
  lavender: Oi
};
function Ml({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ k("span", { className: [Te.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Te.dot, Te[t]].join(" ") }),
    e
  ] });
}
const Wi = "_track_1jp4t_1", qi = "_trackWash_1jp4t_11", Pi = "_trackPanel_1jp4t_15", Vi = "_trackFit_1jp4t_19", Zi = "_trackFill_1jp4t_24", Ui = "_trackScroll_1jp4t_28", Xi = "_scroller_1jp4t_34", Gi = "_scrollerFadeEnd_1jp4t_45", Ki = "_scrollerFadeStart_1jp4t_46", Yi = "_scrollerFadeBoth_1jp4t_47", Qi = "_scrollRow_1jp4t_98", Ji = "_indicator_1jp4t_105", el = "_indicatorScroll_1jp4t_117", tl = "_tab_1jp4t_133", nl = "_tabScroll_1jp4t_153", ol = "_tabSm_1jp4t_158", rl = "_tabMd_1jp4t_168", M = {
  track: Wi,
  trackWash: qi,
  trackPanel: Pi,
  trackFit: Vi,
  trackFill: Zi,
  trackScroll: Ui,
  scroller: Xi,
  scrollerFadeEnd: Gi,
  scrollerFadeStart: Ki,
  scrollerFadeBoth: Yi,
  scrollRow: Qi,
  indicator: Ji,
  indicatorScroll: el,
  tab: tl,
  tabScroll: nl,
  tabSm: ol,
  tabMd: rl
};
function Dl({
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
  const _ = J(), p = i ?? _, h = C(null), f = C(null), u = C(null), m = C([]), [v, y] = L({ left: 0, width: 0 }), [w, x] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((N) => N.id === t)
  ), $ = Math.max(e.length, 1), D = a === "scroll";
  me(() => {
    if (!D) return;
    function N() {
      const I = m.current[g];
      I && y({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function R() {
      const I = f.current;
      if (!I) return;
      const ye = I.scrollWidth - I.clientWidth;
      x({
        start: I.scrollLeft > 1,
        end: ye - I.scrollLeft > 1
      });
    }
    N(), R();
    const A = u.current, E = f.current;
    if (!A || !E || typeof ResizeObserver > "u") return;
    const B = new ResizeObserver(() => {
      N(), R();
    });
    return B.observe(A), B.observe(E), E.addEventListener("scroll", R, { passive: !0 }), () => {
      B.disconnect(), E.removeEventListener("scroll", R);
    };
  }, [D, e, g, o]), j(() => {
    const N = h.current, R = m.current[g];
    !N || !R || N.contains(document.activeElement) && (R.focus(), D && R.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [D, g]);
  function F(N) {
    const R = e[N];
    R && n(R.id);
  }
  function se(N) {
    if (e.length !== 0) {
      if (N.key === "ArrowRight" || N.key === "ArrowDown") {
        N.preventDefault(), F((g + 1) % e.length);
        return;
      }
      if (N.key === "ArrowLeft" || N.key === "ArrowUp") {
        N.preventDefault(), F((g - 1 + e.length) % e.length);
        return;
      }
      if (N.key === "Home") {
        N.preventDefault(), F(0);
        return;
      }
      N.key === "End" && (N.preventDefault(), F(e.length - 1));
    }
  }
  const q = [
    M.track,
    p === "panel" ? M.trackPanel : M.trackWash,
    D ? M.trackScroll : r === "fill" ? M.trackFill : M.trackFit,
    d
  ].filter(Boolean).join(" "), O = l != null && l !== "", Z = e.map((N, R) => {
    const A = N.id === t, E = O ? `${l}-${N.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (B) => {
          m.current[R] = B;
        },
        type: "button",
        role: O ? "tab" : "radio",
        id: E ? `${E}-tab` : void 0,
        "data-selected": A ? "true" : void 0,
        "aria-selected": O ? A : void 0,
        "aria-checked": O ? void 0 : A,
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
      className: q,
      role: O ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: se,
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
const Fl = ft.shake;
export {
  Cl as Address,
  $l as AddressGroups,
  pl as AmountInput,
  Pn as ArmadaLogo,
  ot as BOTTOM_SHEET_EXIT_MS,
  xl as BottomSheet,
  pn as Button,
  Ao as ClearButton,
  Ll as CopyButton,
  El as Dialog,
  bl as FlowFooter,
  Xs as FlowModalOverlay,
  wl as FlowShell,
  pe as IconButton,
  Nl as ListRow,
  xr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  gt as MOBILE_LAYOUT_QUERY,
  Bs as ModalShell,
  Ms as ModalStepSwitch,
  Qa as Notice,
  Sl as NoticeStack,
  fl as NumericKeypad,
  Rl as RollingBalanceValue,
  nt as SIDE_PANEL_EXIT_MS,
  Dl as SegmentedControl,
  kl as SidePanel,
  _t as Spinner,
  ts as Steps,
  xt as Surface,
  mt as SurfaceContext,
  He as SurfaceProvider,
  Ml as Tag,
  oe as Text,
  ul as TextArea,
  dl as TextField,
  Bl as ThemeToggle,
  Il as TokenBadge,
  cl as Tooltip,
  vr as applyKeypadBackspace,
  gr as applyKeypadDecimal,
  pr as applyKeypadDigit,
  _l as applyKeypadKey,
  va as bottomSheetExitMs,
  hr as formatAmountInputDisplay,
  ml as formatHash,
  kr as groupAddress,
  yr as hasActiveAmount,
  Fl as incompleteCtaShakeClass,
  gl as modalActionRowEnter,
  vl as modalStepBodyEnter,
  yl as registerNestedDialog,
  jl as rollSettleMs,
  mr as sanitizeAmountEdit,
  re as sanitizeAmountInput,
  wr as shortAddress,
  la as sidePanelExitMs,
  br as splitAddressForDisplay,
  $r as useAmountEntryMode,
  Re as useBodyScrollLock,
  Be as useEscapeKey,
  Ie as useFocusTrap,
  Cr as useMobileLayout,
  Oe as useNestedDialogCount,
  hl as useNudgeShake,
  qs as useRegisterNestedDialog,
  Me as useRestoreFocus,
  J as useSurfaceContext
};
