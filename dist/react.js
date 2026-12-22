import { jsx as a, jsxs as k, Fragment as me } from "react/jsx-runtime";
import * as b from "react";
import { useMemo as dt, createContext as Mt, useContext as Dt, forwardRef as pe, useId as q, useSyncExternalStore as Le, useRef as $, useState as L, useEffect as j, isValidElement as ut, cloneElement as Ft, useCallback as $e, useLayoutEffect as he, Children as Tt, createElement as _e, Fragment as At } from "react";
import { useFloating as Ht, autoUpdate as Ot, offset as Wt, flip as Pt, shift as zt } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const Vt = "_shake_1v9hx_2", _t = {
  shake: Vt
}, qt = "_spinner_1yjf6_3", Zt = "_ring_1yjf6_10", Ut = "_md_1yjf6_14", Gt = "_sm_1yjf6_24", Xt = "_lavender_1yjf6_34", Kt = "_current_1yjf6_38", Yt = "_tick_1yjf6_42", Qt = "_tickSweep_1yjf6_1", re = {
  spinner: qt,
  ring: Zt,
  md: Ut,
  sm: Gt,
  lavender: Xt,
  current: Kt,
  tick: Yt,
  tickSweep: Qt,
  static: "_static_1yjf6_92"
}, Jt = { sm: 12, md: 24 };
function ft({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Jt[e], r = dt(() => Array.from({ length: o }, (i, l) => l), [o]), s = [re.spinner, re[e], re[t], n === "static" ? re.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ a("span", { className: re.ring, children: r.map((i) => /* @__PURE__ */ a("span", { className: re.tick, style: { "--i": i } }, i)) })
    }
  );
}
const mt = Mt("wash");
function ne() {
  return Dt(mt);
}
function He({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ a(mt.Provider, { value: e, children: t });
}
const en = "_btn_utddt_4", tn = "_sm_utddt_28", nn = "_md_utddt_35", on = "_lg_utddt_42", rn = "_leading_utddt_49", an = "_trailing_utddt_52", sn = "_icon_utddt_56", ln = "_primary_utddt_80", cn = "_hero_utddt_85", dn = "_secondary_utddt_95", un = "_panel_utddt_100", _n = "_ghost_utddt_105", fn = "_link_utddt_110", mn = "_danger_utddt_141", hn = "_loading_utddt_146", pn = "_notReady_utddt_151", gn = "_disabled_utddt_156", V = {
  btn: en,
  sm: tn,
  md: nn,
  lg: on,
  leading: rn,
  trailing: an,
  icon: sn,
  primary: ln,
  hero: cn,
  secondary: dn,
  panel: un,
  ghost: _n,
  link: fn,
  danger: mn,
  loading: hn,
  notReady: pn,
  disabled: gn
};
function yn({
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
  href: f,
  target: h,
  rel: m,
  onClick: _,
  type: u = "button",
  className: p
}) {
  const y = ne(), v = n ?? y, w = e === "link", x = i || !w && s != null, g = c && !l, C = [
    V.btn,
    V[e],
    V[t],
    v === "panel" && V.panel,
    !w && r != null && V.leading,
    x && V.trailing,
    i && V.loading,
    l && V.disabled,
    g && !i && V.notReady,
    p ?? ""
  ].filter(Boolean).join(" "), D = (Y) => {
    if (i || l) {
      Y.preventDefault();
      return;
    }
    if (c) {
      Y.preventDefault(), d?.();
      return;
    }
    _?.();
  }, F = /* @__PURE__ */ k(me, { children: [
    !w && r != null ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ a("span", { children: o }),
    x ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ a(ft, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ a(
    "a",
    {
      className: C,
      href: l ? void 0 : f,
      target: h,
      rel: m,
      "aria-disabled": l || g ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: D,
      children: F
    }
  ) : /* @__PURE__ */ a(
    "button",
    {
      type: u,
      className: C,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: D,
      children: F
    }
  );
}
const vn = "_button_2bqdl_4", bn = "_circle_2bqdl_22", wn = "_sm_2bqdl_36", kn = "_md_2bqdl_52", xn = "_lg_2bqdl_57", Nn = "_icon_2bqdl_62", En = "_label_2bqdl_87", Sn = "_primary_2bqdl_91", $n = "_hero_2bqdl_96", Cn = "_secondary_2bqdl_106", Ln = "_panel_2bqdl_111", jn = "_ghost_2bqdl_116", Rn = "_loading_2bqdl_121", Bn = "_notReady_2bqdl_126", In = "_disabled_2bqdl_131", U = {
  button: vn,
  circle: bn,
  sm: wn,
  md: kn,
  lg: xn,
  icon: Nn,
  label: En,
  primary: Sn,
  hero: $n,
  secondary: Cn,
  panel: Ln,
  ghost: jn,
  loading: Rn,
  notReady: Bn,
  disabled: In
}, ge = pe(function({
  variant: t = "primary",
  size: n = "md",
  surface: o,
  icon: r,
  label: s,
  "aria-label": i,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: f,
  onClick: h,
  type: m = "button",
  className: _
}, u) {
  const p = ne(), y = o ?? p, v = d && !c, w = [
    U.button,
    U[t],
    U[n],
    y === "panel" && U.panel,
    l && U.loading,
    c && U.disabled,
    v && !l && U.notReady,
    _ ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: u,
      type: m,
      className: w,
      onClick: (g) => {
        if (l || c) {
          g.preventDefault();
          return;
        }
        if (d) {
          g.preventDefault(), f?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: U.circle, children: /* @__PURE__ */ a("span", { className: U.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ a(ft, { size: "sm", tone: "current" }) : r }) }),
        s !== void 0 ? /* @__PURE__ */ a("span", { className: `${U.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function Mn(e) {
  return `armada-text-${e}`;
}
const Dn = "_root_14vmn_3", Fn = "_primary_14vmn_7", Tn = "_secondary_14vmn_11", An = "_muted_14vmn_15", Ve = {
  root: Dn,
  primary: Fn,
  secondary: Tn,
  muted: An
};
function te({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const s = [Mn(e), Ve.root, Ve[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(t, { className: s, ...r });
}
const Hn = "_gem_11k5t_3", On = "_deep_11k5t_10", Wn = "_current_11k5t_17", Pn = "_auto_11k5t_24", zn = "_wordmark_11k5t_31", qe = {
  gem: Hn,
  deep: On,
  current: Wn,
  auto: Pn,
  wordmark: zn
}, Vn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], qn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Zn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const s = `${q().replace(/:/g, "")}-sunrise`, i = `url(#${s})`, l = [qe[t], o].filter(Boolean).join(" ");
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
        Vn.map((d) => /* @__PURE__ */ a("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ a("path", { d: qn, className: qe.wordmark }) : null,
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ k("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ a("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ a("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ a("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ht = "(hover: hover) and (pointer: fine)";
function Un(e) {
  const t = window.matchMedia(ht);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Gn() {
  return window.matchMedia(ht).matches;
}
function Xn() {
  return !0;
}
function Kn() {
  return Le(Un, Gn, Xn);
}
const Yn = "_wrapper_1lm6c_4", Qn = "_tooltip_1lm6c_10", Jn = "_enter_1lm6c_30", eo = "_centered_1lm6c_47", to = "_centeredText_1lm6c_58", no = "_rich_1lm6c_69", oo = "_title_1lm6c_77", ro = "_description_1lm6c_85", ao = "_bulletList_1lm6c_95", so = "_bulletItem_1lm6c_104", io = "_bulletDot_1lm6c_110", lo = "_bulletText_1lm6c_119", co = "_action_1lm6c_128", uo = "_actionText_1lm6c_144", _o = "_tail_1lm6c_156", H = {
  wrapper: Yn,
  tooltip: Qn,
  enter: Jn,
  centered: eo,
  centeredText: to,
  rich: no,
  title: oo,
  description: ro,
  bulletList: ao,
  bulletItem: so,
  bulletDot: io,
  bulletText: lo,
  action: co,
  actionText: uo,
  tail: _o
}, De = 8;
function _l(e) {
  const t = q(), n = $(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, s = e.open !== void 0, i = Kn(), [l, c] = L(!1), d = s ? !!e.open : l, f = () => c(!0), h = () => c(!1), { refs: m, floatingStyles: _, isPositioned: u, placement: p } = Ht({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Wt(De), Pt({ padding: De }), zt({ padding: De })],
    whileElementsMounted: Ot
  });
  j(() => {
    if (s || i || !d) return;
    function x(g) {
      const C = n.current;
      C && (g.target instanceof Node && C.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", x), () => document.removeEventListener("pointerdown", x);
  }, [s, i, d]);
  const [y, v = "center"] = p.split("-"), w = (x) => {
    x.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: [H.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !s && i ? f : void 0,
      onMouseLeave: !s && i ? h : void 0,
      onClick: !s && !i ? () => c((x) => !x) : void 0,
      onFocus: !s && i && !o ? f : void 0,
      onBlur: !s && i && !o ? h : void 0,
      onFocusCapture: !s && i && o ? f : void 0,
      onBlurCapture: !s && i && o ? h : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (x) => {
        n.current = x;
        const g = x?.querySelector("[data-tooltip-anchor]");
        m.setReference(g ?? x);
      },
      children: [
        fo(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ k(
          "div",
          {
            id: t,
            ref: m.setFloating,
            style: { ..._, visibility: u ? "visible" : "hidden" },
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
function fo(e, t) {
  if (!ut(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ft(n, { "aria-describedby": o || void 0 });
}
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
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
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
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const go = /* @__PURE__ */ b.forwardRef(po);
function yo({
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
const vo = /* @__PURE__ */ b.forwardRef(yo);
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
    d: "m8.25 4.5 7.5 7.5-7.5 7.5"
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
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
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
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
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
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const $o = /* @__PURE__ */ b.forwardRef(So);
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
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const Lo = /* @__PURE__ */ b.forwardRef(Co);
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
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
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
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const Io = /* @__PURE__ */ b.forwardRef(Bo);
function Mo({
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
const ye = /* @__PURE__ */ b.forwardRef(Mo), Do = "_clear_1qww1_3", Fo = "_hidden_1qww1_22", To = "_wash_1qww1_28", Ao = "_panel_1qww1_33", Ho = "_icon_1qww1_48", ie = {
  clear: Do,
  hidden: Fo,
  wash: To,
  panel: Ao,
  icon: Ho
};
function Oo({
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
      children: /* @__PURE__ */ a(ye, { className: ie.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Wo = "_root_xeewa_4", Po = "_field_xeewa_12", zo = "_input_xeewa_37", Vo = "_slot_xeewa_44", qo = "_label_xeewa_45", Zo = "_labelled_xeewa_51", Uo = "_sizeMd_xeewa_55", Go = "_sizeLg_xeewa_60", Xo = "_insetEnd_xeewa_67", Ko = "_surfaceWash_xeewa_79", Yo = "_surfacePanel_xeewa_83", Qo = "_inputUi_xeewa_124", Jo = "_inputMono_xeewa_131", er = "_control_xeewa_171", tr = "_floating_xeewa_192", T = {
  root: Wo,
  field: Po,
  input: zo,
  slot: Vo,
  label: qo,
  labelled: Zo,
  sizeMd: Uo,
  sizeLg: Go,
  insetEnd: Xo,
  surfaceWash: Ko,
  surfacePanel: Yo,
  inputUi: Qo,
  inputMono: Jo,
  control: er,
  floating: tr
}, nr = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, fl = pe(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: s,
  clearable: i = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  hint: d,
  className: f,
  id: h,
  type: m = "text",
  value: _,
  defaultValue: u,
  label: p,
  onInput: y,
  disabled: v,
  "aria-label": w,
  "aria-describedby": x,
  ...g
}, C) {
  const D = ne(), F = n ?? D, Y = q(), z = q(), W = h ?? (p ? Y : void 0), Z = [x, d != null && d !== "" ? z : void 0].filter(Boolean).join(" ") || void 0, N = String(_ ?? "").length > 0, [R, A] = L(
    () => String(u ?? "").length > 0
  ), E = _ !== void 0 ? N : R, B = /* @__PURE__ */ a(
    "input",
    {
      ...g,
      ref: C,
      id: W,
      type: m,
      value: _,
      defaultValue: u,
      disabled: v,
      "aria-label": p ? void 0 : w,
      "aria-describedby": Z,
      onInput: (I) => {
        _ === void 0 && A(I.currentTarget.value.length > 0), y?.(I);
      },
      className: [T.input, o === "mono" ? T.inputMono : T.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k("span", { className: [T.root, f].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ k(
      "span",
      {
        className: [
          T.field,
          t === "lg" ? T.sizeLg : T.sizeMd,
          nr[F],
          p ? T.labelled : "",
          p && E ? T.floating : "",
          i && !v || s ? T.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ a("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
          p ? /* @__PURE__ */ k("span", { className: T.control, children: [
            B,
            /* @__PURE__ */ a("label", { className: T.label, htmlFor: W, children: p })
          ] }) : B,
          i && !v ? /* @__PURE__ */ a(Oo, { surface: F, label: l, hidden: !N, onClear: c }) : null,
          s ? /* @__PURE__ */ a("span", { className: T.slot, "aria-hidden": !0, children: s }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ a(te, { id: z, as: "p", variant: "role-supporting", tone: "secondary", children: d }) : null
  ] });
}), or = "_root_k3c5z_3", rr = "_input_k3c5z_10", ar = "_surfaceWash_k3c5z_27", sr = "_surfacePanel_k3c5z_31", ir = "_count_k3c5z_71", le = {
  root: or,
  input: rr,
  surfaceWash: ar,
  surfacePanel: sr,
  count: ir
};
function ml({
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
  const d = ne(), f = e ?? d, h = q(), m = r ?? h, _ = q(), u = q(), p = String(i ?? "").length, y = t && s != null, v = n != null && n !== "", w = [l, v ? u : void 0, y ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [le.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a(
      "textarea",
      {
        ...c,
        id: m,
        value: i,
        maxLength: s,
        "aria-describedby": w,
        className: [le.input, f === "panel" ? le.surfacePanel : le.surfaceWash].join(" ")
      }
    ),
    v ? /* @__PURE__ */ a(te, { id: u, as: "p", variant: "role-supporting", tone: "secondary", children: n }) : null,
    y ? /* @__PURE__ */ k("p", { id: _, className: le.count, children: [
      p,
      "/",
      s
    ] }) : null
  ] });
}
const lr = "_root_1g6y0_3", cr = "_rootFullWidth_1g6y0_13", dr = "_key_1g6y0_17", ur = "_keyBackspace_1g6y0_54", _r = "_backspaceIcon_1g6y0_58", ce = {
  root: lr,
  rootFullWidth: cr,
  key: dr,
  keyBackspace: ur,
  backspaceIcon: _r
}, fr = [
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
function hl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ce.root, n && ce.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, role: "group", "aria-label": "Amount keypad", children: fr.map((r) => {
    const s = r === "backspace";
    return /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: [ce.key, s && ce.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": s ? "Delete" : r === "." ? "Decimal point" : r,
        children: s ? /* @__PURE__ */ a(go, { className: ce.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function se(e) {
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
function mr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function hr(e, t) {
  const n = mr(e, t);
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
function pr(e, t) {
  return se(hr(e, t));
}
function gr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function yr(e, t) {
  return /^\d$/.test(t) ? se(`${e}${t}`) : se(e);
}
function vr(e) {
  return e ? e.includes(".") ? se(e) : se(`${e}.`) : "0.";
}
function br(e) {
  return e ? se(e.slice(0, -1)) : "";
}
function pl(e, t) {
  return t === "backspace" ? br(e) : t === "." ? vr(e) : yr(e, t);
}
function wr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const pt = "…", Ze = 8, Ue = 4, Ge = 4, Xe = 4, Ke = 6, Ye = 6;
function kr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ze + Ue + 3 ? null : { prefix: "", head: t.slice(0, Ze), tail: t.slice(-Ue) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ge + Xe ? null : { prefix: "0x", head: n.slice(0, Ge), tail: n.slice(-Xe) };
  }
  return null;
}
function xr(e) {
  const t = kr(e);
  return t ? `${t.prefix}${t.head}${pt}${t.tail}` : e;
}
function Nr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function gl(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${pt}${t.slice(-Ye)}`;
}
const Er = 479, gt = `(max-width: ${Er}px)`;
function Sr(e) {
  const t = window.matchMedia(gt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function $r() {
  return window.matchMedia(gt).matches;
}
function Cr() {
  return !1;
}
function Lr() {
  return Le(Sr, $r, Cr);
}
function jr(e = typeof window > "u" ? "" : window.location.search) {
  const t = Lr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Rr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function yl() {
  const [e, t] = L(!1), n = $e(() => {
    Rr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = $e((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Br = "_root_n3nbl_3", Ir = "_keypad_n3nbl_10", Mr = "_field_n3nbl_16", Dr = "_measure_n3nbl_31", Fr = "_display_n3nbl_44", Tr = "_input_n3nbl_45", Ar = "_fieldHasValue_n3nbl_71", Hr = "_displayActive_n3nbl_75", Or = "_displayError_n3nbl_80", Wr = "_inputInert_n3nbl_101", Pr = "_caret_n3nbl_105", zr = "_caretError_n3nbl_124", Vr = "_describedBy_n3nbl_145", O = {
  root: Br,
  keypad: Ir,
  field: Mr,
  measure: Dr,
  display: Fr,
  input: Tr,
  fieldHasValue: Ar,
  displayActive: Hr,
  displayError: Or,
  inputInert: Wr,
  caret: Pr,
  caretError: zr,
  describedBy: Vr
};
function qr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Qe = 2, Zr = 2;
function Ur(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), s = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -s;
  if (!n) {
    const h = e.value.slice(t) || "0", m = l.measureText(h);
    return c - m.actualBoundingBoxLeft - Qe - Zr;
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
const vl = pe(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: s = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: f
}, h) {
  const m = jr(), u = (s === "auto" ? m : s) === "keypad", p = q(), y = $(null), v = $(null), w = $(null), [x, g] = L(!1), [C, D] = L(0), [F, Y] = L(null), z = gr(t), W = wr(t), Z = !!r, N = $e(
    (E) => {
      y.current = E, Je(h, E), Je(l, E);
    },
    [h, l]
  ), R = $(!1);
  j(() => {
    if (R.current) return;
    if (!i || u) {
      R.current = !0;
      return;
    }
    const E = window.setTimeout(() => {
      R.current = !0;
      const B = y.current;
      B?.focus({ preventScroll: !0 }), B && document.activeElement === B && g(!0);
    }, 0);
    return () => window.clearTimeout(E);
  }, [i, u]);
  const A = $e(() => {
    const E = y.current;
    if (!E) return;
    const B = Ur(E);
    D((I) => Math.abs(I - B) < 0.5 ? I : B);
  }, []);
  return j(() => {
    if (!x) return;
    const E = () => {
      document.activeElement === y.current && A();
    };
    return document.addEventListener("selectionchange", E), () => document.removeEventListener("selectionchange", E);
  }, [x, A]), he(() => {
    x && A();
  }, [x, z, F, A]), he(() => {
    const E = v.current, B = w.current;
    if (!E || !B) return;
    const I = () => {
      const be = getComputedStyle(E), Rt = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), Bt = E.clientWidth - Rt, It = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), Pe = qr(B.scrollWidth, Bt, It);
      Y((ze) => ze === Pe ? ze : Pe);
    };
    I();
    const ve = new ResizeObserver(I);
    return ve.observe(E), () => ve.disconnect();
  }, [z]), /* @__PURE__ */ k(
    "div",
    {
      ref: v,
      className: [O.root, u ? O.keypad : "", c ? _t.shake : "", f].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [O.field, W ? O.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ a("span", { ref: w, className: O.measure, "aria-hidden": !0, children: z || "0" }),
              /* @__PURE__ */ a(
                "span",
                {
                  className: [O.display, W ? O.displayActive : "", Z ? O.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? z : "0"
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
                  value: z,
                  onChange: (E) => n(pr(E.target.value, z)),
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
                  style: { left: C },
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
}), Gr = "_container_1w8ub_3", Xr = "_headerRow_1w8ub_10", Kr = "_stepName_1w8ub_16", Yr = "_stepCount_1w8ub_25", Qr = "_progressBar_1w8ub_34", Jr = "_segment_1w8ub_40", ea = "_active_1w8ub_47", ta = "_error_1w8ub_51", na = "_confirmed_1w8ub_55", G = {
  container: Gr,
  headerRow: Xr,
  stepName: Kr,
  stepCount: Yr,
  progressBar: Qr,
  segment: Jr,
  active: ea,
  error: ta,
  confirmed: na
};
function oa({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const s = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ k("div", { className: G.container, children: [
    /* @__PURE__ */ k("div", { className: G.headerRow, children: [
      /* @__PURE__ */ a("span", { className: G.stepName, children: s }),
      r ? null : /* @__PURE__ */ a("span", { className: G.stepCount, children: i })
    ] }),
    /* @__PURE__ */ a("div", { className: G.progressBar, children: e.map((l, c) => {
      const d = c < t, f = [
        G.segment,
        n === "confirmed" && G.confirmed,
        n === "error" && d && G.error,
        n === "default" && d && G.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ a("div", { className: f }, c);
    }) })
  ] });
}
const ra = "_srOnly_1kuax_3", aa = {
  srOnly: ra
}, sa = 220, ia = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, la = "_shell_1ga69_3", ca = "_shellSimple_1ga69_18", da = "_shellImmersive_1ga69_27", ua = "_headerImmersive_1ga69_32", _a = "_headerSideSlot_1ga69_40", fa = "_back_1ga69_41", ma = "_headerCenter_1ga69_42", ha = "_close_1ga69_46", pa = "_contentImmersive_1ga69_52", ga = "_contentExit_1ga69_58", ya = "_stepBodyEnter_1ga69_65", va = "_actionRowEnter_1ga69_66", ba = "_headerExit_1ga69_72", wa = "_header_1ga69_32", ka = "_headerSimple_1ga69_114", xa = "_headerTitle_1ga69_136", Na = "_backIcon_1ga69_179", Ea = "_headerNoSteps_1ga69_225", Sa = "_logoSlot_1ga69_229", $a = "_logo_1ga69_229", Ca = "_stepsWrap_1ga69_240", La = "_content_1ga69_52", ja = "_contentSimple_1ga69_256", Ra = "_stepShell_1ga69_275", Ba = "_stepShellFollowup_1ga69_283", Ia = "_stepShellExit_1ga69_287", S = {
  shell: la,
  shellSimple: ca,
  shellImmersive: da,
  headerImmersive: ua,
  headerSideSlot: _a,
  back: fa,
  headerCenter: ma,
  close: ha,
  contentImmersive: pa,
  contentExit: ga,
  stepBodyEnter: ya,
  actionRowEnter: va,
  headerExit: ba,
  header: wa,
  headerSimple: ka,
  headerTitle: xa,
  backIcon: Na,
  headerNoSteps: Ea,
  logoSlot: Sa,
  logo: $a,
  stepsWrap: Ca,
  content: La,
  contentSimple: ja,
  stepShell: Ra,
  stepShellFollowup: Ba,
  stepShellExit: Ia
}, bl = S.actionRowEnter, wl = S.stepBodyEnter;
function Ma({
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
  exiting: f = !1,
  onClose: h,
  closeButtonRef: m,
  children: _
}) {
  const u = $(null), p = m ?? u, y = i === "simple", v = l === "immersive", w = [
    S.header,
    (s || y) && S.headerNoSteps,
    y && S.headerSimple,
    v && S.headerImmersive,
    f && S.headerExit
  ].filter(Boolean).join(" "), x = [
    S.shell,
    y && S.shellSimple,
    v && S.shellImmersive
  ].filter(Boolean).join(" "), g = [
    S.content,
    y && S.contentSimple,
    v && S.contentImmersive,
    f && S.contentExit
  ].filter(Boolean).join(" "), C = /* @__PURE__ */ a(
    ge,
    {
      ref: p,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? S.close : void 0,
      icon: /* @__PURE__ */ a(ye, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ k("div", { className: x, style: f ? ia : void 0, children: [
    /* @__PURE__ */ a("header", { className: w, children: y ? /* @__PURE__ */ k(me, { children: [
      d ? /* @__PURE__ */ a("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ a(ho, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ a("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ a("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ a("h1", { className: v ? aa.srOnly : `${S.headerTitle} armada-text-role-title`, children: o }),
      C
    ] }) : /* @__PURE__ */ k(me, { children: [
      /* @__PURE__ */ a("div", { className: S.logoSlot, children: /* @__PURE__ */ a(Zn, { variant: "mark", tone: "auto", className: S.logo }) }),
      s ? null : /* @__PURE__ */ a("div", { className: S.stepsWrap, children: /* @__PURE__ */ a(
        oa,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      C
    ] }) }),
    /* @__PURE__ */ a("div", { className: g, children: _ })
  ] });
}
function Da() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Fa({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = $(t);
  o.current = t;
  const r = $(e), s = $(e), i = $("idle"), l = $(null), [c, d] = L(e), [f, h] = L(t), [m, _] = L("idle"), [u, p] = L(!1);
  function y(w) {
    r.current = w, s.current = w, i.current = "idle", d(w), h(o.current), _("idle");
  }
  he(() => {
    if (n || Da()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (s.current = e, i.current !== "exit" && (i.current = "exit", _("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(s.current);
    }, sa)));
  }, [e, n]), he(() => {
    m === "idle" && e === c && h(t);
  }, [t, m, e, c]), j(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const v = [
    S.stepShell,
    m === "exit" ? S.stepShellExit : "",
    u && m !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "div",
    {
      className: v,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: f
    }
  );
}
let fe = 0, Se = null;
function Ta() {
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
function Aa() {
  if (fe = Math.max(0, fe - 1), fe > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Re(e) {
  j(() => {
    if (e)
      return Ta(), Aa;
  }, [e]);
}
const ae = [];
let Ce = !1;
function yt(e) {
  if (e.key !== "Escape") return;
  const t = ae[ae.length - 1];
  t && (e.preventDefault(), t());
}
function Ha() {
  Ce || (Ce = !0, document.addEventListener("keydown", yt));
}
function Oa() {
  ae.length === 0 && Ce && (document.removeEventListener("keydown", yt), Ce = !1);
}
function Be(e, t = !0) {
  const n = $(e);
  n.current = e, j(() => {
    if (!t) return;
    const o = () => n.current();
    return ae.push(o), Ha(), () => {
      const r = ae.indexOf(o);
      r >= 0 && ae.splice(r, 1), Oa();
    };
  }, [t]);
}
const Wa = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Pa(e) {
  return Array.from(e.querySelectorAll(Wa)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Ie(e, t = !0) {
  j(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const s = Pa(e.current);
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
const ee = [];
let za = 0, Oe = 0;
const Ae = /* @__PURE__ */ new Set();
function vt(e) {
  return Ae.add(e), () => Ae.delete(e);
}
function et() {
  return Oe;
}
function bt() {
  Ae.forEach((e) => e());
}
function wt() {
  const e = ++za;
  return ee.push(e), Oe = ee.length, bt(), e;
}
function kt(e) {
  const t = ee.indexOf(e);
  t >= 0 && ee.splice(t, 1), Oe = ee.length, bt();
}
function Va() {
  return ee[ee.length - 1] ?? 0;
}
function kl() {
  const e = wt();
  return () => kt(e);
}
function qa(e) {
  const t = Le(vt, Va, () => 0), [n, o] = L(0);
  return j(() => {
    if (!e) return;
    const r = wt();
    return o(r), () => {
      kt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function We() {
  return Le(vt, et, et);
}
function Me(e) {
  const t = $(null);
  j(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Za = "_overlay_16axk_3", Ua = "_overlaySkipEnter_16axk_25", Ga = "_overlayExiting_16axk_30", Xa = "_dialog_16axk_43", we = {
  overlay: Za,
  overlaySkipEnter: Ua,
  overlayExiting: Ga,
  dialog: Xa
};
function Ka({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: s
}) {
  const i = $(null), l = We(), c = l === 0;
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
const Ya = "_root_r2z1w_4", Qa = "_slot_r2z1w_11", Ja = "_rootStack_r2z1w_18", ke = {
  root: Ya,
  slot: Qa,
  rootStack: Ja
};
function xe({ action: e, fallback: t }) {
  return /* @__PURE__ */ a(
    yn,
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
function es(e) {
  return e.variant === "danger" ? (console.warn("FlowFooter: danger replaces the primary. It is not the secondary."), { ...e, variant: "secondary" }) : e.variant !== "ghost" ? e : (console.warn("FlowFooter: the secondary action cannot be ghost."), { ...e, variant: "secondary" });
}
function xl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ke.root, o === "stack" && ke.rootStack, n].filter(Boolean).join(" "), s = t ? es(t) : void 0;
  return o === "stack" ? /* @__PURE__ */ k("footer", { className: r, children: [
    /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }),
    s ? /* @__PURE__ */ a(xe, { action: s, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ k("footer", { className: r, children: [
    s ? /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: s, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ a("div", { className: ke.slot, children: /* @__PURE__ */ a(xe, { action: e, fallback: "primary" }) })
  ] });
}
const ts = "_stepColumn_mpztm_4", ns = "_stepColumnFill_mpztm_13", tt = {
  stepColumn: ts,
  stepColumnFill: ns
};
function Nl({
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
  headerCenter: f,
  onBack: h,
  fill: m = !1,
  children: _
}) {
  if (!e && !l) return null;
  const u = [tt.stepColumn, m && tt.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(Ka, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ a(
    Ma,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: s,
      hideSteps: i,
      exiting: l,
      chrome: d,
      headerCenter: f,
      onBack: h,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ a(Fa, { stepKey: c, skipExit: l, children: /* @__PURE__ */ a("div", { className: u, children: _ }) }) : /* @__PURE__ */ a("div", { className: u, children: _ })
    }
  ) });
}
const oe = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80,
  "panel-out": 240
}, os = "_scrim_m66dy_3", rs = "_scrimExit_m66dy_13", as = "_panel_m66dy_17", ss = "_panelExit_m66dy_34", is = "_header_m66dy_38", ls = "_title_m66dy_50", cs = "_body_m66dy_60", Q = {
  scrim: os,
  scrimExit: rs,
  panel: as,
  panelExit: ss,
  header: is,
  title: ls,
  body: cs
}, nt = oe["panel-out"];
function ds() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function El({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: s,
  bodyClassName: i,
  children: l
}) {
  const c = q(), d = $(null), [f, h] = L(e), [m, _] = L(!1), u = We(), p = u === 0;
  if (Re(e || m), Me(f), Be(t, f && !m), Ie(d, f && p), j(() => {
    if (e) {
      h(!0), _(!1);
      return;
    }
    if (!f) return;
    const v = ds();
    if (v === 0) {
      h(!1), _(!1);
      return;
    }
    _(!0);
    const w = window.setTimeout(() => {
      h(!1), _(!1);
    }, v);
    return () => window.clearTimeout(w);
  }, [e, f]), j(() => {
    !f || m || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [f, m, e, p]), !f) return null;
  const y = [Q.panel, r, m && Q.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [Q.scrim, m && Q.scrimExit].filter(Boolean).join(" "),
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
              n ? /* @__PURE__ */ k("div", { className: [Q.header, s].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${Q.title} armada-text-role-title`, children: n }),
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
              /* @__PURE__ */ a("div", { className: [Q.body, i].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const us = "_scrim_10vn1_3", _s = "_scrimExit_10vn1_17", fs = "_sheet_10vn1_21", ms = "_sheetExit_10vn1_42", hs = "_handleRow_10vn1_46", ps = "_handle_10vn1_46", gs = "_header_10vn1_60", ys = "_title_10vn1_70", vs = "_body_10vn1_80", X = {
  scrim: us,
  scrimExit: _s,
  sheet: fs,
  sheetExit: ms,
  handleRow: hs,
  handle: ps,
  header: gs,
  title: ys,
  body: vs
}, ot = oe["panel-out"];
function bs() {
  return typeof window > "u" ? ot : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ot;
}
function Sl({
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
  const f = q(), h = $(null), [m, _] = L(e), [u, p] = L(!1), y = $(n);
  y.current = n;
  const v = We(), w = v === 0;
  if (Re(e || u), Me(m), Be(t, m && !u), Ie(h, m && w), j(() => {
    if (e) {
      _(!0), p(!1);
      return;
    }
    if (!m) return;
    const g = bs();
    if (g === 0) {
      _(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const C = window.setTimeout(() => {
      _(!1), p(!1), y.current?.();
    }, g);
    return () => window.clearTimeout(C);
  }, [e, m]), j(() => {
    !m || u || !e || !w || h.current?.focus({ preventScroll: !0 });
  }, [m, u, e, w]), !m) return null;
  const x = [X.sheet, i, u && X.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [X.scrim, u && X.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? f : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": v > 0 ? !0 : void 0,
            className: x,
            tabIndex: -1,
            ref: h,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ a("div", { className: X.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ a("span", { className: X.handle }) }),
              o ? /* @__PURE__ */ k("div", { className: [X.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: f, className: `${X.title} armada-text-role-title`, children: o }),
                s ? /* @__PURE__ */ a(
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
              /* @__PURE__ */ a("div", { className: [X.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const ws = "_surface_137qj_1", ks = "_pass_137qj_13", xs = "_hero_137qj_20", Ns = "_featured_137qj_25", Es = "_subtle_137qj_30", Ss = "_item_137qj_35", $s = "_subtlePanel_137qj_40", Cs = "_itemPanel_137qj_44", de = {
  surface: ws,
  pass: ks,
  hero: xs,
  featured: Ns,
  subtle: Es,
  item: Ss,
  subtlePanel: $s,
  itemPanel: Cs
};
function Ls(e) {
  const t = e.trim();
  return t.includes("(") || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(t) ? t : t.startsWith("--") ? `var(${t})` : t.startsWith("primitives-") || t.startsWith("semantic-") ? `var(--${t})` : `var(--primitives-${t})`;
}
function xt({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  nestedPad: r,
  style: s,
  children: i,
  ...l
}) {
  const c = ne(), f = (t ?? (e === "subtle" || e === "item" ? c : "wash")) === "panel", h = [
    de.surface,
    de[e],
    f && e === "subtle" && de.subtlePanel,
    f && e === "item" && de.itemPanel,
    o
  ].filter(Boolean).join(" "), m = r ? { ...s, "--surface-nested-pad": Ls(r) } : s;
  return /* @__PURE__ */ a(n, { className: h, style: m, ...l, children: /* @__PURE__ */ a("span", { className: de.pass, children: i }) });
}
const js = "_row_zde3h_4", Rs = "_interactive_zde3h_24", Bs = "_copy_zde3h_28", Is = "_title_zde3h_36", Ms = "_subtitle_zde3h_37", Ds = "_trailing_zde3h_49", Fs = "_end_zde3h_54", Ts = "_chevron_zde3h_61", As = "_wash_zde3h_69", Hs = "_panel_zde3h_73", K = {
  row: js,
  interactive: Rs,
  copy: Bs,
  title: Is,
  subtitle: Ms,
  trailing: Ds,
  end: Fs,
  chevron: Ts,
  wash: As,
  panel: Hs
};
function $l({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  chevron: r = !0,
  surface: s,
  onClick: i,
  href: l,
  id: c,
  nestedPad: d,
  style: f,
  "aria-label": h,
  className: m
}) {
  const _ = ne(), u = s ?? _, p = l != null || i != null, y = p && r, v = [K.row, p && K.interactive, K[u], m].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    xt,
    {
      as: l != null ? "a" : p ? "button" : "div",
      level: "subtle",
      surface: u,
      id: c,
      nestedPad: d,
      style: f,
      className: v,
      href: l,
      "aria-label": h,
      type: l == null && p ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ k("span", { className: K.copy, children: [
          /* @__PURE__ */ a("span", { className: `${K.title} armada-text-role-row-title`, children: t }),
          n != null ? /* @__PURE__ */ a("span", { className: `${K.subtitle} armada-text-role-meta`, children: n }) : null
        ] }),
        o != null || y ? /* @__PURE__ */ k("span", { className: K.end, children: [
          o != null ? /* @__PURE__ */ a("span", { className: K.trailing, children: o }) : null,
          y ? /* @__PURE__ */ a(wo, { className: K.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Os = "_overlay_1nwes_4", Ws = "_dialog_1nwes_16", Ps = "_header_1nwes_28", zs = "_title_1nwes_37", Vs = "_body_1nwes_44", qs = "_introGroup_1nwes_52", Zs = "_footer_1nwes_58", J = {
  overlay: Os,
  dialog: Ws,
  header: Ps,
  title: zs,
  body: Vs,
  introGroup: qs,
  footer: Zs
};
function Cl({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  detail: r,
  dismissible: s = !0,
  children: i,
  footer: l
}) {
  const c = q(), d = $(null), f = qa(e);
  Re(e), Me(e), Be(s ? t : () => {
  }, e && f), Ie(d, e && f), j(() => {
    !e || !f || d.current?.focus({ preventScroll: !0 });
  }, [e, f]);
  const h = o != null && o !== "", m = r != null && r !== "";
  return m && !h && console.warn("Dialog: detail explains the intro, so it needs an intro."), e ? je(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: J.overlay,
        role: "presentation",
        onClick: s ? t : void 0,
        children: /* @__PURE__ */ k(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": c,
            className: J.dialog,
            tabIndex: -1,
            ref: d,
            onClick: (_) => _.stopPropagation(),
            children: [
              /* @__PURE__ */ k("div", { className: J.header, children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${J.title} armada-text-role-title`, children: n }),
                s ? /* @__PURE__ */ a(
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
              /* @__PURE__ */ k("div", { className: J.body, children: [
                h ? /* @__PURE__ */ k("div", { className: J.introGroup, children: [
                  /* @__PURE__ */ a(te, { as: "p", variant: "role-body", children: o }),
                  m ? /* @__PURE__ */ a(te, { as: "p", variant: "role-supporting", tone: "secondary", children: r }) : null
                ] }) : null,
                i
              ] }),
              l != null ? /* @__PURE__ */ a("div", { className: J.footer, children: l }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  ) : null;
}
const Us = "_notice_x8lsl_1", Gs = "_icon_x8lsl_13", Xs = "_info_x8lsl_25", Ks = "_warning_x8lsl_29", Ys = "_error_x8lsl_33", Qs = "_copy_x8lsl_37", Js = "_action_x8lsl_46", ue = {
  notice: Us,
  icon: Gs,
  info: Xs,
  warning: Ks,
  error: Ys,
  copy: Qs,
  action: Js
}, ei = {
  info: Lo,
  warning: $o,
  error: Eo
};
function ti({ tone: e, title: t, body: n, action: o, className: r }) {
  const s = ei[e], i = e === "error", l = [ue.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    xt,
    {
      level: "featured",
      className: l,
      role: i ? "alert" : "status",
      ...i ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ a("span", { className: [ue.icon, ue[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ a(s, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ k("span", { className: ue.copy, children: [
          t ? /* @__PURE__ */ a(te, { as: "span", variant: "role-title", children: t }) : null,
          /* @__PURE__ */ a(te, { as: "span", variant: "role-supporting", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ a("span", { className: ue.action, children: o }) : null
      ]
    }
  );
}
const ni = "_stack_qd7rp_1", oi = {
  stack: ni
}, Fe = { error: 0, warning: 1, info: 2 };
function Ll({ children: e, className: t }) {
  const n = Tt.toArray(e).sort((o, r) => rt(o) - rt(r));
  return /* @__PURE__ */ a("div", { className: [oi.stack, t].filter(Boolean).join(" "), children: n });
}
function rt(e) {
  if (!ut(e) || e.type !== ti) return Fe.info + 1;
  const t = e.props.tone;
  return t != null ? Fe[t] : Fe.info + 1;
}
function jl({ address: e, className: t }) {
  const n = xr(e);
  return /* @__PURE__ */ a(te, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const ri = "_root_10lop_1", ai = "_group_10lop_15", at = {
  root: ri,
  group: ai
};
function Rl({ value: e, className: t }) {
  const n = [at.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, children: Nr(e).map((o, r) => /* @__PURE__ */ a("span", { className: at.group, children: o }, r)) });
}
const si = "_copy_in4cf_1", ii = "_icon_in4cf_25", li = "_copied_in4cf_30", Ne = {
  copy: si,
  icon: ii,
  copied: li
}, ci = 2e3;
function Bl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, s] = L(!1), i = $(null);
  j(() => () => {
    i.current && clearTimeout(i.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    s(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => s(!1), ci);
  }
  const c = [Ne.copy, r && Ne.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ a(vo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ a(xo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const di = oe["balance-roll-start"], ui = oe["balance-roll"], Nt = oe["balance-stagger"], st = oe["balance-fold"], _i = oe["balance-settle"];
function fi() {
  return di;
}
function Et() {
  return ui;
}
const mi = "_root_b6o2y_3", hi = "_digitColumn_b6o2y_13", pi = "_digitTrack_b6o2y_21", gi = "_digitTrackRoll_b6o2y_28", yi = "_digitHidden_b6o2y_37", vi = "_digitVisible_b6o2y_41", bi = "_digitCell_b6o2y_46", wi = "_separator_b6o2y_53", ki = "_separatorVisible_b6o2y_61", xi = "_paddingFold_b6o2y_70", Ni = "_collapsed_b6o2y_75", P = {
  root: mi,
  digitColumn: hi,
  digitTrack: pi,
  digitTrackRoll: gi,
  digitHidden: yi,
  digitVisible: vi,
  digitCell: bi,
  separator: wi,
  separatorVisible: ki,
  paddingFold: xi,
  collapsed: Ni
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
    intDigits: o.split("").map((s) => Number(s)),
    fracDigits: r.split("").map((s) => Number(s))
  };
}
function ct(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function $t(e, t, n) {
  if (t !== "fromValue" || !n)
    return it(e).map((u, p, y) => {
      const v = y.slice(0, p).filter((w) => w.type === "digit").length;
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
  const o = lt(n), r = lt(e), s = Math.max(o.intDigits.length, r.intDigits.length, 1), i = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < s ? u >= s - p.int : u - s < p.frac;
  for (; o.intDigits.length < s; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < s; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < i; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < i; ) r.fracDigits.push(0);
  const f = i > 0 ? `${ct(r.intDigits)}.${"0".repeat(i)}` : ct(r.intDigits), h = [...o.intDigits, ...o.fracDigits], m = [...r.intDigits, ...r.fracDigits];
  let _ = 0;
  return it(f).map((u) => {
    if (u.type === "separator") {
      const y = u.char === ".";
      return {
        type: "separator",
        char: u.char,
        key: u.key,
        digitIndex: _,
        inFrom: y ? l.frac > 0 : d(_ - 1, l),
        inTo: y ? c.frac > 0 : d(_ - 1, c)
      };
    }
    const p = {
      type: "digit",
      key: u.key,
      digitIndex: _,
      fromDigit: h[_] ?? 0,
      toDigit: m[_] ?? 0,
      inFrom: d(_, l),
      inTo: d(_, c)
    };
    return _ += 1, p;
  });
}
function Ei(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, s = t && !r, i = Math.max(0, n - st + e.digitIndex * o);
  return {
    className: [P.paddingFold, !r && P.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${st}ms`,
      transitionDelay: s ? `${i}ms` : void 0
    }
  };
}
function Ct(e, t, n) {
  return t + Math.max(0, e - 1) * n + _i;
}
function Il(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = Et(),
  digitStaggerMs: r = Nt
} = {}) {
  const s = $t(e, t, n).filter((i) => i.type === "digit");
  return Ct(s.length, o, r);
}
function Si(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + St * 10 + n;
}
function $i() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ci({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: s,
  digitStaggerMs: i,
  fold: l
}) {
  const c = e, d = Si(e, t), f = o ? d : c, h = o && d !== c;
  return /* @__PURE__ */ a(
    "span",
    {
      className: [P.digitColumn, r ? P.digitVisible : P.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(
        "span",
        {
          className: h ? `${P.digitTrack} ${P.digitTrackRoll}` : P.digitTrack,
          style: {
            "--digit-offset": f,
            transitionDuration: h ? `${s}ms` : void 0,
            transitionDelay: h ? `${n * i}ms` : void 0
          },
          children: Array.from({ length: (St + 2) * 10 }, (m, _) => /* @__PURE__ */ a("span", { className: P.digitCell, children: _ % 10 }, _))
        }
      )
    }
  );
}
function Ml({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: s = 0,
  rollStartMs: i = fi(),
  rollDurationMs: l = Et(),
  digitStaggerMs: c = Nt,
  onRollEnd: d
}) {
  const f = $i(), h = n && !f, [m, _] = L(!h || o === "fromValue"), [u, p] = L(!1), y = dt(
    () => $t(e, o, r),
    [e, o, r]
  );
  j(() => {
    if (!h) {
      _(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      _(!0), p(!1);
      let D = 0;
      const F = window.requestAnimationFrame(() => {
        D = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(D);
      };
    }
    _(!1), p(!1);
    const g = s === 0 ? i : 0, C = window.setTimeout(() => {
      _(!0), p(!0);
    }, g);
    return () => window.clearTimeout(C);
  }, [h, o, i, s, e, r]);
  const v = $(d);
  j(() => {
    v.current = d;
  });
  const w = y.filter((g) => g.type === "digit").length;
  j(() => {
    if (!h) {
      v.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => v.current?.(),
      Ct(w, l, c)
    );
    return () => window.clearTimeout(g);
  }, [h, u, l, c, w]);
  const x = [P.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: y.map((g) => {
    const C = Ei(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ a(
      Ci,
      {
        fromDigit: g.fromDigit,
        toDigit: g.toDigit,
        digitIndex: g.digitIndex,
        animating: u,
        visible: m,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: C
      },
      g.key
    ) : /* @__PURE__ */ a(
      "span",
      {
        className: [P.separator, m && P.separatorVisible, C?.className].filter(Boolean).join(" "),
        style: C?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ a("span", { className: x, "aria-label": e, children: e });
}
const Li = "_glyph_8bioo_1", ji = {
  glyph: Li
};
function Dl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ a(
    ge,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ a("span", { className: ji.glyph, children: n ? /* @__PURE__ */ a(Io, { strokeWidth: 1.5 }) : /* @__PURE__ */ a(Ro, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const Lt = pe(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? _e("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : _e(At, null, n);
    const s = o.className ? `web3icons ${o.className}` : "web3icons";
    return _e(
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
Lt.displayName = "BaseIcon";
const Ri = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = pe(
    ({ variant: s = o, fallback: i, ...l }, c) => {
      const d = t[s];
      return d ? _e(
        Lt,
        { fallback: i, ...l, ref: c },
        jt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${s}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function jt(e) {
  return e.map((t, n) => {
    const [o, r, s] = t, { style: i, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...i && { style: i }
    }, d = s ? jt(s) : void 0;
    return _e(o, c, d);
  });
}
const Bi = {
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
}, Ii = Ri("TokenUSDC", Bi), Mi = "_badge_qlmjk_1", Di = "_md_qlmjk_10", Fi = "_sm_qlmjk_15", Ti = "_icon_qlmjk_20", Ee = {
  badge: Mi,
  md: Di,
  sm: Fi,
  icon: Ti
};
function Fl({ size: e = "md", className: t }) {
  const n = [Ee.badge, e === "sm" ? Ee.sm : Ee.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ a(Ii, { variant: "branded", className: Ee.icon }) });
}
const Ai = "_tag_8jmbz_1", Hi = "_dot_8jmbz_18", Oi = "_active_8jmbz_25", Wi = "_warning_8jmbz_26", Pi = "_error_8jmbz_27", zi = "_neutral_8jmbz_28", Vi = "_lavender_8jmbz_29", Te = {
  tag: Ai,
  dot: Hi,
  active: Oi,
  warning: Wi,
  error: Pi,
  neutral: zi,
  lavender: Vi
};
function Tl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ k("span", { className: [Te.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ a("span", { className: [Te.dot, Te[t]].join(" ") }),
    e
  ] });
}
const qi = "_track_1jp4t_1", Zi = "_trackWash_1jp4t_11", Ui = "_trackPanel_1jp4t_15", Gi = "_trackFit_1jp4t_19", Xi = "_trackFill_1jp4t_24", Ki = "_trackScroll_1jp4t_28", Yi = "_scroller_1jp4t_34", Qi = "_scrollerFadeEnd_1jp4t_45", Ji = "_scrollerFadeStart_1jp4t_46", el = "_scrollerFadeBoth_1jp4t_47", tl = "_scrollRow_1jp4t_98", nl = "_indicator_1jp4t_105", ol = "_indicatorScroll_1jp4t_117", rl = "_tab_1jp4t_133", al = "_tabScroll_1jp4t_153", sl = "_tabSm_1jp4t_158", il = "_tabMd_1jp4t_168", M = {
  track: qi,
  trackWash: Zi,
  trackPanel: Ui,
  trackFit: Gi,
  trackFill: Xi,
  trackScroll: Ki,
  scroller: Yi,
  scrollerFadeEnd: Qi,
  scrollerFadeStart: Ji,
  scrollerFadeBoth: el,
  scrollRow: tl,
  indicator: nl,
  indicatorScroll: ol,
  tab: rl,
  tabScroll: al,
  tabSm: sl,
  tabMd: il
};
function Al({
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
  const f = ne(), h = i ?? f, m = $(null), _ = $(null), u = $(null), p = $([]), [y, v] = L({ left: 0, width: 0 }), [w, x] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((N) => N.id === t)
  ), C = Math.max(e.length, 1), D = s === "scroll";
  he(() => {
    if (!D) return;
    function N() {
      const I = p.current[g];
      I && v({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function R() {
      const I = _.current;
      if (!I) return;
      const ve = I.scrollWidth - I.clientWidth;
      x({
        start: I.scrollLeft > 1,
        end: ve - I.scrollLeft > 1
      });
    }
    N(), R();
    const A = u.current, E = _.current;
    if (!A || !E || typeof ResizeObserver > "u") return;
    const B = new ResizeObserver(() => {
      N(), R();
    });
    return B.observe(A), B.observe(E), E.addEventListener("scroll", R, { passive: !0 }), () => {
      B.disconnect(), E.removeEventListener("scroll", R);
    };
  }, [D, e, g, o]), j(() => {
    const N = m.current, R = p.current[g];
    !N || !R || N.contains(document.activeElement) && (R.focus(), D && R.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [D, g]);
  function F(N) {
    const R = e[N];
    R && n(R.id);
  }
  function Y(N) {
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
  const z = [
    M.track,
    h === "panel" ? M.trackPanel : M.trackWash,
    D ? M.trackScroll : r === "fill" ? M.trackFill : M.trackFit,
    d
  ].filter(Boolean).join(" "), W = l != null && l !== "", Z = e.map((N, R) => {
    const A = N.id === t, E = W ? `${l}-${N.id}` : void 0;
    return /* @__PURE__ */ a(
      "button",
      {
        ref: (B) => {
          p.current[R] = B;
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
  return /* @__PURE__ */ a(
    "div",
    {
      ref: m,
      className: z,
      role: W ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: Y,
      style: { "--segment-count": C },
      children: D ? /* @__PURE__ */ a(
        "div",
        {
          ref: _,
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
                  transform: `translateX(${y.left}px)`,
                  width: y.width
                },
                "aria-hidden": !0
              }
            ),
            Z
          ] })
        }
      ) : /* @__PURE__ */ k(me, { children: [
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
const Hl = _t.shake;
export {
  jl as Address,
  Rl as AddressGroups,
  vl as AmountInput,
  Zn as ArmadaLogo,
  ot as BOTTOM_SHEET_EXIT_MS,
  Sl as BottomSheet,
  yn as Button,
  Oo as ClearButton,
  Bl as CopyButton,
  Cl as Dialog,
  xl as FlowFooter,
  Ka as FlowModalOverlay,
  Nl as FlowShell,
  ge as IconButton,
  $l as ListRow,
  Er as MOBILE_LAYOUT_MAX_WIDTH_PX,
  gt as MOBILE_LAYOUT_QUERY,
  Ma as ModalShell,
  Fa as ModalStepSwitch,
  ti as Notice,
  Ll as NoticeStack,
  hl as NumericKeypad,
  Ml as RollingBalanceValue,
  nt as SIDE_PANEL_EXIT_MS,
  Al as SegmentedControl,
  El as SidePanel,
  ft as Spinner,
  oa as Steps,
  xt as Surface,
  mt as SurfaceContext,
  He as SurfaceProvider,
  Tl as Tag,
  te as Text,
  ml as TextArea,
  fl as TextField,
  Dl as ThemeToggle,
  Fl as TokenBadge,
  _l as Tooltip,
  br as applyKeypadBackspace,
  vr as applyKeypadDecimal,
  yr as applyKeypadDigit,
  pl as applyKeypadKey,
  bs as bottomSheetExitMs,
  gr as formatAmountInputDisplay,
  gl as formatHash,
  Nr as groupAddress,
  wr as hasActiveAmount,
  Hl as incompleteCtaShakeClass,
  bl as modalActionRowEnter,
  wl as modalStepBodyEnter,
  kl as registerNestedDialog,
  Il as rollSettleMs,
  pr as sanitizeAmountEdit,
  se as sanitizeAmountInput,
  xr as shortAddress,
  ds as sidePanelExitMs,
  kr as splitAddressForDisplay,
  jr as useAmountEntryMode,
  Re as useBodyScrollLock,
  Be as useEscapeKey,
  Ie as useFocusTrap,
  Lr as useMobileLayout,
  We as useNestedDialogCount,
  yl as useNudgeShake,
  qa as useRegisterNestedDialog,
  Me as useRestoreFocus,
  ne as useSurfaceContext
};
