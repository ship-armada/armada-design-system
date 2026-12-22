import { jsx as a, jsxs as x, Fragment as he } from "react/jsx-runtime";
import * as w from "react";
import { useState as L, useRef as $, useEffect as I, useMemo as ft, createContext as Ft, useContext as At, forwardRef as ge, useId as U, useSyncExternalStore as Le, isValidElement as _t, cloneElement as Ht, useCallback as $e, useLayoutEffect as pe, Children as Ot, createElement as _e, Fragment as Wt } from "react";
import { useFloating as qt, autoUpdate as Pt, offset as zt, flip as Vt, shift as Zt } from "@floating-ui/react";
import { createPortal as Ie } from "react-dom";
const Ut = "_shake_1v9hx_2", mt = {
  shake: Ut
}, J = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80,
  "panel-out": 240,
  "dialog-out": 150
}, ht = {
  delay: 300,
  min: 500
}, Gt = ht.delay, Xt = ht.min;
function pt(e) {
  const [t, n] = L(!1), o = $(!1), r = $(null), s = $(null), i = $(null);
  return o.current = t, I(() => {
    const l = () => {
      s.current != null && (clearTimeout(s.current), s.current = null), i.current != null && (clearTimeout(i.current), i.current = null);
    };
    if (l(), e)
      return o.current ? void 0 : (s.current = setTimeout(() => {
        s.current = null, r.current = Date.now(), n(!0);
      }, Gt), l);
    if (!o.current) {
      r.current = null;
      return;
    }
    const c = r.current ?? Date.now(), d = Math.max(0, Xt - (Date.now() - c));
    if (d === 0) {
      r.current = null, n(!1);
      return;
    }
    return i.current = setTimeout(() => {
      i.current = null, r.current = null, n(!1);
    }, d), l;
  }, [e]), I(() => () => {
    s.current != null && clearTimeout(s.current), i.current != null && clearTimeout(i.current);
  }, []), t;
}
const Kt = "_spinner_1yjf6_3", Yt = "_ring_1yjf6_10", Qt = "_md_1yjf6_14", Jt = "_sm_1yjf6_24", en = "_lavender_1yjf6_34", tn = "_current_1yjf6_38", nn = "_tick_1yjf6_42", on = "_tickSweep_1yjf6_1", ae = {
  spinner: Kt,
  ring: Yt,
  md: Qt,
  sm: Jt,
  lavender: en,
  current: tn,
  tick: nn,
  tickSweep: on,
  static: "_static_1yjf6_92"
}, rn = { sm: 12, md: 24 };
function Ae({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = rn[e], r = ft(() => Array.from({ length: o }, (i, l) => l), [o]), s = [ae.spinner, ae[e], ae[t], n === "static" ? ae.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ a("span", { className: ae.ring, children: r.map((i) => /* @__PURE__ */ a("span", { className: ae.tick, style: { "--i": i } }, i)) })
    }
  );
}
const gt = Ft("wash");
function re() {
  return At(gt);
}
function Oe({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ a(gt.Provider, { value: e, children: t });
}
const an = "_btn_11tmy_4", sn = "_sm_11tmy_28", ln = "_md_11tmy_35", cn = "_lg_11tmy_42", dn = "_leading_11tmy_49", un = "_trailing_11tmy_52", fn = "_icon_11tmy_56", _n = "_labelSlot_11tmy_80", mn = "_labelHidden_11tmy_87", hn = "_spinnerOverlay_11tmy_91", pn = "_primary_11tmy_98", gn = "_hero_11tmy_103", yn = "_secondary_11tmy_113", vn = "_panel_11tmy_118", bn = "_ghost_11tmy_123", wn = "_link_11tmy_128", kn = "_danger_11tmy_159", xn = "_loading_11tmy_164", En = "_notReady_11tmy_169", Nn = "_disabled_11tmy_174", O = {
  btn: an,
  sm: sn,
  md: ln,
  lg: cn,
  leading: dn,
  trailing: un,
  icon: fn,
  labelSlot: _n,
  labelHidden: mn,
  spinnerOverlay: hn,
  primary: pn,
  hero: gn,
  secondary: yn,
  panel: vn,
  ghost: bn,
  link: wn,
  danger: kn,
  loading: xn,
  notReady: En,
  disabled: Nn
};
function Sn({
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
  href: h,
  target: p,
  rel: _,
  onClick: f,
  type: u = "button",
  className: m
}) {
  const y = re(), v = n ?? y, b = e === "link", k = pt(i) && !b, g = i || k, E = !b && s != null, j = k && !E, T = c && !l, Q = [
    O.btn,
    O[e],
    O[t],
    v === "panel" && O.panel,
    !b && r != null && O.leading,
    E && O.trailing,
    g && O.loading,
    l && O.disabled,
    T && !g && O.notReady,
    m ?? ""
  ].filter(Boolean).join(" "), q = (P) => {
    if (g || l) {
      P.preventDefault();
      return;
    }
    if (c) {
      P.preventDefault(), d?.();
      return;
    }
    f?.();
  }, A = /* @__PURE__ */ x(he, { children: [
    !b && r != null ? /* @__PURE__ */ a("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ x("span", { className: O.labelSlot, children: [
      /* @__PURE__ */ a("span", { className: j ? O.labelHidden : void 0, children: o }),
      j ? /* @__PURE__ */ a("span", { className: `${O.icon} ${O.spinnerOverlay}`, "aria-hidden": "true", children: /* @__PURE__ */ a(Ae, { size: "sm", tone: "current" }) }) : null
    ] }),
    E ? /* @__PURE__ */ a("span", { className: O.icon, "aria-hidden": "true", children: k ? /* @__PURE__ */ a(Ae, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return h !== void 0 ? /* @__PURE__ */ a(
    "a",
    {
      className: Q,
      href: l ? void 0 : h,
      target: p,
      rel: _,
      "aria-label": k ? o : void 0,
      "aria-disabled": l || T ? !0 : void 0,
      "aria-busy": g ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: q,
      children: A
    }
  ) : /* @__PURE__ */ a(
    "button",
    {
      type: u,
      className: Q,
      disabled: l,
      "aria-label": k ? o : void 0,
      "aria-disabled": T && !g ? !0 : void 0,
      "aria-busy": g ? !0 : void 0,
      onClick: q,
      children: A
    }
  );
}
const $n = "_button_2bqdl_4", Cn = "_circle_2bqdl_22", Ln = "_sm_2bqdl_36", In = "_md_2bqdl_52", jn = "_lg_2bqdl_57", Rn = "_icon_2bqdl_62", Bn = "_label_2bqdl_87", Mn = "_primary_2bqdl_91", Dn = "_hero_2bqdl_96", Tn = "_secondary_2bqdl_106", Fn = "_panel_2bqdl_111", An = "_ghost_2bqdl_116", Hn = "_loading_2bqdl_121", On = "_notReady_2bqdl_126", Wn = "_disabled_2bqdl_131", G = {
  button: $n,
  circle: Cn,
  sm: Ln,
  md: In,
  lg: jn,
  icon: Rn,
  label: Bn,
  primary: Mn,
  hero: Dn,
  secondary: Tn,
  panel: Fn,
  ghost: An,
  loading: Hn,
  notReady: On,
  disabled: Wn
}, ye = ge(function({
  variant: t = "primary",
  size: n = "md",
  surface: o,
  icon: r,
  label: s,
  "aria-label": i,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: h,
  onClick: p,
  type: _ = "button",
  className: f
}, u) {
  const m = re(), y = o ?? m, v = pt(l), b = l || v, k = d && !c, g = [
    G.button,
    G[t],
    G[n],
    y === "panel" && G.panel,
    b && G.loading,
    c && G.disabled,
    k && !b && G.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    "button",
    {
      ref: u,
      type: _,
      className: g,
      onClick: (j) => {
        if (b || c) {
          j.preventDefault();
          return;
        }
        if (d) {
          j.preventDefault(), h?.();
          return;
        }
        p?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": k && !b ? !0 : void 0,
      "aria-busy": b ? !0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: G.circle, children: /* @__PURE__ */ a("span", { className: G.icon, "aria-hidden": "true", children: v ? /* @__PURE__ */ a(Ae, { size: "sm", tone: "current" }) : r }) }),
        s !== void 0 ? /* @__PURE__ */ a("span", { className: `${G.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function qn(e) {
  return `armada-text-${e}`;
}
const Pn = "_root_14vmn_3", zn = "_primary_14vmn_7", Vn = "_secondary_14vmn_11", Zn = "_muted_14vmn_15", Ve = {
  root: Pn,
  primary: zn,
  secondary: Vn,
  muted: Zn
};
function oe({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const s = [qn(e), Ve.root, Ve[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(t, { className: s, ...r });
}
const Un = "_gem_11k5t_3", Gn = "_deep_11k5t_10", Xn = "_current_11k5t_17", Kn = "_auto_11k5t_24", Yn = "_wordmark_11k5t_31", Ze = {
  gem: Un,
  deep: Gn,
  current: Xn,
  auto: Kn,
  wordmark: Yn
}, Qn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Jn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function eo({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const s = `${U().replace(/:/g, "")}-sunrise`, i = `url(#${s})`, l = [Ze[t], o].filter(Boolean).join(" ");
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
        Qn.map((d) => /* @__PURE__ */ a("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ a("path", { d: Jn, className: Ze.wordmark }) : null,
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ x("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ a("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ a("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ a("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const yt = "(hover: hover) and (pointer: fine)";
function to(e) {
  const t = window.matchMedia(yt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function no() {
  return window.matchMedia(yt).matches;
}
function oo() {
  return !0;
}
function ro() {
  return Le(to, no, oo);
}
const ao = "_wrapper_1lm6c_4", so = "_tooltip_1lm6c_10", io = "_enter_1lm6c_30", lo = "_centered_1lm6c_47", co = "_centeredText_1lm6c_58", uo = "_rich_1lm6c_69", fo = "_title_1lm6c_77", _o = "_description_1lm6c_85", mo = "_bulletList_1lm6c_95", ho = "_bulletItem_1lm6c_104", po = "_bulletDot_1lm6c_110", go = "_bulletText_1lm6c_119", yo = "_action_1lm6c_128", vo = "_actionText_1lm6c_144", bo = "_tail_1lm6c_156", W = {
  wrapper: ao,
  tooltip: so,
  enter: io,
  centered: lo,
  centeredText: co,
  rich: uo,
  title: fo,
  description: _o,
  bulletList: mo,
  bulletItem: ho,
  bulletDot: po,
  bulletText: go,
  action: yo,
  actionText: vo,
  tail: bo
}, De = 8;
function Cl(e) {
  const t = U(), n = $(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, s = e.open !== void 0, i = ro(), [l, c] = L(!1), d = s ? !!e.open : l, h = () => c(!0), p = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: m } = qt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [zt(De), Vt({ padding: De }), Zt({ padding: De })],
    whileElementsMounted: Pt
  });
  I(() => {
    if (s || i || !d) return;
    function k(g) {
      const E = n.current;
      E && (g.target instanceof Node && E.contains(g.target) || c(!1));
    }
    return document.addEventListener("pointerdown", k), () => document.removeEventListener("pointerdown", k);
  }, [s, i, d]);
  const [y, v = "center"] = m.split("-"), b = (k) => {
    k.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ x(
    "div",
    {
      className: [W.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !s && i ? h : void 0,
      onMouseLeave: !s && i ? p : void 0,
      onClick: !s && !i ? () => c((k) => !k) : void 0,
      onFocus: !s && i && !o ? h : void 0,
      onBlur: !s && i && !o ? p : void 0,
      onFocusCapture: !s && i && o ? h : void 0,
      onBlurCapture: !s && i && o ? p : void 0,
      onKeyDown: o ? void 0 : b,
      ref: (k) => {
        n.current = k;
        const g = k?.querySelector("[data-tooltip-anchor]");
        _.setReference(g ?? k);
      },
      children: [
        wo(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ x(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
            className: [
              W.tooltip,
              W.tail,
              u && W.enter,
              e.variant === "centered" && W.centered,
              e.variant === "rich" && W.rich,
              e.variant === "action" && W.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": y,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ a("p", { className: W.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ a("p", { className: W.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ x(he, { children: [
                /* @__PURE__ */ a("p", { className: W.title, children: e.title }),
                e.description && /* @__PURE__ */ a("p", { className: W.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ a("ul", { className: W.bulletList, children: e.bullets.map((k, g) => /* @__PURE__ */ x("li", { className: W.bulletItem, children: [
                  /* @__PURE__ */ a("span", { className: W.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ a("span", { className: W.bulletText, children: k })
                ] }, g)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function wo(e, t) {
  if (!_t(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ht(n, { "aria-describedby": o || void 0 });
}
function ko({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const xo = /* @__PURE__ */ w.forwardRef(ko);
function Eo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const No = /* @__PURE__ */ w.forwardRef(Eo);
function So({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m4.5 12.75 6 6 9-13.5"
  }));
}
const $o = /* @__PURE__ */ w.forwardRef(So);
function Co({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m8.25 4.5 7.5 7.5-7.5 7.5"
  }));
}
const Lo = /* @__PURE__ */ w.forwardRef(Co);
function Io({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
  }));
}
const jo = /* @__PURE__ */ w.forwardRef(Io);
function Ro({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const Bo = /* @__PURE__ */ w.forwardRef(Ro);
function Mo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const Do = /* @__PURE__ */ w.forwardRef(Mo);
function To({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const Fo = /* @__PURE__ */ w.forwardRef(To);
function Ao({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const Ho = /* @__PURE__ */ w.forwardRef(Ao);
function Oo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const Wo = /* @__PURE__ */ w.forwardRef(Oo);
function qo({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ w.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ w.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ w.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ve = /* @__PURE__ */ w.forwardRef(qo), Po = "_clear_1qww1_3", zo = "_hidden_1qww1_22", Vo = "_wash_1qww1_28", Zo = "_panel_1qww1_33", Uo = "_icon_1qww1_48", le = {
  clear: Po,
  hidden: zo,
  wash: Vo,
  panel: Zo,
  icon: Uo
};
function Go({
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
        le.clear,
        e === "panel" ? le.panel : le.wash,
        n ? le.hidden : "",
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
      children: /* @__PURE__ */ a(ve, { className: le.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Xo = "_root_xeewa_4", Ko = "_field_xeewa_12", Yo = "_input_xeewa_37", Qo = "_slot_xeewa_44", Jo = "_label_xeewa_45", er = "_labelled_xeewa_51", tr = "_sizeMd_xeewa_55", nr = "_sizeLg_xeewa_60", or = "_insetEnd_xeewa_67", rr = "_surfaceWash_xeewa_79", ar = "_surfacePanel_xeewa_83", sr = "_inputUi_xeewa_124", ir = "_inputMono_xeewa_131", lr = "_control_xeewa_171", cr = "_floating_xeewa_192", F = {
  root: Xo,
  field: Ko,
  input: Yo,
  slot: Qo,
  label: Jo,
  labelled: er,
  sizeMd: tr,
  sizeLg: nr,
  insetEnd: or,
  surfaceWash: rr,
  surfacePanel: ar,
  inputUi: sr,
  inputMono: ir,
  control: lr,
  floating: cr
}, dr = {
  wash: F.surfaceWash,
  panel: F.surfacePanel
}, Ll = ge(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: s,
  clearable: i = !1,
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
  "aria-label": b,
  "aria-describedby": k,
  ...g
}, E) {
  const j = re(), T = n ?? j, Q = U(), q = U(), A = p ?? (m ? Q : void 0), P = [k, d != null && d !== "" ? q : void 0].filter(Boolean).join(" ") || void 0, N = String(f ?? "").length > 0, [R, H] = L(
    () => String(u ?? "").length > 0
  ), S = f !== void 0 ? N : R, B = /* @__PURE__ */ a(
    "input",
    {
      ...g,
      ref: E,
      id: A,
      type: _,
      value: f,
      defaultValue: u,
      disabled: v,
      "aria-label": m ? void 0 : b,
      "aria-describedby": P,
      onInput: (M) => {
        f === void 0 && H(M.currentTarget.value.length > 0), y?.(M);
      },
      className: [F.input, o === "mono" ? F.inputMono : F.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ x("span", { className: [F.root, h].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ x(
      "span",
      {
        className: [
          F.field,
          t === "lg" ? F.sizeLg : F.sizeMd,
          dr[T],
          m ? F.labelled : "",
          m && S ? F.floating : "",
          i && !v || s ? F.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: r }) : null,
          m ? /* @__PURE__ */ x("span", { className: F.control, children: [
            B,
            /* @__PURE__ */ a("label", { className: F.label, htmlFor: A, children: m })
          ] }) : B,
          i && !v ? /* @__PURE__ */ a(Go, { surface: T, label: l, hidden: !N, onClear: c }) : null,
          s ? /* @__PURE__ */ a("span", { className: F.slot, "aria-hidden": !0, children: s }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ a(oe, { id: q, as: "p", variant: "role-supporting", tone: "secondary", children: d }) : null
  ] });
}), ur = "_root_k3c5z_3", fr = "_input_k3c5z_10", _r = "_surfaceWash_k3c5z_27", mr = "_surfacePanel_k3c5z_31", hr = "_count_k3c5z_71", ce = {
  root: ur,
  input: fr,
  surfaceWash: _r,
  surfacePanel: mr,
  count: hr
};
function Il({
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
  const d = re(), h = e ?? d, p = U(), _ = r ?? p, f = U(), u = U(), m = String(i ?? "").length, y = t && s != null, v = n != null && n !== "", b = [l, v ? u : void 0, y ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ x("div", { className: [ce.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a(
      "textarea",
      {
        ...c,
        id: _,
        value: i,
        maxLength: s,
        "aria-describedby": b,
        className: [ce.input, h === "panel" ? ce.surfacePanel : ce.surfaceWash].join(" ")
      }
    ),
    v ? /* @__PURE__ */ a(oe, { id: u, as: "p", variant: "role-supporting", tone: "secondary", children: n }) : null,
    y ? /* @__PURE__ */ x("p", { id: f, className: ce.count, children: [
      m,
      "/",
      s
    ] }) : null
  ] });
}
const pr = "_root_1g6y0_3", gr = "_rootFullWidth_1g6y0_13", yr = "_key_1g6y0_17", vr = "_keyBackspace_1g6y0_54", br = "_backspaceIcon_1g6y0_58", de = {
  root: pr,
  rootFullWidth: gr,
  key: yr,
  keyBackspace: vr,
  backspaceIcon: br
}, wr = [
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
function jl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [de.root, n && de.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, role: "group", "aria-label": "Amount keypad", children: wr.map((r) => {
    const s = r === "backspace";
    return /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: [de.key, s && de.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": s ? "Delete" : r === "." ? "Decimal point" : r,
        children: s ? /* @__PURE__ */ a(No, { className: de.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function ie(e) {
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
function kr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function xr(e, t) {
  const n = kr(e, t);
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
function Er(e, t) {
  return ie(xr(e, t));
}
function Nr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Sr(e, t) {
  return /^\d$/.test(t) ? ie(`${e}${t}`) : ie(e);
}
function $r(e) {
  return e ? e.includes(".") ? ie(e) : ie(`${e}.`) : "0.";
}
function Cr(e) {
  return e ? ie(e.slice(0, -1)) : "";
}
function Rl(e, t) {
  return t === "backspace" ? Cr(e) : t === "." ? $r(e) : Sr(e, t);
}
function Lr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const vt = "…", Ue = 8, Ge = 4, Xe = 4, Ke = 4, Ye = 6, Qe = 6;
function Ir(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ue + Ge + 3 ? null : { prefix: "", head: t.slice(0, Ue), tail: t.slice(-Ge) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Xe + Ke ? null : { prefix: "0x", head: n.slice(0, Xe), tail: n.slice(-Ke) };
  }
  return null;
}
function jr(e) {
  const t = Ir(e);
  return t ? `${t.prefix}${t.head}${vt}${t.tail}` : e;
}
function Rr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function Bl(e) {
  const t = e.trim();
  return t.length <= Ye + Qe + 3 ? t : `${t.slice(0, Ye)}${vt}${t.slice(-Qe)}`;
}
const Br = 479, bt = `(max-width: ${Br}px)`;
function Mr(e) {
  const t = window.matchMedia(bt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Dr() {
  return window.matchMedia(bt).matches;
}
function Tr() {
  return !1;
}
function Fr() {
  return Le(Mr, Dr, Tr);
}
function Ar(e = typeof window > "u" ? "" : window.location.search) {
  const t = Fr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Hr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ml() {
  const [e, t] = L(!1), n = $e(() => {
    Hr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = $e((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Or = "_root_n3nbl_3", Wr = "_keypad_n3nbl_10", qr = "_field_n3nbl_16", Pr = "_measure_n3nbl_31", zr = "_display_n3nbl_44", Vr = "_input_n3nbl_45", Zr = "_fieldHasValue_n3nbl_71", Ur = "_displayActive_n3nbl_75", Gr = "_displayError_n3nbl_80", Xr = "_inputInert_n3nbl_101", Kr = "_caret_n3nbl_105", Yr = "_caretError_n3nbl_124", Qr = "_describedBy_n3nbl_145", z = {
  root: Or,
  keypad: Wr,
  field: qr,
  measure: Pr,
  display: zr,
  input: Vr,
  fieldHasValue: Zr,
  displayActive: Ur,
  displayError: Gr,
  inputInert: Xr,
  caret: Kr,
  caretError: Yr,
  describedBy: Qr
};
function Jr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Je = 2, ea = 2;
function ta(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), s = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -s;
  if (!n) {
    const p = e.value.slice(t) || "0", _ = l.measureText(p);
    return c - _.actualBoundingBoxLeft - Je - ea;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Je;
}
function et(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Dl = ge(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: s = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: h
}, p) {
  const _ = Ar(), u = (s === "auto" ? _ : s) === "keypad", m = U(), y = $(null), v = $(null), b = $(null), [k, g] = L(!1), [E, j] = L(0), [T, Q] = L(null), q = Nr(t), A = Lr(t), P = !!r, N = $e(
    (S) => {
      y.current = S, et(p, S), et(l, S);
    },
    [p, l]
  ), R = $(!1);
  I(() => {
    if (R.current) return;
    if (!i || u) {
      R.current = !0;
      return;
    }
    const S = window.setTimeout(() => {
      R.current = !0;
      const B = y.current;
      B?.focus({ preventScroll: !0 }), B && document.activeElement === B && g(!0);
    }, 0);
    return () => window.clearTimeout(S);
  }, [i, u]);
  const H = $e(() => {
    const S = y.current;
    if (!S) return;
    const B = ta(S);
    j((M) => Math.abs(M - B) < 0.5 ? M : B);
  }, []);
  return I(() => {
    if (!k) return;
    const S = () => {
      document.activeElement === y.current && H();
    };
    return document.addEventListener("selectionchange", S), () => document.removeEventListener("selectionchange", S);
  }, [k, H]), pe(() => {
    k && H();
  }, [k, q, T, H]), pe(() => {
    const S = v.current, B = b.current;
    if (!S || !B) return;
    const M = () => {
      const we = getComputedStyle(S), Mt = (parseFloat(we.paddingLeft) || 0) + (parseFloat(we.paddingRight) || 0), Dt = S.clientWidth - Mt, Tt = Number(we.getPropertyValue("--semantic-component-amount-font-size")) || Number(we.getPropertyValue("--primitives-fontSize-4xl")), Pe = Jr(B.scrollWidth, Dt, Tt);
      Q((ze) => ze === Pe ? ze : Pe);
    };
    M();
    const be = new ResizeObserver(M);
    return be.observe(S), () => be.disconnect();
  }, [q]), /* @__PURE__ */ x(
    "div",
    {
      ref: v,
      className: [z.root, u ? z.keypad : "", c ? mt.shake : "", h].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ x(
          "span",
          {
            className: [z.field, A ? z.fieldHasValue : ""].filter(Boolean).join(" "),
            style: T === null ? void 0 : { "--amount-font-size": String(T) },
            children: [
              /* @__PURE__ */ a("span", { ref: b, className: z.measure, "aria-hidden": !0, children: q || "0" }),
              /* @__PURE__ */ a(
                "span",
                {
                  className: [z.display, A ? z.displayActive : "", P ? z.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: A ? q : "0"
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
                  className: [z.input, u ? z.inputInert : ""].filter(Boolean).join(" "),
                  value: q,
                  onChange: (S) => n(Er(S.target.value, q)),
                  "aria-label": o,
                  "aria-invalid": P || void 0,
                  "aria-describedby": P ? m : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    g(!0), H();
                  },
                  onBlur: () => g(!1)
                }
              ),
              k && !u ? /* @__PURE__ */ a(
                "span",
                {
                  className: [z.caret, P ? z.caretError : ""].filter(Boolean).join(" "),
                  style: { left: E },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        P ? /* @__PURE__ */ a("span", { id: m, className: z.describedBy, children: r }) : null
      ]
    }
  );
}), na = "_container_1w8ub_3", oa = "_headerRow_1w8ub_10", ra = "_stepName_1w8ub_16", aa = "_stepCount_1w8ub_25", sa = "_progressBar_1w8ub_34", ia = "_segment_1w8ub_40", la = "_active_1w8ub_47", ca = "_error_1w8ub_51", da = "_confirmed_1w8ub_55", X = {
  container: na,
  headerRow: oa,
  stepName: ra,
  stepCount: aa,
  progressBar: sa,
  segment: ia,
  active: la,
  error: ca,
  confirmed: da
};
function ua({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const s = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ x("div", { className: X.container, children: [
    /* @__PURE__ */ x("div", { className: X.headerRow, children: [
      /* @__PURE__ */ a("span", { className: X.stepName, children: s }),
      r ? null : /* @__PURE__ */ a("span", { className: X.stepCount, children: i })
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
const fa = "_srOnly_1kuax_3", _a = {
  srOnly: fa
}, ma = 220, ha = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, pa = "_shell_1ga69_3", ga = "_shellSimple_1ga69_18", ya = "_shellImmersive_1ga69_27", va = "_headerImmersive_1ga69_32", ba = "_headerSideSlot_1ga69_40", wa = "_back_1ga69_41", ka = "_headerCenter_1ga69_42", xa = "_close_1ga69_46", Ea = "_contentImmersive_1ga69_52", Na = "_contentExit_1ga69_58", Sa = "_stepBodyEnter_1ga69_65", $a = "_actionRowEnter_1ga69_66", Ca = "_headerExit_1ga69_72", La = "_header_1ga69_32", Ia = "_headerSimple_1ga69_114", ja = "_headerTitle_1ga69_136", Ra = "_backIcon_1ga69_179", Ba = "_headerNoSteps_1ga69_225", Ma = "_logoSlot_1ga69_229", Da = "_logo_1ga69_229", Ta = "_stepsWrap_1ga69_240", Fa = "_content_1ga69_52", Aa = "_contentSimple_1ga69_256", Ha = "_stepShell_1ga69_275", Oa = "_stepShellFollowup_1ga69_283", Wa = "_stepShellExit_1ga69_287", C = {
  shell: pa,
  shellSimple: ga,
  shellImmersive: ya,
  headerImmersive: va,
  headerSideSlot: ba,
  back: wa,
  headerCenter: ka,
  close: xa,
  contentImmersive: Ea,
  contentExit: Na,
  stepBodyEnter: Sa,
  actionRowEnter: $a,
  headerExit: Ca,
  header: La,
  headerSimple: Ia,
  headerTitle: ja,
  backIcon: Ra,
  headerNoSteps: Ba,
  logoSlot: Ma,
  logo: Da,
  stepsWrap: Ta,
  content: Fa,
  contentSimple: Aa,
  stepShell: Ha,
  stepShellFollowup: Oa,
  stepShellExit: Wa
}, Tl = C.actionRowEnter, Fl = C.stepBodyEnter;
function qa({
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
  exiting: h = !1,
  onClose: p,
  closeButtonRef: _,
  children: f
}) {
  const u = $(null), m = _ ?? u, y = i === "simple", v = l === "immersive", b = [
    C.header,
    (s || y) && C.headerNoSteps,
    y && C.headerSimple,
    v && C.headerImmersive,
    h && C.headerExit
  ].filter(Boolean).join(" "), k = [
    C.shell,
    y && C.shellSimple,
    v && C.shellImmersive
  ].filter(Boolean).join(" "), g = [
    C.content,
    y && C.contentSimple,
    v && C.contentImmersive,
    h && C.contentExit
  ].filter(Boolean).join(" "), E = /* @__PURE__ */ a(
    ye,
    {
      ref: m,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? C.close : void 0,
      icon: /* @__PURE__ */ a(ve, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: p
    }
  );
  return /* @__PURE__ */ x("div", { className: k, style: h ? ha : void 0, children: [
    /* @__PURE__ */ a("header", { className: b, children: y ? /* @__PURE__ */ x(he, { children: [
      d ? /* @__PURE__ */ a("button", { type: "button", className: C.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ a(xo, { className: C.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ a("span", { className: C.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ a("div", { className: C.headerCenter, children: c }) : /* @__PURE__ */ a("h1", { className: v ? _a.srOnly : `${C.headerTitle} armada-text-role-title`, children: o }),
      E
    ] }) : /* @__PURE__ */ x(he, { children: [
      /* @__PURE__ */ a("div", { className: C.logoSlot, children: /* @__PURE__ */ a(eo, { variant: "mark", tone: "auto", className: C.logo }) }),
      s ? null : /* @__PURE__ */ a("div", { className: C.stepsWrap, children: /* @__PURE__ */ a(
        ua,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      E
    ] }) }),
    /* @__PURE__ */ a("div", { className: g, children: f })
  ] });
}
function Pa() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function za({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = $(t);
  o.current = t;
  const r = $(e), s = $(e), i = $("idle"), l = $(null), [c, d] = L(e), [h, p] = L(t), [_, f] = L("idle"), [u, m] = L(!1);
  function y(b) {
    r.current = b, s.current = b, i.current = "idle", d(b), p(o.current), f("idle");
  }
  pe(() => {
    if (n || Pa()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && m(!0), y(e);
      return;
    }
    e !== r.current && (s.current = e, i.current !== "exit" && (i.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, m(!0), y(s.current);
    }, ma)));
  }, [e, n]), pe(() => {
    _ === "idle" && e === c && p(t);
  }, [t, _, e, c]), I(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const v = [
    C.stepShell,
    _ === "exit" ? C.stepShellExit : "",
    u && _ !== "exit" ? C.stepShellFollowup : ""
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
let me = 0, Se = null;
function Va() {
  if (me += 1, me > 1) return;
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
function Za() {
  if (me = Math.max(0, me - 1), me > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function je(e) {
  I(() => {
    if (e)
      return Va(), Za;
  }, [e]);
}
const se = [];
let Ce = !1;
function wt(e) {
  if (e.key !== "Escape") return;
  const t = se[se.length - 1];
  t && (e.preventDefault(), t());
}
function Ua() {
  Ce || (Ce = !0, document.addEventListener("keydown", wt));
}
function Ga() {
  se.length === 0 && Ce && (document.removeEventListener("keydown", wt), Ce = !1);
}
function Re(e, t = !0) {
  const n = $(e);
  n.current = e, I(() => {
    if (!t) return;
    const o = () => n.current();
    return se.push(o), Ua(), () => {
      const r = se.indexOf(o);
      r >= 0 && se.splice(r, 1), Ga();
    };
  }, [t]);
}
const Xa = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Ka(e) {
  return Array.from(e.querySelectorAll(Xa)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Be(e, t = !0) {
  I(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const s = Ka(e.current);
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
const ne = [];
let Ya = 0, We = 0;
const He = /* @__PURE__ */ new Set();
function kt(e) {
  return He.add(e), () => He.delete(e);
}
function tt() {
  return We;
}
function xt() {
  He.forEach((e) => e());
}
function Et() {
  const e = ++Ya;
  return ne.push(e), We = ne.length, xt(), e;
}
function Nt(e) {
  const t = ne.indexOf(e);
  t >= 0 && ne.splice(t, 1), We = ne.length, xt();
}
function Qa() {
  return ne[ne.length - 1] ?? 0;
}
function Al() {
  const e = Et();
  return () => Nt(e);
}
function Ja(e) {
  const t = Le(kt, Qa, () => 0), [n, o] = L(0);
  return I(() => {
    if (!e) return;
    const r = Et();
    return o(r), () => {
      Nt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function qe() {
  return Le(kt, tt, tt);
}
function Me(e) {
  const t = $(null);
  I(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const es = "_overlay_16axk_3", ts = "_overlaySkipEnter_16axk_25", ns = "_overlayExiting_16axk_30", os = "_dialog_16axk_43", ke = {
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
  children: s
}) {
  const i = $(null), l = qe(), c = l === 0;
  je(!0), Me(!0), Re(n, !t), Be(i, c && !t), I(() => {
    if (t || !c) return;
    (o?.current ?? i.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ke.overlay,
    r && ke.overlaySkipEnter,
    t && ke.overlayExiting
  ].filter(Boolean).join(" ");
  return Ie(
    /* @__PURE__ */ a("div", { className: d, children: /* @__PURE__ */ a(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: ke.dialog,
        tabIndex: -1,
        children: s
      }
    ) }),
    document.body
  );
}
const as = "_root_r2z1w_4", ss = "_slot_r2z1w_11", is = "_rootStack_r2z1w_18", xe = {
  root: as,
  slot: ss,
  rootStack: is
};
function Ee({ action: e, fallback: t }) {
  return /* @__PURE__ */ a(
    Sn,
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
function ls(e) {
  return e.variant === "danger" ? (console.warn("FlowFooter: danger replaces the primary. It is not the secondary."), { ...e, variant: "secondary" }) : e.variant !== "ghost" ? e : (console.warn("FlowFooter: the secondary action cannot be ghost."), { ...e, variant: "secondary" });
}
function Hl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [xe.root, o === "stack" && xe.rootStack, n].filter(Boolean).join(" "), s = t ? ls(t) : void 0;
  return o === "stack" ? /* @__PURE__ */ x("footer", { className: r, children: [
    /* @__PURE__ */ a(Ee, { action: e, fallback: "primary" }),
    s ? /* @__PURE__ */ a(Ee, { action: s, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ x("footer", { className: r, children: [
    s ? /* @__PURE__ */ a("div", { className: xe.slot, children: /* @__PURE__ */ a(Ee, { action: s, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ a("div", { className: xe.slot, children: /* @__PURE__ */ a(Ee, { action: e, fallback: "primary" }) })
  ] });
}
const cs = "_stepColumn_mpztm_4", ds = "_stepColumnFill_mpztm_13", nt = {
  stepColumn: cs,
  stepColumnFill: ds
};
function Ol({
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
  headerCenter: h,
  onBack: p,
  fill: _ = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [nt.stepColumn, _ && nt.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(rs, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ a(
    qa,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: s,
      hideSteps: i,
      exiting: l,
      chrome: d,
      headerCenter: h,
      onBack: p,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ a(za, { stepKey: c, skipExit: l, children: /* @__PURE__ */ a("div", { className: u, children: f }) }) : /* @__PURE__ */ a("div", { className: u, children: f })
    }
  ) });
}
const us = "_scrim_m66dy_3", fs = "_scrimExit_m66dy_13", _s = "_panel_m66dy_17", ms = "_panelExit_m66dy_34", hs = "_header_m66dy_38", ps = "_title_m66dy_50", gs = "_body_m66dy_60", ee = {
  scrim: us,
  scrimExit: fs,
  panel: _s,
  panelExit: ms,
  header: hs,
  title: ps,
  body: gs
}, ot = J["panel-out"];
function ys() {
  return typeof window > "u" ? ot : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ot;
}
function Wl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: s,
  bodyClassName: i,
  children: l
}) {
  const c = U(), d = $(null), [h, p] = L(e), [_, f] = L(!1), u = qe(), m = u === 0;
  if (je(e || _), Me(h), Re(t, h && !_), Be(d, h && m), I(() => {
    if (e) {
      p(!0), f(!1);
      return;
    }
    if (!h) return;
    const v = ys();
    if (v === 0) {
      p(!1), f(!1);
      return;
    }
    f(!0);
    const b = window.setTimeout(() => {
      p(!1), f(!1);
    }, v);
    return () => window.clearTimeout(b);
  }, [e, h]), I(() => {
    !h || _ || !e || !m || d.current?.focus({ preventScroll: !0 });
  }, [h, _, e, m]), !h) return null;
  const y = [ee.panel, r, _ && ee.panelExit].filter(Boolean).join(" ");
  return Ie(
    /* @__PURE__ */ a(Oe, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [ee.scrim, _ && ee.scrimExit].filter(Boolean).join(" "),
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
            onClick: (v) => v.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ x("div", { className: [ee.header, s].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${ee.title} armada-text-role-title`, children: n }),
                /* @__PURE__ */ a(
                  ye,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ve, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ a("div", { className: [ee.body, i].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const vs = "_scrim_10vn1_3", bs = "_scrimExit_10vn1_17", ws = "_sheet_10vn1_21", ks = "_sheetExit_10vn1_42", xs = "_handleRow_10vn1_46", Es = "_handle_10vn1_46", Ns = "_header_10vn1_60", Ss = "_title_10vn1_70", $s = "_body_10vn1_80", K = {
  scrim: vs,
  scrimExit: bs,
  sheet: ws,
  sheetExit: ks,
  handleRow: xs,
  handle: Es,
  header: Ns,
  title: Ss,
  body: $s
}, rt = J["panel-out"];
function Cs() {
  return typeof window > "u" ? rt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : rt;
}
function ql({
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
  const h = U(), p = $(null), [_, f] = L(e), [u, m] = L(!1), y = $(n);
  y.current = n;
  const v = qe(), b = v === 0;
  if (je(e || u), Me(_), Re(t, _ && !u), Be(p, _ && b), I(() => {
    if (e) {
      f(!0), m(!1);
      return;
    }
    if (!_) return;
    const g = Cs();
    if (g === 0) {
      f(!1), m(!1), y.current?.();
      return;
    }
    m(!0);
    const E = window.setTimeout(() => {
      f(!1), m(!1), y.current?.();
    }, g);
    return () => window.clearTimeout(E);
  }, [e, _]), I(() => {
    !_ || u || !e || !b || p.current?.focus({ preventScroll: !0 });
  }, [_, u, e, b]), !_) return null;
  const k = [K.sheet, i, u && K.sheetExit].filter(Boolean).join(" ");
  return Ie(
    /* @__PURE__ */ a(Oe, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [K.scrim, u && K.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ x(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? h : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": v > 0 ? !0 : void 0,
            className: k,
            tabIndex: -1,
            ref: p,
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ a("div", { className: K.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ a("span", { className: K.handle }) }),
              o ? /* @__PURE__ */ x("div", { className: [K.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: h, className: `${K.title} armada-text-role-title`, children: o }),
                s ? /* @__PURE__ */ a(
                  ye,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ve, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Ls = "_surface_137qj_1", Is = "_pass_137qj_13", js = "_hero_137qj_20", Rs = "_featured_137qj_25", Bs = "_subtle_137qj_30", Ms = "_item_137qj_35", Ds = "_subtlePanel_137qj_40", Ts = "_itemPanel_137qj_44", ue = {
  surface: Ls,
  pass: Is,
  hero: js,
  featured: Rs,
  subtle: Bs,
  item: Ms,
  subtlePanel: Ds,
  itemPanel: Ts
};
function Fs(e) {
  const t = e.trim();
  return t.includes("(") || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(t) ? t : t.startsWith("--") ? `var(${t})` : t.startsWith("primitives-") || t.startsWith("semantic-") ? `var(--${t})` : `var(--primitives-${t})`;
}
function St({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  nestedPad: r,
  style: s,
  children: i,
  ...l
}) {
  const c = re(), h = (t ?? (e === "subtle" || e === "item" ? c : "wash")) === "panel", p = [
    ue.surface,
    ue[e],
    h && e === "subtle" && ue.subtlePanel,
    h && e === "item" && ue.itemPanel,
    o
  ].filter(Boolean).join(" "), _ = r ? { ...s, "--surface-nested-pad": Fs(r) } : s;
  return /* @__PURE__ */ a(n, { className: p, style: _, ...l, children: /* @__PURE__ */ a("span", { className: ue.pass, children: i }) });
}
const As = "_row_zde3h_4", Hs = "_interactive_zde3h_24", Os = "_copy_zde3h_28", Ws = "_title_zde3h_36", qs = "_subtitle_zde3h_37", Ps = "_trailing_zde3h_49", zs = "_end_zde3h_54", Vs = "_chevron_zde3h_61", Zs = "_wash_zde3h_69", Us = "_panel_zde3h_73", Y = {
  row: As,
  interactive: Hs,
  copy: Os,
  title: Ws,
  subtitle: qs,
  trailing: Ps,
  end: zs,
  chevron: Vs,
  wash: Zs,
  panel: Us
};
function Pl({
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
  style: h,
  "aria-label": p,
  className: _
}) {
  const f = re(), u = s ?? f, m = l != null || i != null, y = m && r, v = [Y.row, m && Y.interactive, Y[u], _].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    St,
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
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ x("span", { className: Y.copy, children: [
          /* @__PURE__ */ a("span", { className: `${Y.title} armada-text-role-row-title`, children: t }),
          n != null ? /* @__PURE__ */ a("span", { className: `${Y.subtitle} armada-text-role-meta`, children: n }) : null
        ] }),
        o != null || y ? /* @__PURE__ */ x("span", { className: Y.end, children: [
          o != null ? /* @__PURE__ */ a("span", { className: Y.trailing, children: o }) : null,
          y ? /* @__PURE__ */ a(Lo, { className: Y.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Gs = "_overlay_1qep9_4", Xs = "_overlayExit_1qep9_17", Ks = "_overlayStill_1qep9_21", Ys = "_dialog_1qep9_25", Qs = "_dialogExit_1qep9_39", Js = "_dialogStill_1qep9_43", ei = "_header_1qep9_47", ti = "_title_1qep9_56", ni = "_body_1qep9_63", oi = "_introGroup_1qep9_71", ri = "_footer_1qep9_77", Z = {
  overlay: Gs,
  overlayExit: Xs,
  overlayStill: Ks,
  dialog: Ys,
  dialogExit: Qs,
  dialogStill: Js,
  header: ei,
  title: ti,
  body: ni,
  introGroup: oi,
  footer: ri
}, at = J["dialog-out"];
function ai() {
  return typeof window > "u" ? at : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : at;
}
function zl({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  detail: r,
  dismissible: s = !0,
  children: i,
  footer: l
}) {
  const c = U(), d = $(null), [h, p] = L(e), [_, f] = L(!1), [u, m] = L(!1), y = Ja(e);
  je(e || _), Me(e), Re(s ? t : () => {
  }, e && y), Be(d, e && y), I(() => {
    if (e) {
      p(!0), f(!1), m(!1);
      return;
    }
    if (!h) return;
    const E = ai();
    if (E === 0) {
      p(!1), f(!1), m(!1);
      return;
    }
    f(!0);
    const j = window.setTimeout(() => {
      p(!1), f(!1), m(!1);
    }, E);
    return () => window.clearTimeout(j);
  }, [e, h]), I(() => {
    !e || !y || d.current?.focus({ preventScroll: !0 });
  }, [e, y]);
  const v = o != null && o !== "", b = r != null && r !== "";
  if (b && !v && console.warn("Dialog: detail explains the intro, so it needs an intro."), !h) return null;
  const k = u && !_, g = (E) => {
    E.target === E.currentTarget && (_ || m(!0));
  };
  return Ie(
    /* @__PURE__ */ a(Oe, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [
          Z.overlay,
          _ && Z.overlayExit,
          k && Z.overlayStill
        ].filter(Boolean).join(" "),
        role: "presentation",
        onClick: s ? t : void 0,
        children: /* @__PURE__ */ x(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": c,
            className: [Z.dialog, _ && Z.dialogExit, k && Z.dialogStill].filter(Boolean).join(" "),
            tabIndex: -1,
            ref: d,
            onClick: (E) => E.stopPropagation(),
            onAnimationEnd: g,
            children: [
              /* @__PURE__ */ x("div", { className: Z.header, children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${Z.title} armada-text-role-title`, children: n }),
                s ? /* @__PURE__ */ a(
                  ye,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ a(ve, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ x("div", { className: Z.body, children: [
                v ? /* @__PURE__ */ x("div", { className: Z.introGroup, children: [
                  /* @__PURE__ */ a(oe, { as: "p", variant: "role-body", children: o }),
                  b ? /* @__PURE__ */ a(oe, { as: "p", variant: "role-supporting", tone: "secondary", children: r }) : null
                ] }) : null,
                i
              ] }),
              l != null ? /* @__PURE__ */ a("div", { className: Z.footer, children: l }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const si = "_notice_x8lsl_1", ii = "_icon_x8lsl_13", li = "_info_x8lsl_25", ci = "_warning_x8lsl_29", di = "_error_x8lsl_33", ui = "_copy_x8lsl_37", fi = "_action_x8lsl_46", fe = {
  notice: si,
  icon: ii,
  info: li,
  warning: ci,
  error: di,
  copy: ui,
  action: fi
}, _i = {
  info: Fo,
  warning: Do,
  error: Bo
};
function mi({ tone: e, title: t, body: n, action: o, className: r }) {
  const s = _i[e], i = e === "error", l = [fe.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    St,
    {
      level: "featured",
      className: l,
      role: i ? "alert" : "status",
      ...i ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ a("span", { className: [fe.icon, fe[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ a(s, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ x("span", { className: fe.copy, children: [
          t ? /* @__PURE__ */ a(oe, { as: "span", variant: "role-title", children: t }) : null,
          /* @__PURE__ */ a(oe, { as: "span", variant: "role-supporting", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ a("span", { className: fe.action, children: o }) : null
      ]
    }
  );
}
const hi = "_stack_qd7rp_1", pi = {
  stack: hi
}, Te = { error: 0, warning: 1, info: 2 };
function Vl({ children: e, className: t }) {
  const n = Ot.toArray(e).sort((o, r) => st(o) - st(r));
  return /* @__PURE__ */ a("div", { className: [pi.stack, t].filter(Boolean).join(" "), children: n });
}
function st(e) {
  if (!_t(e) || e.type !== mi) return Te.info + 1;
  const t = e.props.tone;
  return t != null ? Te[t] : Te.info + 1;
}
function Zl({ address: e, className: t }) {
  const n = jr(e);
  return /* @__PURE__ */ a(oe, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const gi = "_root_10lop_1", yi = "_group_10lop_15", it = {
  root: gi,
  group: yi
};
function Ul({ value: e, className: t }) {
  const n = [it.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, children: Rr(e).map((o, r) => /* @__PURE__ */ a("span", { className: it.group, children: o }, r)) });
}
const vi = "_copy_1jqef_1", bi = "_slot_1jqef_25", wi = "_icon_1jqef_32", ki = "_copyIcon_1jqef_38", xi = "_checkIcon_1jqef_42", Ei = "_copied_1jqef_48", te = {
  copy: vi,
  slot: bi,
  icon: wi,
  copyIcon: ki,
  checkIcon: xi,
  copied: Ei
}, Ni = 2e3;
function Gl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, s] = L(!1), i = $(null);
  I(() => () => {
    i.current && clearTimeout(i.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    s(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => s(!1), Ni);
  }
  const c = [te.copy, r && te.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: /* @__PURE__ */ x("span", { className: te.slot, children: [
    /* @__PURE__ */ a(jo, { className: `${te.icon} ${te.copyIcon}`, strokeWidth: 1.75, "aria-hidden": !0 }),
    /* @__PURE__ */ a($o, { className: `${te.icon} ${te.checkIcon}`, strokeWidth: 1.75, "aria-hidden": !0 })
  ] }) });
}
const Si = J["balance-roll-start"], $i = J["balance-roll"], $t = J["balance-stagger"], lt = J["balance-fold"], Ci = J["balance-settle"];
function Li() {
  return Si;
}
function Ct() {
  return $i;
}
const Ii = "_root_b6o2y_3", ji = "_digitColumn_b6o2y_13", Ri = "_digitTrack_b6o2y_21", Bi = "_digitTrackRoll_b6o2y_28", Mi = "_digitHidden_b6o2y_37", Di = "_digitVisible_b6o2y_41", Ti = "_digitCell_b6o2y_46", Fi = "_separator_b6o2y_53", Ai = "_separatorVisible_b6o2y_61", Hi = "_paddingFold_b6o2y_70", Oi = "_collapsed_b6o2y_75", V = {
  root: Ii,
  digitColumn: ji,
  digitTrack: Ri,
  digitTrackRoll: Bi,
  digitHidden: Mi,
  digitVisible: Di,
  digitCell: Ti,
  separator: Fi,
  separatorVisible: Ai,
  paddingFold: Hi,
  collapsed: Oi
}, Lt = 1;
function ct(e) {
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
function dt(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((s) => Number(s)),
    fracDigits: r.split("").map((s) => Number(s))
  };
}
function ut(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function It(e, t, n) {
  if (t !== "fromValue" || !n)
    return ct(e).map((u, m, y) => {
      const v = y.slice(0, m).filter((b) => b.type === "digit").length;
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
  const o = dt(n), r = dt(e), s = Math.max(o.intDigits.length, r.intDigits.length, 1), i = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, m) => u < s ? u >= s - m.int : u - s < m.frac;
  for (; o.intDigits.length < s; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < s; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < i; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < i; ) r.fracDigits.push(0);
  const h = i > 0 ? `${ut(r.intDigits)}.${"0".repeat(i)}` : ut(r.intDigits), p = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return ct(h).map((u) => {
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
function Wi(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, s = t && !r, i = Math.max(0, n - lt + e.digitIndex * o);
  return {
    className: [V.paddingFold, !r && V.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${lt}ms`,
      transitionDelay: s ? `${i}ms` : void 0
    }
  };
}
function jt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Ci;
}
function Xl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = Ct(),
  digitStaggerMs: r = $t
} = {}) {
  const s = It(e, t, n).filter((i) => i.type === "digit");
  return jt(s.length, o, r);
}
function qi(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + Lt * 10 + n;
}
function Pi() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function zi({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: s,
  digitStaggerMs: i,
  fold: l
}) {
  const c = e, d = qi(e, t), h = o ? d : c, p = o && d !== c;
  return /* @__PURE__ */ a(
    "span",
    {
      className: [V.digitColumn, r ? V.digitVisible : V.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(
        "span",
        {
          className: p ? `${V.digitTrack} ${V.digitTrackRoll}` : V.digitTrack,
          style: {
            "--digit-offset": h,
            transitionDuration: p ? `${s}ms` : void 0,
            transitionDelay: p ? `${n * i}ms` : void 0
          },
          children: Array.from({ length: (Lt + 2) * 10 }, (_, f) => /* @__PURE__ */ a("span", { className: V.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function Kl({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: s = 0,
  rollStartMs: i = Li(),
  rollDurationMs: l = Ct(),
  digitStaggerMs: c = $t,
  onRollEnd: d
}) {
  const h = Pi(), p = n && !h, [_, f] = L(!p || o === "fromValue"), [u, m] = L(!1), y = ft(
    () => It(e, o, r),
    [e, o, r]
  );
  I(() => {
    if (!p) {
      f(!0), m(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), m(!1);
      let j = 0;
      const T = window.requestAnimationFrame(() => {
        j = window.requestAnimationFrame(() => m(!0));
      });
      return () => {
        window.cancelAnimationFrame(T), window.cancelAnimationFrame(j);
      };
    }
    f(!1), m(!1);
    const g = s === 0 ? i : 0, E = window.setTimeout(() => {
      f(!0), m(!0);
    }, g);
    return () => window.clearTimeout(E);
  }, [p, o, i, s, e, r]);
  const v = $(d);
  I(() => {
    v.current = d;
  });
  const b = y.filter((g) => g.type === "digit").length;
  I(() => {
    if (!p) {
      v.current?.();
      return;
    }
    if (!u) return;
    const g = window.setTimeout(
      () => v.current?.(),
      jt(b, l, c)
    );
    return () => window.clearTimeout(g);
  }, [p, u, l, c, b]);
  const k = [V.root, t].filter(Boolean).join(" ");
  return p ? /* @__PURE__ */ a("span", { className: k, "aria-label": e, children: y.map((g) => {
    const E = Wi(g, u, l, c);
    return g.type === "digit" ? /* @__PURE__ */ a(
      zi,
      {
        fromDigit: g.fromDigit,
        toDigit: g.toDigit,
        digitIndex: g.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: E
      },
      g.key
    ) : /* @__PURE__ */ a(
      "span",
      {
        className: [V.separator, _ && V.separatorVisible, E?.className].filter(Boolean).join(" "),
        style: E?.style,
        "aria-hidden": !0,
        children: g.char
      },
      g.key
    );
  }) }) : /* @__PURE__ */ a("span", { className: k, "aria-label": e, children: e });
}
const Vi = "_glyph_8bioo_1", Zi = {
  glyph: Vi
};
function Yl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ a(
    ye,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ a("span", { className: Zi.glyph, children: n ? /* @__PURE__ */ a(Wo, { strokeWidth: 1.5 }) : /* @__PURE__ */ a(Ho, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const Rt = ge(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? _e("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : _e(Wt, null, n);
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
Rt.displayName = "BaseIcon";
const Ui = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = ge(
    ({ variant: s = o, fallback: i, ...l }, c) => {
      const d = t[s];
      return d ? _e(
        Rt,
        { fallback: i, ...l, ref: c },
        Bt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${s}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Bt(e) {
  return e.map((t, n) => {
    const [o, r, s] = t, { style: i, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...i && { style: i }
    }, d = s ? Bt(s) : void 0;
    return _e(o, c, d);
  });
}
const Gi = {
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
}, Xi = Ui("TokenUSDC", Gi), Ki = "_badge_qlmjk_1", Yi = "_md_qlmjk_10", Qi = "_sm_qlmjk_15", Ji = "_icon_qlmjk_20", Ne = {
  badge: Ki,
  md: Yi,
  sm: Qi,
  icon: Ji
};
function Ql({ size: e = "md", className: t }) {
  const n = [Ne.badge, e === "sm" ? Ne.sm : Ne.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ a(Xi, { variant: "branded", className: Ne.icon }) });
}
const el = "_tag_8jmbz_1", tl = "_dot_8jmbz_18", nl = "_active_8jmbz_25", ol = "_warning_8jmbz_26", rl = "_error_8jmbz_27", al = "_neutral_8jmbz_28", sl = "_lavender_8jmbz_29", Fe = {
  tag: el,
  dot: tl,
  active: nl,
  warning: ol,
  error: rl,
  neutral: al,
  lavender: sl
};
function Jl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ x("span", { className: [Fe.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ a("span", { className: [Fe.dot, Fe[t]].join(" ") }),
    e
  ] });
}
const il = "_track_1jp4t_1", ll = "_trackWash_1jp4t_11", cl = "_trackPanel_1jp4t_15", dl = "_trackFit_1jp4t_19", ul = "_trackFill_1jp4t_24", fl = "_trackScroll_1jp4t_28", _l = "_scroller_1jp4t_34", ml = "_scrollerFadeEnd_1jp4t_45", hl = "_scrollerFadeStart_1jp4t_46", pl = "_scrollerFadeBoth_1jp4t_47", gl = "_scrollRow_1jp4t_98", yl = "_indicator_1jp4t_105", vl = "_indicatorScroll_1jp4t_117", bl = "_tab_1jp4t_133", wl = "_tabScroll_1jp4t_153", kl = "_tabSm_1jp4t_158", xl = "_tabMd_1jp4t_168", D = {
  track: il,
  trackWash: ll,
  trackPanel: cl,
  trackFit: dl,
  trackFill: ul,
  trackScroll: fl,
  scroller: _l,
  scrollerFadeEnd: ml,
  scrollerFadeStart: hl,
  scrollerFadeBoth: pl,
  scrollRow: gl,
  indicator: yl,
  indicatorScroll: vl,
  tab: bl,
  tabScroll: wl,
  tabSm: kl,
  tabMd: xl
};
function ec({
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
  const h = re(), p = i ?? h, _ = $(null), f = $(null), u = $(null), m = $([]), [y, v] = L({ left: 0, width: 0 }), [b, k] = L({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((N) => N.id === t)
  ), E = Math.max(e.length, 1), j = s === "scroll";
  pe(() => {
    if (!j) return;
    function N() {
      const M = m.current[g];
      M && v({ left: M.offsetLeft, width: M.offsetWidth });
    }
    function R() {
      const M = f.current;
      if (!M) return;
      const be = M.scrollWidth - M.clientWidth;
      k({
        start: M.scrollLeft > 1,
        end: be - M.scrollLeft > 1
      });
    }
    N(), R();
    const H = u.current, S = f.current;
    if (!H || !S || typeof ResizeObserver > "u") return;
    const B = new ResizeObserver(() => {
      N(), R();
    });
    return B.observe(H), B.observe(S), S.addEventListener("scroll", R, { passive: !0 }), () => {
      B.disconnect(), S.removeEventListener("scroll", R);
    };
  }, [j, e, g, o]), I(() => {
    const N = _.current, R = m.current[g];
    !N || !R || N.contains(document.activeElement) && (R.focus(), j && R.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [j, g]);
  function T(N) {
    const R = e[N];
    R && n(R.id);
  }
  function Q(N) {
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
  const q = [
    D.track,
    p === "panel" ? D.trackPanel : D.trackWash,
    j ? D.trackScroll : r === "fill" ? D.trackFill : D.trackFit,
    d
  ].filter(Boolean).join(" "), A = l != null && l !== "", P = e.map((N, R) => {
    const H = N.id === t, S = A ? `${l}-${N.id}` : void 0;
    return /* @__PURE__ */ a(
      "button",
      {
        ref: (B) => {
          m.current[R] = B;
        },
        type: "button",
        role: A ? "tab" : "radio",
        id: S ? `${S}-tab` : void 0,
        "data-selected": H ? "true" : void 0,
        "aria-selected": A ? H : void 0,
        "aria-checked": A ? void 0 : H,
        "aria-controls": S,
        tabIndex: H ? 0 : -1,
        className: [
          D.tab,
          o === "sm" ? D.tabSm : D.tabMd,
          j && D.tabScroll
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
      className: q,
      role: A ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: Q,
      style: { "--segment-count": E },
      children: j ? /* @__PURE__ */ a(
        "div",
        {
          ref: f,
          className: [
            D.scroller,
            b.start && b.end && D.scrollerFadeBoth,
            b.start && !b.end && D.scrollerFadeStart,
            !b.start && b.end && D.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ x("div", { ref: u, className: D.scrollRow, children: [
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
            P
          ] })
        }
      ) : /* @__PURE__ */ x(he, { children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: D.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        P
      ] })
    }
  );
}
const tc = mt.shake;
export {
  Zl as Address,
  Ul as AddressGroups,
  Dl as AmountInput,
  eo as ArmadaLogo,
  rt as BOTTOM_SHEET_EXIT_MS,
  ql as BottomSheet,
  Sn as Button,
  Go as ClearButton,
  Gl as CopyButton,
  at as DIALOG_EXIT_MS,
  zl as Dialog,
  Hl as FlowFooter,
  rs as FlowModalOverlay,
  Ol as FlowShell,
  ye as IconButton,
  Pl as ListRow,
  Br as MOBILE_LAYOUT_MAX_WIDTH_PX,
  bt as MOBILE_LAYOUT_QUERY,
  qa as ModalShell,
  za as ModalStepSwitch,
  mi as Notice,
  Vl as NoticeStack,
  jl as NumericKeypad,
  Kl as RollingBalanceValue,
  ot as SIDE_PANEL_EXIT_MS,
  ec as SegmentedControl,
  Wl as SidePanel,
  Ae as Spinner,
  ua as Steps,
  St as Surface,
  gt as SurfaceContext,
  Oe as SurfaceProvider,
  Jl as Tag,
  oe as Text,
  Il as TextArea,
  Ll as TextField,
  Yl as ThemeToggle,
  Ql as TokenBadge,
  Cl as Tooltip,
  Cr as applyKeypadBackspace,
  $r as applyKeypadDecimal,
  Sr as applyKeypadDigit,
  Rl as applyKeypadKey,
  Cs as bottomSheetExitMs,
  ai as dialogExitMs,
  Nr as formatAmountInputDisplay,
  Bl as formatHash,
  Rr as groupAddress,
  Lr as hasActiveAmount,
  tc as incompleteCtaShakeClass,
  Tl as modalActionRowEnter,
  Fl as modalStepBodyEnter,
  Al as registerNestedDialog,
  Xl as rollSettleMs,
  Er as sanitizeAmountEdit,
  ie as sanitizeAmountInput,
  jr as shortAddress,
  ys as sidePanelExitMs,
  Ir as splitAddressForDisplay,
  Ar as useAmountEntryMode,
  je as useBodyScrollLock,
  Re as useEscapeKey,
  Be as useFocusTrap,
  Fr as useMobileLayout,
  qe as useNestedDialogCount,
  Ml as useNudgeShake,
  Ja as useRegisterNestedDialog,
  Me as useRestoreFocus,
  re as useSurfaceContext
};
