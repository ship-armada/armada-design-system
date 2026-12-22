import { jsx as a, jsxs as k, Fragment as me } from "react/jsx-runtime";
import * as b from "react";
import { useMemo as ut, createContext as Dt, useContext as Tt, forwardRef as pe, useId as Z, useSyncExternalStore as Le, useRef as C, useState as L, useEffect as j, isValidElement as ft, cloneElement as Ft, useCallback as $e, useLayoutEffect as he, Children as At, createElement as fe, Fragment as Ht } from "react";
import { useFloating as Ot, autoUpdate as Wt, offset as Pt, flip as qt, shift as zt } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const Vt = "_shake_1v9hx_2", _t = {
  shake: Vt
}, Zt = "_spinner_1yjf6_3", Ut = "_ring_1yjf6_10", Gt = "_md_1yjf6_14", Xt = "_sm_1yjf6_24", Kt = "_lavender_1yjf6_34", Yt = "_current_1yjf6_38", Qt = "_tick_1yjf6_42", Jt = "_tickSweep_1yjf6_1", re = {
  spinner: Zt,
  ring: Ut,
  md: Gt,
  sm: Xt,
  lavender: Kt,
  current: Yt,
  tick: Qt,
  tickSweep: Jt,
  static: "_static_1yjf6_92"
}, en = { sm: 12, md: 24 };
function mt({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = en[e], r = ut(() => Array.from({ length: o }, (s, l) => l), [o]), i = [re.spinner, re[e], re[t], n === "static" ? re.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ a("span", { className: re.ring, children: r.map((s) => /* @__PURE__ */ a("span", { className: re.tick, style: { "--i": s } }, s)) })
    }
  );
}
const ht = Dt("wash");
function oe() {
  return Tt(ht);
}
function He({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ a(ht.Provider, { value: e, children: t });
}
const tn = "_btn_utddt_4", nn = "_sm_utddt_28", on = "_md_utddt_35", rn = "_lg_utddt_42", an = "_leading_utddt_49", sn = "_trailing_utddt_52", ln = "_icon_utddt_56", cn = "_primary_utddt_80", dn = "_hero_utddt_85", un = "_secondary_utddt_95", fn = "_panel_utddt_100", _n = "_ghost_utddt_105", mn = "_link_utddt_110", hn = "_danger_utddt_141", pn = "_loading_utddt_146", gn = "_notReady_utddt_151", yn = "_disabled_utddt_156", z = {
  btn: tn,
  sm: nn,
  md: on,
  lg: rn,
  leading: an,
  trailing: sn,
  icon: ln,
  primary: cn,
  hero: dn,
  secondary: un,
  panel: fn,
  ghost: _n,
  link: mn,
  danger: hn,
  loading: pn,
  notReady: gn,
  disabled: yn
};
function vn({
  variant: e = "primary",
  size: t = "md",
  surface: n,
  label: o,
  leadingIcon: r,
  trailingIcon: i,
  loading: s = !1,
  disabled: l = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: h,
  target: p,
  rel: _,
  onClick: f,
  type: u = "button",
  className: m
}) {
  const y = oe(), v = n ?? y, w = e === "link", x = s || !w && i != null, g = c && !l, N = [
    z.btn,
    z[e],
    z[t],
    v === "panel" && z.panel,
    !w && r != null && z.leading,
    x && z.trailing,
    s && z.loading,
    l && z.disabled,
    g && !s && z.notReady,
    m ?? ""
  ].filter(Boolean).join(" "), B = (Q) => {
    if (s || l) {
      Q.preventDefault();
      return;
    }
    if (c) {
      Q.preventDefault(), d?.();
      return;
    }
    f?.();
  }, T = /* @__PURE__ */ k(me, { children: [
    !w && r != null ? /* @__PURE__ */ a("span", { className: z.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ a("span", { children: o }),
    x ? /* @__PURE__ */ a("span", { className: z.icon, "aria-hidden": "true", children: s ? /* @__PURE__ */ a(mt, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return h !== void 0 ? /* @__PURE__ */ a(
    "a",
    {
      className: N,
      href: l ? void 0 : h,
      target: p,
      rel: _,
      "aria-disabled": l || g ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: B,
      children: T
    }
  ) : /* @__PURE__ */ a(
    "button",
    {
      type: u,
      className: N,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      onClick: B,
      children: T
    }
  );
}
const bn = "_button_2bqdl_4", wn = "_circle_2bqdl_22", kn = "_sm_2bqdl_36", xn = "_md_2bqdl_52", En = "_lg_2bqdl_57", Nn = "_icon_2bqdl_62", Sn = "_label_2bqdl_87", $n = "_primary_2bqdl_91", Cn = "_hero_2bqdl_96", Ln = "_secondary_2bqdl_106", jn = "_panel_2bqdl_111", Bn = "_ghost_2bqdl_116", In = "_loading_2bqdl_121", Rn = "_notReady_2bqdl_126", Mn = "_disabled_2bqdl_131", G = {
  button: bn,
  circle: wn,
  sm: kn,
  md: xn,
  lg: En,
  icon: Nn,
  label: Sn,
  primary: $n,
  hero: Cn,
  secondary: Ln,
  panel: jn,
  ghost: Bn,
  loading: In,
  notReady: Rn,
  disabled: Mn
}, ge = pe(function({
  variant: t = "primary",
  size: n = "md",
  surface: o,
  icon: r,
  label: i,
  "aria-label": s,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: h,
  onClick: p,
  type: _ = "button",
  className: f
}, u) {
  const m = oe(), y = o ?? m, v = d && !c, w = [
    G.button,
    G[t],
    G[n],
    y === "panel" && G.panel,
    l && G.loading,
    c && G.disabled,
    v && !l && G.notReady,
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
          g.preventDefault(), h?.();
          return;
        }
        p?.();
      },
      disabled: c,
      "aria-label": s,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: G.circle, children: /* @__PURE__ */ a("span", { className: G.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ a(mt, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ a("span", { className: `${G.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function Dn(e) {
  return `armada-text-${e}`;
}
const Tn = "_root_14vmn_3", Fn = "_primary_14vmn_7", An = "_secondary_14vmn_11", Hn = "_muted_14vmn_15", ze = {
  root: Tn,
  primary: Fn,
  secondary: An,
  muted: Hn
};
function ne({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [Dn(e), ze.root, ze[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(t, { className: i, ...r });
}
const On = "_gem_11k5t_3", Wn = "_deep_11k5t_10", Pn = "_current_11k5t_17", qn = "_auto_11k5t_24", zn = "_wordmark_11k5t_31", Ve = {
  gem: On,
  deep: Wn,
  current: Pn,
  auto: qn,
  wordmark: zn
}, Vn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Zn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Un({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${Z().replace(/:/g, "")}-sunrise`, s = `url(#${i})`, l = [Ve[t], o].filter(Boolean).join(" ");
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
        Vn.map((d) => /* @__PURE__ */ a("path", { d, fill: s }, d)),
        e === "full" ? /* @__PURE__ */ a("path", { d: Zn, className: Ve.wordmark }) : null,
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ k("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ a("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ a("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ a("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const pt = "(hover: hover) and (pointer: fine)";
function Gn(e) {
  const t = window.matchMedia(pt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Xn() {
  return window.matchMedia(pt).matches;
}
function Kn() {
  return !0;
}
function Yn() {
  return Le(Gn, Xn, Kn);
}
const Qn = "_wrapper_1lm6c_4", Jn = "_tooltip_1lm6c_10", eo = "_enter_1lm6c_30", to = "_centered_1lm6c_47", no = "_centeredText_1lm6c_58", oo = "_rich_1lm6c_69", ro = "_title_1lm6c_77", ao = "_description_1lm6c_85", io = "_bulletList_1lm6c_95", so = "_bulletItem_1lm6c_104", lo = "_bulletDot_1lm6c_110", co = "_bulletText_1lm6c_119", uo = "_action_1lm6c_128", fo = "_actionText_1lm6c_144", _o = "_tail_1lm6c_156", H = {
  wrapper: Qn,
  tooltip: Jn,
  enter: eo,
  centered: to,
  centeredText: no,
  rich: oo,
  title: ro,
  description: ao,
  bulletList: io,
  bulletItem: so,
  bulletDot: lo,
  bulletText: co,
  action: uo,
  actionText: fo,
  tail: _o
}, De = 8;
function yl(e) {
  const t = Z(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, s = Yn(), [l, c] = L(!1), d = i ? !!e.open : l, h = () => c(!0), p = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: m } = Ot({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Pt(De), qt({ padding: De }), zt({ padding: De })],
    whileElementsMounted: Wt
  });
  j(() => {
    if (i || s || !d) return;
    function x(g) {
      const N = n.current;
      N && (g.target instanceof Node && N.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", x), () => document.removeEventListener("pointerdown", x);
  }, [i, s, d]);
  const [y, v = "center"] = m.split("-"), w = (x) => {
    x.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: [H.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !i && s ? h : void 0,
      onMouseLeave: !i && s ? p : void 0,
      onClick: !i && !s ? () => c((x) => !x) : void 0,
      onFocus: !i && s && !o ? h : void 0,
      onBlur: !i && s && !o ? p : void 0,
      onFocusCapture: !i && s && o ? h : void 0,
      onBlurCapture: !i && s && o ? p : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (x) => {
        n.current = x;
        const g = x?.querySelector("[data-tooltip-anchor]");
        _.setReference(g ?? x);
      },
      children: [
        mo(e.children, d && !o ? t : void 0),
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
            "data-side": y,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ a("p", { className: H.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ a("p", { className: H.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(me, { children: [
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
function mo(e, t) {
  if (!ft(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ft(n, { "aria-describedby": o || void 0 });
}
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
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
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
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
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
    d: "m4.5 12.75 6 6 9-13.5"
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
    d: "m8.25 4.5 7.5 7.5-7.5 7.5"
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
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
  }));
}
const Eo = /* @__PURE__ */ b.forwardRef(xo);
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
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const So = /* @__PURE__ */ b.forwardRef(No);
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
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const Co = /* @__PURE__ */ b.forwardRef($o);
function Lo({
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
const jo = /* @__PURE__ */ b.forwardRef(Lo);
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
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const Io = /* @__PURE__ */ b.forwardRef(Bo);
function Ro({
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
const Mo = /* @__PURE__ */ b.forwardRef(Ro);
function Do({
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
const ye = /* @__PURE__ */ b.forwardRef(Do), To = "_clear_1qww1_3", Fo = "_hidden_1qww1_22", Ao = "_wash_1qww1_28", Ho = "_panel_1qww1_33", Oo = "_icon_1qww1_48", se = {
  clear: To,
  hidden: Fo,
  wash: Ao,
  panel: Ho,
  icon: Oo
};
function Wo({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: r,
  onClick: i,
  className: s,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ a(
    "button",
    {
      ...c,
      type: "button",
      className: [
        se.clear,
        e === "panel" ? se.panel : se.wash,
        n ? se.hidden : "",
        s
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
      children: /* @__PURE__ */ a(ye, { className: se.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Po = "_root_xeewa_4", qo = "_field_xeewa_12", zo = "_input_xeewa_37", Vo = "_slot_xeewa_44", Zo = "_label_xeewa_45", Uo = "_labelled_xeewa_51", Go = "_sizeMd_xeewa_55", Xo = "_sizeLg_xeewa_60", Ko = "_insetEnd_xeewa_67", Yo = "_surfaceWash_xeewa_79", Qo = "_surfacePanel_xeewa_83", Jo = "_inputUi_xeewa_124", er = "_inputMono_xeewa_131", tr = "_control_xeewa_171", nr = "_floating_xeewa_192", F = {
  root: Po,
  field: qo,
  input: zo,
  slot: Vo,
  label: Zo,
  labelled: Uo,
  sizeMd: Go,
  sizeLg: Xo,
  insetEnd: Ko,
  surfaceWash: Yo,
  surfacePanel: Qo,
  inputUi: Jo,
  inputMono: er,
  control: tr,
  floating: nr
}, or = {
  wash: F.surfaceWash,
  panel: F.surfacePanel
}, vl = pe(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: i,
  clearable: s = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  hint: d,
  className: h,
  id: p,
  type: _ = "text",
  value: f,
  defaultValue: u,
  label: m,
  onInput: y,
  disabled: v,
  "aria-label": w,
  "aria-describedby": x,
  ...g
}, N) {
  const B = oe(), T = n ?? B, Q = Z(), q = Z(), W = p ?? (m ? Q : void 0), U = [x, d != null && d !== "" ? q : void 0].filter(Boolean).join(" ") || void 0, E = String(f ?? "").length > 0, [I, A] = L(
    () => String(u ?? "").length > 0
  ), S = f !== void 0 ? E : I, R = /* @__PURE__ */ a(
    "input",
    {
      ...g,
      ref: N,
      id: W,
      type: _,
      value: f,
      defaultValue: u,
      disabled: v,
      "aria-label": m ? void 0 : w,
      "aria-describedby": U,
      onInput: (M) => {
        f === void 0 && A(M.currentTarget.value.length > 0), y?.(M);
      },
      className: [F.input, o === "mono" ? F.inputMono : F.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k("span", { className: [F.root, h].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ k(
      "span",
      {
        className: [
          F.field,
          t === "lg" ? F.sizeLg : F.sizeMd,
          or[T],
          m ? F.labelled : "",
          m && S ? F.floating : "",
          s && !v || i ? F.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: r }) : null,
          m ? /* @__PURE__ */ k("span", { className: F.control, children: [
            R,
            /* @__PURE__ */ a("label", { className: F.label, htmlFor: W, children: m })
          ] }) : R,
          s && !v ? /* @__PURE__ */ a(Wo, { surface: T, label: l, hidden: !E, onClear: c }) : null,
          i ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: i }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ a(ne, { id: q, as: "p", variant: "role-supporting", tone: "secondary", children: d }) : null
  ] });
}), rr = "_root_k3c5z_3", ar = "_input_k3c5z_10", ir = "_surfaceWash_k3c5z_27", sr = "_surfacePanel_k3c5z_31", lr = "_count_k3c5z_71", le = {
  root: rr,
  input: ar,
  surfaceWash: ir,
  surfacePanel: sr,
  count: lr
};
function bl({
  surface: e,
  showCount: t = !1,
  hint: n,
  className: o,
  id: r,
  maxLength: i,
  value: s,
  "aria-describedby": l,
  ...c
}) {
  const d = oe(), h = e ?? d, p = Z(), _ = r ?? p, f = Z(), u = Z(), m = String(s ?? "").length, y = t && i != null, v = n != null && n !== "", w = [l, v ? u : void 0, y ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [le.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a(
      "textarea",
      {
        ...c,
        id: _,
        value: s,
        maxLength: i,
        "aria-describedby": w,
        className: [le.input, h === "panel" ? le.surfacePanel : le.surfaceWash].join(" ")
      }
    ),
    v ? /* @__PURE__ */ a(ne, { id: u, as: "p", variant: "role-supporting", tone: "secondary", children: n }) : null,
    y ? /* @__PURE__ */ k("p", { id: f, className: le.count, children: [
      m,
      "/",
      i
    ] }) : null
  ] });
}
const cr = "_root_1g6y0_3", dr = "_rootFullWidth_1g6y0_13", ur = "_key_1g6y0_17", fr = "_keyBackspace_1g6y0_54", _r = "_backspaceIcon_1g6y0_58", ce = {
  root: cr,
  rootFullWidth: dr,
  key: ur,
  keyBackspace: fr,
  backspaceIcon: _r
}, mr = [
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
function wl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ce.root, n && ce.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, role: "group", "aria-label": "Amount keypad", children: mr.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: [ce.key, i && ce.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ a(yo, { className: ce.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function ie(e) {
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
function hr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function pr(e, t) {
  const n = hr(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const i = e.split(",").length - 1, s = e.slice(o + 1).replace(/\D/g, "").length;
  return i === 1 && s !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function gr(e, t) {
  return ie(pr(e, t));
}
function yr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function vr(e, t) {
  return /^\d$/.test(t) ? ie(`${e}${t}`) : ie(e);
}
function br(e) {
  return e ? e.includes(".") ? ie(e) : ie(`${e}.`) : "0.";
}
function wr(e) {
  return e ? ie(e.slice(0, -1)) : "";
}
function kl(e, t) {
  return t === "backspace" ? wr(e) : t === "." ? br(e) : vr(e, t);
}
function kr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const gt = "…", Ze = 8, Ue = 4, Ge = 4, Xe = 4, Ke = 6, Ye = 6;
function xr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ze + Ue + 3 ? null : { prefix: "", head: t.slice(0, Ze), tail: t.slice(-Ue) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ge + Xe ? null : { prefix: "0x", head: n.slice(0, Ge), tail: n.slice(-Xe) };
  }
  return null;
}
function Er(e) {
  const t = xr(e);
  return t ? `${t.prefix}${t.head}${gt}${t.tail}` : e;
}
function Nr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function xl(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${gt}${t.slice(-Ye)}`;
}
const Sr = 479, yt = `(max-width: ${Sr}px)`;
function $r(e) {
  const t = window.matchMedia(yt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Cr() {
  return window.matchMedia(yt).matches;
}
function Lr() {
  return !1;
}
function jr() {
  return Le($r, Cr, Lr);
}
function Br(e = typeof window > "u" ? "" : window.location.search) {
  const t = jr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Ir() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function El() {
  const [e, t] = L(!1), n = $e(() => {
    Ir() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = $e((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Rr = "_root_n3nbl_3", Mr = "_keypad_n3nbl_10", Dr = "_field_n3nbl_16", Tr = "_measure_n3nbl_31", Fr = "_display_n3nbl_44", Ar = "_input_n3nbl_45", Hr = "_fieldHasValue_n3nbl_71", Or = "_displayActive_n3nbl_75", Wr = "_displayError_n3nbl_80", Pr = "_inputInert_n3nbl_101", qr = "_caret_n3nbl_105", zr = "_caretError_n3nbl_124", Vr = "_describedBy_n3nbl_145", O = {
  root: Rr,
  keypad: Mr,
  field: Dr,
  measure: Tr,
  display: Fr,
  input: Ar,
  fieldHasValue: Hr,
  displayActive: Or,
  displayError: Wr,
  inputInert: Pr,
  caret: qr,
  caretError: zr,
  describedBy: Vr
};
function Zr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Qe = 2, Ur = 2;
function Gr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const p = e.value.slice(t) || "0", _ = l.measureText(p);
    return c - _.actualBoundingBoxLeft - Qe - Ur;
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
const Nl = pe(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: i = "auto",
  focusOnOpen: s = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: h
}, p) {
  const _ = Br(), u = (i === "auto" ? _ : i) === "keypad", m = Z(), y = C(null), v = C(null), w = C(null), [x, g] = L(!1), [N, B] = L(0), [T, Q] = L(null), q = yr(t), W = kr(t), U = !!r, E = $e(
    (S) => {
      y.current = S, Je(p, S), Je(l, S);
    },
    [p, l]
  ), I = C(!1);
  j(() => {
    if (I.current) return;
    if (!s || u) {
      I.current = !0;
      return;
    }
    const S = window.setTimeout(() => {
      I.current = !0;
      const R = y.current;
      R?.focus({ preventScroll: !0 }), R && document.activeElement === R && g(!0);
    }, 0);
    return () => window.clearTimeout(S);
  }, [s, u]);
  const A = $e(() => {
    const S = y.current;
    if (!S) return;
    const R = Gr(S);
    B((M) => Math.abs(M - R) < 0.5 ? M : R);
  }, []);
  return j(() => {
    if (!x) return;
    const S = () => {
      document.activeElement === y.current && A();
    };
    return document.addEventListener("selectionchange", S), () => document.removeEventListener("selectionchange", S);
  }, [x, A]), he(() => {
    x && A();
  }, [x, q, T, A]), he(() => {
    const S = v.current, R = w.current;
    if (!S || !R) return;
    const M = () => {
      const be = getComputedStyle(S), It = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), Rt = S.clientWidth - It, Mt = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), Pe = Zr(R.scrollWidth, Rt, Mt);
      Q((qe) => qe === Pe ? qe : Pe);
    };
    M();
    const ve = new ResizeObserver(M);
    return ve.observe(S), () => ve.disconnect();
  }, [q]), /* @__PURE__ */ k(
    "div",
    {
      ref: v,
      className: [O.root, u ? O.keypad : "", c ? _t.shake : "", h].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [O.field, W ? O.fieldHasValue : ""].filter(Boolean).join(" "),
            style: T === null ? void 0 : { "--amount-font-size": String(T) },
            children: [
              /* @__PURE__ */ a("span", { ref: w, className: O.measure, "aria-hidden": !0, children: q || "0" }),
              /* @__PURE__ */ a(
                "span",
                {
                  className: [O.display, W ? O.displayActive : "", U ? O.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? q : "0"
                }
              ),
              /* @__PURE__ */ a(
                "input",
                {
                  ref: E,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [O.input, u ? O.inputInert : ""].filter(Boolean).join(" "),
                  value: q,
                  onChange: (S) => n(gr(S.target.value, q)),
                  "aria-label": o,
                  "aria-invalid": U || void 0,
                  "aria-describedby": U ? m : void 0,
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
                  className: [O.caret, U ? O.caretError : ""].filter(Boolean).join(" "),
                  style: { left: N },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        U ? /* @__PURE__ */ a("span", { id: m, className: O.describedBy, children: r }) : null
      ]
    }
  );
}), Xr = "_container_1w8ub_3", Kr = "_headerRow_1w8ub_10", Yr = "_stepName_1w8ub_16", Qr = "_stepCount_1w8ub_25", Jr = "_progressBar_1w8ub_34", ea = "_segment_1w8ub_40", ta = "_active_1w8ub_47", na = "_error_1w8ub_51", oa = "_confirmed_1w8ub_55", X = {
  container: Xr,
  headerRow: Kr,
  stepName: Yr,
  stepCount: Qr,
  progressBar: Jr,
  segment: ea,
  active: ta,
  error: na,
  confirmed: oa
};
function ra({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", s = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ k("div", { className: X.container, children: [
    /* @__PURE__ */ k("div", { className: X.headerRow, children: [
      /* @__PURE__ */ a("span", { className: X.stepName, children: i }),
      r ? null : /* @__PURE__ */ a("span", { className: X.stepCount, children: s })
    ] }),
    /* @__PURE__ */ a("div", { className: X.progressBar, children: e.map((l, c) => {
      const d = c < t, h = [
        X.segment,
        n === "confirmed" && X.confirmed,
        n === "error" && d && X.error,
        n === "default" && d && X.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ a("div", { className: h }, c);
    }) })
  ] });
}
const aa = "_srOnly_1kuax_3", ia = {
  srOnly: aa
}, sa = 220, la = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, ca = "_shell_1ga69_3", da = "_shellSimple_1ga69_18", ua = "_shellImmersive_1ga69_27", fa = "_headerImmersive_1ga69_32", _a = "_headerSideSlot_1ga69_40", ma = "_back_1ga69_41", ha = "_headerCenter_1ga69_42", pa = "_close_1ga69_46", ga = "_contentImmersive_1ga69_52", ya = "_contentExit_1ga69_58", va = "_stepBodyEnter_1ga69_65", ba = "_actionRowEnter_1ga69_66", wa = "_headerExit_1ga69_72", ka = "_header_1ga69_32", xa = "_headerSimple_1ga69_114", Ea = "_headerTitle_1ga69_136", Na = "_backIcon_1ga69_179", Sa = "_headerNoSteps_1ga69_225", $a = "_logoSlot_1ga69_229", Ca = "_logo_1ga69_229", La = "_stepsWrap_1ga69_240", ja = "_content_1ga69_52", Ba = "_contentSimple_1ga69_256", Ia = "_stepShell_1ga69_275", Ra = "_stepShellFollowup_1ga69_283", Ma = "_stepShellExit_1ga69_287", $ = {
  shell: ca,
  shellSimple: da,
  shellImmersive: ua,
  headerImmersive: fa,
  headerSideSlot: _a,
  back: ma,
  headerCenter: ha,
  close: pa,
  contentImmersive: ga,
  contentExit: ya,
  stepBodyEnter: va,
  actionRowEnter: ba,
  headerExit: wa,
  header: ka,
  headerSimple: xa,
  headerTitle: Ea,
  backIcon: Na,
  headerNoSteps: Sa,
  logoSlot: $a,
  logo: Ca,
  stepsWrap: La,
  content: ja,
  contentSimple: Ba,
  stepShell: Ia,
  stepShellFollowup: Ra,
  stepShellExit: Ma
}, Sl = $.actionRowEnter, $l = $.stepBodyEnter;
function Da({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: r = !1,
  hideSteps: i = !1,
  chrome: s = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: h = !1,
  onClose: p,
  closeButtonRef: _,
  children: f
}) {
  const u = C(null), m = _ ?? u, y = s === "simple", v = l === "immersive", w = [
    $.header,
    (i || y) && $.headerNoSteps,
    y && $.headerSimple,
    v && $.headerImmersive,
    h && $.headerExit
  ].filter(Boolean).join(" "), x = [
    $.shell,
    y && $.shellSimple,
    v && $.shellImmersive
  ].filter(Boolean).join(" "), g = [
    $.content,
    y && $.contentSimple,
    v && $.contentImmersive,
    h && $.contentExit
  ].filter(Boolean).join(" "), N = /* @__PURE__ */ a(
    ge,
    {
      ref: m,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? $.close : void 0,
      icon: /* @__PURE__ */ a(ye, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: p
    }
  );
  return /* @__PURE__ */ k("div", { className: x, style: h ? la : void 0, children: [
    /* @__PURE__ */ a("header", { className: w, children: y ? /* @__PURE__ */ k(me, { children: [
      d ? /* @__PURE__ */ a("button", { type: "button", className: $.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ a(po, { className: $.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ a("span", { className: $.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ a("div", { className: $.headerCenter, children: c }) : /* @__PURE__ */ a("h1", { className: v ? ia.srOnly : `${$.headerTitle} armada-text-role-title`, children: o }),
      N
    ] }) : /* @__PURE__ */ k(me, { children: [
      /* @__PURE__ */ a("div", { className: $.logoSlot, children: /* @__PURE__ */ a(Un, { variant: "mark", tone: "auto", className: $.logo }) }),
      i ? null : /* @__PURE__ */ a("div", { className: $.stepsWrap, children: /* @__PURE__ */ a(
        ra,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      N
    ] }) }),
    /* @__PURE__ */ a("div", { className: g, children: f })
  ] });
}
function Ta() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Fa({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), i = C(e), s = C("idle"), l = C(null), [c, d] = L(e), [h, p] = L(t), [_, f] = L("idle"), [u, m] = L(!1);
  function y(w) {
    r.current = w, i.current = w, s.current = "idle", d(w), p(o.current), f("idle");
  }
  he(() => {
    if (n || Ta()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && m(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, s.current !== "exit" && (s.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, m(!0), y(i.current);
    }, sa)));
  }, [e, n]), he(() => {
    _ === "idle" && e === c && p(t);
  }, [t, _, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const v = [
    $.stepShell,
    _ === "exit" ? $.stepShellExit : "",
    u && _ !== "exit" ? $.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "div",
    {
      className: v,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: h
    }
  );
}
let _e = 0, Se = null;
function Aa() {
  if (_e += 1, _e > 1) return;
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
function Ha() {
  if (_e = Math.max(0, _e - 1), _e > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Be(e) {
  j(() => {
    if (e)
      return Aa(), Ha;
  }, [e]);
}
const ae = [];
let Ce = !1;
function vt(e) {
  if (e.key !== "Escape") return;
  const t = ae[ae.length - 1];
  t && (e.preventDefault(), t());
}
function Oa() {
  Ce || (Ce = !0, document.addEventListener("keydown", vt));
}
function Wa() {
  ae.length === 0 && Ce && (document.removeEventListener("keydown", vt), Ce = !1);
}
function Ie(e, t = !0) {
  const n = C(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return ae.push(o), Oa(), () => {
      const r = ae.indexOf(o);
      r >= 0 && ae.splice(r, 1), Wa();
    };
  }, [t]);
}
const Pa = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function qa(e) {
  return Array.from(e.querySelectorAll(Pa)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Re(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = qa(e.current);
      if (i.length === 0) {
        r.preventDefault();
        return;
      }
      const s = i[0], l = i[i.length - 1], c = document.activeElement, d = c === e.current;
      if (r.shiftKey) {
        (d || c === s || !e.current.contains(c)) && (r.preventDefault(), l?.focus());
        return;
      }
      (d || c === l) && (r.preventDefault(), s?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
const te = [];
let za = 0, Oe = 0;
const Ae = /* @__PURE__ */ new Set();
function bt(e) {
  return Ae.add(e), () => Ae.delete(e);
}
function et() {
  return Oe;
}
function wt() {
  Ae.forEach((e) => e());
}
function kt() {
  const e = ++za;
  return te.push(e), Oe = te.length, wt(), e;
}
function xt(e) {
  const t = te.indexOf(e);
  t >= 0 && te.splice(t, 1), Oe = te.length, wt();
}
function Va() {
  return te[te.length - 1] ?? 0;
}
function Cl() {
  const e = kt();
  return () => xt(e);
}
function Za(e) {
  const t = Le(bt, Va, () => 0), [n, o] = L(0);
  return j(() => {
    if (!e) return;
    const r = kt();
    return o(r), () => {
      xt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function We() {
  return Le(bt, et, et);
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
const Ua = "_overlay_16axk_3", Ga = "_overlaySkipEnter_16axk_25", Xa = "_overlayExiting_16axk_30", Ka = "_dialog_16axk_43", we = {
  overlay: Ua,
  overlaySkipEnter: Ga,
  overlayExiting: Xa,
  dialog: Ka
};
function Ya({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const s = C(null), l = We(), c = l === 0;
  Be(!0), Me(!0), Ie(n, !t), Re(s, c && !t), j(() => {
    if (t || !c) return;
    (o?.current ?? s.current)?.focus({ preventScroll: !0 });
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
        ref: s,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: we.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Qa = "_root_r2z1w_4", Ja = "_slot_r2z1w_11", ei = "_rootStack_r2z1w_18", ke = {
  root: Qa,
  slot: Ja,
  rootStack: ei
};
function xe({ action: e, fallback: t }) {
  return /* @__PURE__ */ a(
    vn,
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
function ti(e) {
  return e.variant === "danger" ? (console.warn("FlowFooter: danger replaces the primary. It is not the secondary."), { ...e, variant: "secondary" }) : e.variant !== "ghost" ? e : (console.warn("FlowFooter: the secondary action cannot be ghost."), { ...e, variant: "secondary" });
}
function Ll({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ke.root, o === "stack" && ke.rootStack, n].filter(Boolean).join(" "), i = t ? ti(t) : void 0;
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: r, children: [
    /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }),
    i ? /* @__PURE__ */ a(xe, { action: i, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: r, children: [
    i ? /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: i, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }) })
  ] });
}
const ni = "_stepColumn_mpztm_4", oi = "_stepColumnFill_mpztm_13", tt = {
  stepColumn: ni,
  stepColumnFill: oi
};
function jl({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: r,
  status: i = "default",
  hideSteps: s = !1,
  exiting: l = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: h,
  onBack: p,
  fill: _ = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [tt.stepColumn, _ && tt.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(Ya, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ a(
    Da,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: i,
      hideSteps: s,
      exiting: l,
      chrome: d,
      headerCenter: h,
      onBack: p,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ a(Fa, { stepKey: c, skipExit: l, children: /* @__PURE__ */ a("div", { className: u, children: f }) }) : /* @__PURE__ */ a("div", { className: u, children: f })
    }
  ) });
}
const J = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80,
  "panel-out": 240,
  "dialog-out": 150
}, ri = "_scrim_m66dy_3", ai = "_scrimExit_m66dy_13", ii = "_panel_m66dy_17", si = "_panelExit_m66dy_34", li = "_header_m66dy_38", ci = "_title_m66dy_50", di = "_body_m66dy_60", ee = {
  scrim: ri,
  scrimExit: ai,
  panel: ii,
  panelExit: si,
  header: li,
  title: ci,
  body: di
}, nt = J["panel-out"];
function ui() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function Bl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: s,
  children: l
}) {
  const c = Z(), d = C(null), [h, p] = L(e), [_, f] = L(!1), u = We(), m = u === 0;
  if (Be(e || _), Me(h), Ie(t, h && !_), Re(d, h && m), j(() => {
    if (e) {
      p(!0), f(!1);
      return;
    }
    if (!h) return;
    const v = ui();
    if (v === 0) {
      p(!1), f(!1);
      return;
    }
    f(!0);
    const w = window.setTimeout(() => {
      p(!1), f(!1);
    }, v);
    return () => window.clearTimeout(w);
  }, [e, h]), j(() => {
    !h || _ || !e || !m || d.current?.focus({ preventScroll: !0 });
  }, [h, _, e, m]), !h) return null;
  const y = [ee.panel, r, _ && ee.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [ee.scrim, _ && ee.scrimExit].filter(Boolean).join(" "),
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
            className: y,
            tabIndex: -1,
            ref: d,
            onClick: (v) => v.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ k("div", { className: [ee.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${ee.title} armada-text-role-title`, children: n }),
                /* @__PURE__ */ a(
                  ge,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ye, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ a("div", { className: [ee.body, s].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const fi = "_scrim_10vn1_3", _i = "_scrimExit_10vn1_17", mi = "_sheet_10vn1_21", hi = "_sheetExit_10vn1_42", pi = "_handleRow_10vn1_46", gi = "_handle_10vn1_46", yi = "_header_10vn1_60", vi = "_title_10vn1_70", bi = "_body_10vn1_80", K = {
  scrim: fi,
  scrimExit: _i,
  sheet: mi,
  sheetExit: hi,
  handleRow: pi,
  handle: gi,
  header: yi,
  title: vi,
  body: bi
}, ot = J["panel-out"];
function wi() {
  return typeof window > "u" ? ot : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ot;
}
function Il({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: r,
  showClose: i = !0,
  sheetClassName: s,
  headerClassName: l,
  bodyClassName: c,
  children: d
}) {
  const h = Z(), p = C(null), [_, f] = L(e), [u, m] = L(!1), y = C(n);
  y.current = n;
  const v = We(), w = v === 0;
  if (Be(e || u), Me(_), Ie(t, _ && !u), Re(p, _ && w), j(() => {
    if (e) {
      f(!0), m(!1);
      return;
    }
    if (!_) return;
    const g = wi();
    if (g === 0) {
      f(!1), m(!1), y.current?.();
      return;
    }
    m(!0);
    const N = window.setTimeout(() => {
      f(!1), m(!1), y.current?.();
    }, g);
    return () => window.clearTimeout(N);
  }, [e, _]), j(() => {
    !_ || u || !e || !w || p.current?.focus({ preventScroll: !0 });
  }, [_, u, e, w]), !_) return null;
  const x = [K.sheet, s, u && K.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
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
            "aria-labelledby": o ? h : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": v > 0 ? !0 : void 0,
            className: x,
            tabIndex: -1,
            ref: p,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ a("div", { className: K.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ a("span", { className: K.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [K.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: h, className: `${K.title} armada-text-role-title`, children: o }),
                i ? /* @__PURE__ */ a(
                  ge,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ye, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const ki = "_surface_137qj_1", xi = "_pass_137qj_13", Ei = "_hero_137qj_20", Ni = "_featured_137qj_25", Si = "_subtle_137qj_30", $i = "_item_137qj_35", Ci = "_subtlePanel_137qj_40", Li = "_itemPanel_137qj_44", de = {
  surface: ki,
  pass: xi,
  hero: Ei,
  featured: Ni,
  subtle: Si,
  item: $i,
  subtlePanel: Ci,
  itemPanel: Li
};
function ji(e) {
  const t = e.trim();
  return t.includes("(") || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(t) ? t : t.startsWith("--") ? `var(${t})` : t.startsWith("primitives-") || t.startsWith("semantic-") ? `var(--${t})` : `var(--primitives-${t})`;
}
function Et({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  nestedPad: r,
  style: i,
  children: s,
  ...l
}) {
  const c = oe(), h = (t ?? (e === "subtle" || e === "item" ? c : "wash")) === "panel", p = [
    de.surface,
    de[e],
    h && e === "subtle" && de.subtlePanel,
    h && e === "item" && de.itemPanel,
    o
  ].filter(Boolean).join(" "), _ = r ? { ...i, "--surface-nested-pad": ji(r) } : i;
  return /* @__PURE__ */ a(n, { className: p, style: _, ...l, children: /* @__PURE__ */ a("span", { className: de.pass, children: s }) });
}
const Bi = "_row_zde3h_4", Ii = "_interactive_zde3h_24", Ri = "_copy_zde3h_28", Mi = "_title_zde3h_36", Di = "_subtitle_zde3h_37", Ti = "_trailing_zde3h_49", Fi = "_end_zde3h_54", Ai = "_chevron_zde3h_61", Hi = "_wash_zde3h_69", Oi = "_panel_zde3h_73", Y = {
  row: Bi,
  interactive: Ii,
  copy: Ri,
  title: Mi,
  subtitle: Di,
  trailing: Ti,
  end: Fi,
  chevron: Ai,
  wash: Hi,
  panel: Oi
};
function Rl({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  chevron: r = !0,
  surface: i,
  onClick: s,
  href: l,
  id: c,
  nestedPad: d,
  style: h,
  "aria-label": p,
  className: _
}) {
  const f = oe(), u = i ?? f, m = l != null || s != null, y = m && r, v = [Y.row, m && Y.interactive, Y[u], _].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    Et,
    {
      as: l != null ? "a" : m ? "button" : "div",
      level: "subtle",
      surface: u,
      id: c,
      nestedPad: d,
      style: h,
      className: v,
      href: l,
      "aria-label": p,
      type: l == null && m ? "button" : void 0,
      onClick: s,
      children: [
        e,
        /* @__PURE__ */ k("span", { className: Y.copy, children: [
          /* @__PURE__ */ a("span", { className: `${Y.title} armada-text-role-row-title`, children: t }),
          n != null ? /* @__PURE__ */ a("span", { className: `${Y.subtitle} armada-text-role-meta`, children: n }) : null
        ] }),
        o != null || y ? /* @__PURE__ */ k("span", { className: Y.end, children: [
          o != null ? /* @__PURE__ */ a("span", { className: Y.trailing, children: o }) : null,
          y ? /* @__PURE__ */ a(ko, { className: Y.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Wi = "_overlay_1qep9_4", Pi = "_overlayExit_1qep9_17", qi = "_overlayStill_1qep9_21", zi = "_dialog_1qep9_25", Vi = "_dialogExit_1qep9_39", Zi = "_dialogStill_1qep9_43", Ui = "_header_1qep9_47", Gi = "_title_1qep9_56", Xi = "_body_1qep9_63", Ki = "_introGroup_1qep9_71", Yi = "_footer_1qep9_77", V = {
  overlay: Wi,
  overlayExit: Pi,
  overlayStill: qi,
  dialog: zi,
  dialogExit: Vi,
  dialogStill: Zi,
  header: Ui,
  title: Gi,
  body: Xi,
  introGroup: Ki,
  footer: Yi
}, rt = J["dialog-out"];
function Qi() {
  return typeof window > "u" ? rt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : rt;
}
function Ml({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  detail: r,
  dismissible: i = !0,
  children: s,
  footer: l
}) {
  const c = Z(), d = C(null), [h, p] = L(e), [_, f] = L(!1), [u, m] = L(!1), y = Za(e);
  Be(e || _), Me(e), Ie(i ? t : () => {
  }, e && y), Re(d, e && y), j(() => {
    if (e) {
      p(!0), f(!1), m(!1);
      return;
    }
    if (!h) return;
    const N = Qi();
    if (N === 0) {
      p(!1), f(!1), m(!1);
      return;
    }
    f(!0);
    const B = window.setTimeout(() => {
      p(!1), f(!1), m(!1);
    }, N);
    return () => window.clearTimeout(B);
  }, [e, h]), j(() => {
    !e || !y || d.current?.focus({ preventScroll: !0 });
  }, [e, y]);
  const v = o != null && o !== "", w = r != null && r !== "";
  if (w && !v && console.warn("Dialog: detail explains the intro, so it needs an intro."), !h) return null;
  const x = u && !_, g = (N) => {
    N.target === N.currentTarget && (_ || m(!0));
  };
  return je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [
          V.overlay,
          _ && V.overlayExit,
          x && V.overlayStill
        ].filter(Boolean).join(" "),
        role: "presentation",
        onClick: i ? t : void 0,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": c,
            className: [V.dialog, _ && V.dialogExit, x && V.dialogStill].filter(Boolean).join(" "),
            tabIndex: -1,
            ref: d,
            onClick: (N) => N.stopPropagation(),
            onAnimationEnd: g,
            children: [
              /* @__PURE__ */ k("div", { className: V.header, children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${V.title} armada-text-role-title`, children: n }),
                i ? /* @__PURE__ */ a(
                  ge,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ye, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ k("div", { className: V.body, children: [
                v ? /* @__PURE__ */ k("div", { className: V.introGroup, children: [
                  /* @__PURE__ */ a(ne, { as: "p", variant: "role-body", children: o }),
                  w ? /* @__PURE__ */ a(ne, { as: "p", variant: "role-supporting", tone: "secondary", children: r }) : null
                ] }) : null,
                s
              ] }),
              l != null ? /* @__PURE__ */ a("div", { className: V.footer, children: l }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const Ji = "_notice_x8lsl_1", es = "_icon_x8lsl_13", ts = "_info_x8lsl_25", ns = "_warning_x8lsl_29", os = "_error_x8lsl_33", rs = "_copy_x8lsl_37", as = "_action_x8lsl_46", ue = {
  notice: Ji,
  icon: es,
  info: ts,
  warning: ns,
  error: os,
  copy: rs,
  action: as
}, is = {
  info: jo,
  warning: Co,
  error: So
};
function ss({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = is[e], s = e === "error", l = [ue.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    Et,
    {
      level: "featured",
      className: l,
      role: s ? "alert" : "status",
      ...s ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ a("span", { className: [ue.icon, ue[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ a(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ k("span", { className: ue.copy, children: [
          t ? /* @__PURE__ */ a(ne, { as: "span", variant: "role-title", children: t }) : null,
          /* @__PURE__ */ a(ne, { as: "span", variant: "role-supporting", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ a("span", { className: ue.action, children: o }) : null
      ]
    }
  );
}
const ls = "_stack_qd7rp_1", cs = {
  stack: ls
}, Te = { error: 0, warning: 1, info: 2 };
function Dl({ children: e, className: t }) {
  const n = At.toArray(e).sort((o, r) => at(o) - at(r));
  return /* @__PURE__ */ a("div", { className: [cs.stack, t].filter(Boolean).join(" "), children: n });
}
function at(e) {
  if (!ft(e) || e.type !== ss) return Te.info + 1;
  const t = e.props.tone;
  return t != null ? Te[t] : Te.info + 1;
}
function Tl({ address: e, className: t }) {
  const n = Er(e);
  return /* @__PURE__ */ a(ne, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const ds = "_root_10lop_1", us = "_group_10lop_15", it = {
  root: ds,
  group: us
};
function Fl({ value: e, className: t }) {
  const n = [it.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, children: Nr(e).map((o, r) => /* @__PURE__ */ a("span", { className: it.group, children: o }, r)) });
}
const fs = "_copy_in4cf_1", _s = "_icon_in4cf_25", ms = "_copied_in4cf_30", Ee = {
  copy: fs,
  icon: _s,
  copied: ms
}, hs = 2e3;
function Al({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = L(!1), s = C(null);
  j(() => () => {
    s.current && clearTimeout(s.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), s.current && clearTimeout(s.current), s.current = setTimeout(() => i(!1), hs);
  }
  const c = [Ee.copy, r && Ee.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ a(bo, { className: Ee.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ a(Eo, { className: Ee.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ps = J["balance-roll-start"], gs = J["balance-roll"], Nt = J["balance-stagger"], st = J["balance-fold"], ys = J["balance-settle"];
function vs() {
  return ps;
}
function St() {
  return gs;
}
const bs = "_root_b6o2y_3", ws = "_digitColumn_b6o2y_13", ks = "_digitTrack_b6o2y_21", xs = "_digitTrackRoll_b6o2y_28", Es = "_digitHidden_b6o2y_37", Ns = "_digitVisible_b6o2y_41", Ss = "_digitCell_b6o2y_46", $s = "_separator_b6o2y_53", Cs = "_separatorVisible_b6o2y_61", Ls = "_paddingFold_b6o2y_70", js = "_collapsed_b6o2y_75", P = {
  root: bs,
  digitColumn: ws,
  digitTrack: ks,
  digitTrackRoll: xs,
  digitHidden: Es,
  digitVisible: Ns,
  digitCell: Ss,
  separator: $s,
  separatorVisible: Cs,
  paddingFold: Ls,
  collapsed: js
}, $t = 1;
function lt(e) {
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
function ct(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function dt(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Ct(e, t, n) {
  if (t !== "fromValue" || !n)
    return lt(e).map((u, m, y) => {
      const v = y.slice(0, m).filter((w) => w.type === "digit").length;
      return u.type === "separator" ? { type: "separator", char: u.char, key: u.key, digitIndex: v, inFrom: !0, inTo: !0 } : {
        type: "digit",
        key: u.key,
        digitIndex: v,
        fromDigit: 0,
        toDigit: u.digit,
        inFrom: !0,
        inTo: !0
      };
    });
  const o = ct(n), r = ct(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), s = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, m) => u < i ? u >= i - m.int : u - i < m.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < s; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < s; ) r.fracDigits.push(0);
  const h = s > 0 ? `${dt(r.intDigits)}.${"0".repeat(s)}` : dt(r.intDigits), p = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return lt(h).map((u) => {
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
    const m = {
      type: "digit",
      key: u.key,
      digitIndex: f,
      fromDigit: p[f] ?? 0,
      toDigit: _[f] ?? 0,
      inFrom: d(f, l),
      inTo: d(f, c)
    };
    return f += 1, m;
  });
}
function Bs(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, s = Math.max(0, n - st + e.digitIndex * o);
  return {
    className: [P.paddingFold, !r && P.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${st}ms`,
      transitionDelay: i ? `${s}ms` : void 0
    }
  };
}
function Lt(e, t, n) {
  return t + Math.max(0, e - 1) * n + ys;
}
function Hl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = St(),
  digitStaggerMs: r = Nt
} = {}) {
  const i = Ct(e, t, n).filter((s) => s.type === "digit");
  return Lt(i.length, o, r);
}
function Is(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + $t * 10 + n;
}
function Rs() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ms({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: s,
  fold: l
}) {
  const c = e, d = Is(e, t), h = o ? d : c, p = o && d !== c;
  return /* @__PURE__ */ a(
    "span",
    {
      className: [P.digitColumn, r ? P.digitVisible : P.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(
        "span",
        {
          className: p ? `${P.digitTrack} ${P.digitTrackRoll}` : P.digitTrack,
          style: {
            "--digit-offset": h,
            transitionDuration: p ? `${i}ms` : void 0,
            transitionDelay: p ? `${n * s}ms` : void 0
          },
          children: Array.from({ length: ($t + 2) * 10 }, (_, f) => /* @__PURE__ */ a("span", { className: P.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function Ol({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: s = vs(),
  rollDurationMs: l = St(),
  digitStaggerMs: c = Nt,
  onRollEnd: d
}) {
  const h = Rs(), p = n && !h, [_, f] = L(!p || o === "fromValue"), [u, m] = L(!1), y = ut(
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
      let B = 0;
      const T = window.requestAnimationFrame(() => {
        B = window.requestAnimationFrame(() => m(!0));
      });
      return () => {
        window.cancelAnimationFrame(T), window.cancelAnimationFrame(B);
      };
    }
    f(!1), m(!1);
    const g = i === 0 ? s : 0, N = window.setTimeout(() => {
      f(!0), m(!0);
    }, g);
    return () => window.clearTimeout(N);
  }, [p, o, s, i, e, r]);
  const v = C(d);
  j(() => {
    v.current = d;
  });
  const w = y.filter((g) => g.type === "digit").length;
  j(() => {
    if (!p) {
      v.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => v.current?.(),
      Lt(w, l, c)
    );
    return () => window.clearTimeout(g);
  }, [p, u, l, c, w]);
  const x = [P.root, t].filter(Boolean).join(" ");
  return p ? /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: y.map((g) => {
    const N = Bs(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ a(
      Ms,
      {
        fromDigit: g.fromDigit,
        toDigit: g.toDigit,
        digitIndex: g.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: N
      },
      g.key
    ) : /* @__PURE__ */ a(
      "span",
      {
        className: [P.separator, _ && P.separatorVisible, N?.className].filter(Boolean).join(" "),
        style: N?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: e });
}
const Ds = "_glyph_8bioo_1", Ts = {
  glyph: Ds
};
function Wl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ a(
    ge,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ a("span", { className: Ts.glyph, children: n ? /* @__PURE__ */ a(Mo, { strokeWidth: 1.5 }) : /* @__PURE__ */ a(Io, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const jt = pe(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? fe("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : fe(Ht, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return fe(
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
jt.displayName = "BaseIcon";
const Fs = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = pe(
    ({ variant: i = o, fallback: s, ...l }, c) => {
      const d = t[i];
      return d ? fe(
        jt,
        { fallback: s, ...l, ref: c },
        Bt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Bt(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: s, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...s && { style: s }
    }, d = i ? Bt(i) : void 0;
    return fe(o, c, d);
  });
}
const As = {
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
}, Hs = Fs("TokenUSDC", As), Os = "_badge_qlmjk_1", Ws = "_md_qlmjk_10", Ps = "_sm_qlmjk_15", qs = "_icon_qlmjk_20", Ne = {
  badge: Os,
  md: Ws,
  sm: Ps,
  icon: qs
};
function Pl({ size: e = "md", className: t }) {
  const n = [Ne.badge, e === "sm" ? Ne.sm : Ne.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ a(Hs, { variant: "branded", className: Ne.icon }) });
}
const zs = "_tag_8jmbz_1", Vs = "_dot_8jmbz_18", Zs = "_active_8jmbz_25", Us = "_warning_8jmbz_26", Gs = "_error_8jmbz_27", Xs = "_neutral_8jmbz_28", Ks = "_lavender_8jmbz_29", Fe = {
  tag: zs,
  dot: Vs,
  active: Zs,
  warning: Us,
  error: Gs,
  neutral: Xs,
  lavender: Ks
};
function ql({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ k("span", { className: [Fe.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ a("span", { className: [Fe.dot, Fe[t]].join(" ") }),
    e
  ] });
}
const Ys = "_track_1jp4t_1", Qs = "_trackWash_1jp4t_11", Js = "_trackPanel_1jp4t_15", el = "_trackFit_1jp4t_19", tl = "_trackFill_1jp4t_24", nl = "_trackScroll_1jp4t_28", ol = "_scroller_1jp4t_34", rl = "_scrollerFadeEnd_1jp4t_45", al = "_scrollerFadeStart_1jp4t_46", il = "_scrollerFadeBoth_1jp4t_47", sl = "_scrollRow_1jp4t_98", ll = "_indicator_1jp4t_105", cl = "_indicatorScroll_1jp4t_117", dl = "_tab_1jp4t_133", ul = "_tabScroll_1jp4t_153", fl = "_tabSm_1jp4t_158", _l = "_tabMd_1jp4t_168", D = {
  track: Ys,
  trackWash: Qs,
  trackPanel: Js,
  trackFit: el,
  trackFill: tl,
  trackScroll: nl,
  scroller: ol,
  scrollerFadeEnd: rl,
  scrollerFadeStart: al,
  scrollerFadeBoth: il,
  scrollRow: sl,
  indicator: ll,
  indicatorScroll: cl,
  tab: dl,
  tabScroll: ul,
  tabSm: fl,
  tabMd: _l
};
function zl({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  width: r = "fit",
  layout: i = "equal",
  surface: s,
  panelIdPrefix: l,
  "aria-label": c,
  className: d
}) {
  const h = oe(), p = s ?? h, _ = C(null), f = C(null), u = C(null), m = C([]), [y, v] = L({ left: 0, width: 0 }), [w, x] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((E) => E.id === t)
  ), N = Math.max(e.length, 1), B = i === "scroll";
  he(() => {
    if (!B) return;
    function E() {
      const M = m.current[g];
      M && v({ left: M.offsetLeft, width: M.offsetWidth });
    }
    function I() {
      const M = f.current;
      if (!M) return;
      const ve = M.scrollWidth - M.clientWidth;
      x({
        start: M.scrollLeft > 1,
        end: ve - M.scrollLeft > 1
      });
    }
    E(), I();
    const A = u.current, S = f.current;
    if (!A || !S || typeof ResizeObserver > "u") return;
    const R = new ResizeObserver(() => {
      E(), I();
    });
    return R.observe(A), R.observe(S), S.addEventListener("scroll", I, { passive: !0 }), () => {
      R.disconnect(), S.removeEventListener("scroll", I);
    };
  }, [B, e, g, o]), j(() => {
    const E = _.current, I = m.current[g];
    !E || !I || E.contains(document.activeElement) && (I.focus(), B && I.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [B, g]);
  function T(E) {
    const I = e[E];
    I && n(I.id);
  }
  function Q(E) {
    if (e.length !== 0) {
      if (E.key === "ArrowRight" || E.key === "ArrowDown") {
        E.preventDefault(), T((g + 1) % e.length);
        return;
      }
      if (E.key === "ArrowLeft" || E.key === "ArrowUp") {
        E.preventDefault(), T((g - 1 + e.length) % e.length);
        return;
      }
      if (E.key === "Home") {
        E.preventDefault(), T(0);
        return;
      }
      E.key === "End" && (E.preventDefault(), T(e.length - 1));
    }
  }
  const q = [
    D.track,
    p === "panel" ? D.trackPanel : D.trackWash,
    B ? D.trackScroll : r === "fill" ? D.trackFill : D.trackFit,
    d
  ].filter(Boolean).join(" "), W = l != null && l !== "", U = e.map((E, I) => {
    const A = E.id === t, S = W ? `${l}-${E.id}` : void 0;
    return /* @__PURE__ */ a(
      "button",
      {
        ref: (R) => {
          m.current[I] = R;
        },
        type: "button",
        role: W ? "tab" : "radio",
        id: S ? `${S}-tab` : void 0,
        "data-selected": A ? "true" : void 0,
        "aria-selected": W ? A : void 0,
        "aria-checked": W ? void 0 : A,
        "aria-controls": S,
        tabIndex: A ? 0 : -1,
        className: [
          D.tab,
          o === "sm" ? D.tabSm : D.tabMd,
          B && D.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(E.id),
        children: E.label
      },
      E.id
    );
  });
  return /* @__PURE__ */ a(
    "div",
    {
      ref: _,
      className: q,
      role: W ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: Q,
      style: { "--segment-count": N },
      children: B ? /* @__PURE__ */ a(
        "div",
        {
          ref: f,
          className: [
            D.scroller,
            w.start && w.end && D.scrollerFadeBoth,
            w.start && !w.end && D.scrollerFadeStart,
            !w.start && w.end && D.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ k("div", { ref: u, className: D.scrollRow, children: [
            /* @__PURE__ */ a(
              "span",
              {
                className: [D.indicator, D.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${y.left}px)`,
                  width: y.width
                },
                "aria-hidden": !0
              }
            ),
            U
          ] })
        }
      ) : /* @__PURE__ */ k(me, { children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: D.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        U
      ] })
    }
  );
}
const Vl = _t.shake;
export {
  Tl as Address,
  Fl as AddressGroups,
  Nl as AmountInput,
  Un as ArmadaLogo,
  ot as BOTTOM_SHEET_EXIT_MS,
  Il as BottomSheet,
  vn as Button,
  Wo as ClearButton,
  Al as CopyButton,
  rt as DIALOG_EXIT_MS,
  Ml as Dialog,
  Ll as FlowFooter,
  Ya as FlowModalOverlay,
  jl as FlowShell,
  ge as IconButton,
  Rl as ListRow,
  Sr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  yt as MOBILE_LAYOUT_QUERY,
  Da as ModalShell,
  Fa as ModalStepSwitch,
  ss as Notice,
  Dl as NoticeStack,
  wl as NumericKeypad,
  Ol as RollingBalanceValue,
  nt as SIDE_PANEL_EXIT_MS,
  zl as SegmentedControl,
  Bl as SidePanel,
  mt as Spinner,
  ra as Steps,
  Et as Surface,
  ht as SurfaceContext,
  He as SurfaceProvider,
  ql as Tag,
  ne as Text,
  bl as TextArea,
  vl as TextField,
  Wl as ThemeToggle,
  Pl as TokenBadge,
  yl as Tooltip,
  wr as applyKeypadBackspace,
  br as applyKeypadDecimal,
  vr as applyKeypadDigit,
  kl as applyKeypadKey,
  wi as bottomSheetExitMs,
  Qi as dialogExitMs,
  yr as formatAmountInputDisplay,
  xl as formatHash,
  Nr as groupAddress,
  kr as hasActiveAmount,
  Vl as incompleteCtaShakeClass,
  Sl as modalActionRowEnter,
  $l as modalStepBodyEnter,
  Cl as registerNestedDialog,
  Hl as rollSettleMs,
  gr as sanitizeAmountEdit,
  ie as sanitizeAmountInput,
  Er as shortAddress,
  ui as sidePanelExitMs,
  xr as splitAddressForDisplay,
  Br as useAmountEntryMode,
  Be as useBodyScrollLock,
  Ie as useEscapeKey,
  Re as useFocusTrap,
  jr as useMobileLayout,
  We as useNestedDialogCount,
  El as useNudgeShake,
  Za as useRegisterNestedDialog,
  Me as useRestoreFocus,
  oe as useSurfaceContext
};
