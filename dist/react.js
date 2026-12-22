import { jsx as a, jsxs as x, Fragment as pe } from "react/jsx-runtime";
import * as w from "react";
import { useState as I, useRef as $, useEffect as R, useMemo as ut, createContext as Ft, useContext as At, useLayoutEffect as se, forwardRef as ge, useId as U, useSyncExternalStore as Le, isValidElement as ft, cloneElement as Ht, useCallback as $e, Children as Ot, createElement as me, Fragment as Wt } from "react";
import { useFloating as qt, autoUpdate as Pt, offset as zt, flip as Vt, shift as Zt } from "@floating-ui/react";
import { createPortal as Ie } from "react-dom";
const Ut = "_shake_1v9hx_2", _t = {
  shake: Ut
}, J = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80,
  "panel-out": 240,
  "dialog-out": 150
}, mt = {
  delay: 300,
  min: 500
}, Gt = mt.delay, Xt = mt.min;
function ht(e) {
  const [t, n] = I(!1), o = $(!1), r = $(null), i = $(null), s = $(null);
  return o.current = t, R(() => {
    const l = () => {
      i.current != null && (clearTimeout(i.current), i.current = null), s.current != null && (clearTimeout(s.current), s.current = null);
    };
    if (l(), e)
      return o.current ? void 0 : (i.current = setTimeout(() => {
        i.current = null, r.current = Date.now(), n(!0);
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
    return s.current = setTimeout(() => {
      s.current = null, r.current = null, n(!1);
    }, d), l;
  }, [e]), R(() => () => {
    i.current != null && clearTimeout(i.current), s.current != null && clearTimeout(s.current);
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
function pt({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = rn[e], r = ut(() => Array.from({ length: o }, (s, l) => l), [o]), i = [ae.spinner, ae[e], ae[t], n === "static" ? ae.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ a("span", { className: ae.ring, children: r.map((s) => /* @__PURE__ */ a("span", { className: ae.tick, style: { "--i": s } }, s)) })
    }
  );
}
const gt = Ft("wash");
function re() {
  return At(gt);
}
function He({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ a(gt.Provider, { value: e, children: t });
}
const an = "_btn_utddt_4", sn = "_sm_utddt_28", ln = "_md_utddt_35", cn = "_lg_utddt_42", dn = "_leading_utddt_49", un = "_trailing_utddt_52", fn = "_icon_utddt_56", _n = "_primary_utddt_80", mn = "_hero_utddt_85", hn = "_secondary_utddt_95", pn = "_panel_utddt_100", gn = "_ghost_utddt_105", yn = "_link_utddt_110", vn = "_danger_utddt_141", bn = "_loading_utddt_146", wn = "_notReady_utddt_151", kn = "_disabled_utddt_156", V = {
  btn: an,
  sm: sn,
  md: ln,
  lg: cn,
  leading: dn,
  trailing: un,
  icon: fn,
  primary: _n,
  hero: mn,
  secondary: hn,
  panel: pn,
  ghost: gn,
  link: yn,
  danger: vn,
  loading: bn,
  notReady: wn,
  disabled: kn
};
function xn({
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
  target: g,
  rel: _,
  onClick: f,
  type: u = "button",
  className: m
}) {
  const y = re(), v = n ?? y, b = e === "link", k = ht(s), p = s || k, N = k || !b && i != null, j = c && !l, F = $(null), [Q, W] = I(null);
  se(() => {
    const L = F.current;
    if (L) {
      if (p) {
        W((S) => S ?? L.getBoundingClientRect().width);
        return;
      }
      W(null);
    }
  }, [p]);
  const H = [
    V.btn,
    V[e],
    V[t],
    v === "panel" && V.panel,
    !b && r != null && V.leading,
    N && V.trailing,
    p && V.loading,
    l && V.disabled,
    j && !p && V.notReady,
    m ?? ""
  ].filter(Boolean).join(" "), q = (L) => {
    if (p || l) {
      L.preventDefault();
      return;
    }
    if (c) {
      L.preventDefault(), d?.();
      return;
    }
    f?.();
  }, E = /* @__PURE__ */ x(pe, { children: [
    !b && r != null ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ a("span", { children: o }),
    N ? /* @__PURE__ */ a("span", { className: V.icon, "aria-hidden": "true", children: k ? /* @__PURE__ */ a(pt, { size: "sm", tone: "current" }) : i }) : null
  ] }), B = Q != null ? { width: Q } : void 0;
  return h !== void 0 ? /* @__PURE__ */ a(
    "a",
    {
      ref: (L) => {
        F.current = L;
      },
      className: H,
      style: B,
      href: l ? void 0 : h,
      target: g,
      rel: _,
      "aria-disabled": l || j ? !0 : void 0,
      "aria-busy": p ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: q,
      children: E
    }
  ) : /* @__PURE__ */ a(
    "button",
    {
      ref: (L) => {
        F.current = L;
      },
      type: u,
      className: H,
      style: B,
      disabled: l,
      "aria-disabled": j && !p ? !0 : void 0,
      "aria-busy": p ? !0 : void 0,
      onClick: q,
      children: E
    }
  );
}
const En = "_button_2bqdl_4", Nn = "_circle_2bqdl_22", Sn = "_sm_2bqdl_36", $n = "_md_2bqdl_52", Cn = "_lg_2bqdl_57", Ln = "_icon_2bqdl_62", In = "_label_2bqdl_87", jn = "_primary_2bqdl_91", Rn = "_hero_2bqdl_96", Bn = "_secondary_2bqdl_106", Mn = "_panel_2bqdl_111", Dn = "_ghost_2bqdl_116", Tn = "_loading_2bqdl_121", Fn = "_notReady_2bqdl_126", An = "_disabled_2bqdl_131", G = {
  button: En,
  circle: Nn,
  sm: Sn,
  md: $n,
  lg: Cn,
  icon: Ln,
  label: In,
  primary: jn,
  hero: Rn,
  secondary: Bn,
  panel: Mn,
  ghost: Dn,
  loading: Tn,
  notReady: Fn,
  disabled: An
}, ye = ge(function({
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
  onClick: g,
  type: _ = "button",
  className: f
}, u) {
  const m = re(), y = o ?? m, v = ht(l), b = l || v, k = d && !c, p = [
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
      className: p,
      onClick: (j) => {
        if (b || c) {
          j.preventDefault();
          return;
        }
        if (d) {
          j.preventDefault(), h?.();
          return;
        }
        g?.();
      },
      disabled: c,
      "aria-label": s,
      "aria-disabled": k && !b ? !0 : void 0,
      "aria-busy": b ? !0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: G.circle, children: /* @__PURE__ */ a("span", { className: G.icon, "aria-hidden": "true", children: v ? /* @__PURE__ */ a(pt, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ a("span", { className: `${G.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function Hn(e) {
  return `armada-text-${e}`;
}
const On = "_root_14vmn_3", Wn = "_primary_14vmn_7", qn = "_secondary_14vmn_11", Pn = "_muted_14vmn_15", ze = {
  root: On,
  primary: Wn,
  secondary: qn,
  muted: Pn
};
function oe({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [Hn(e), ze.root, ze[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(t, { className: i, ...r });
}
const zn = "_gem_11k5t_3", Vn = "_deep_11k5t_10", Zn = "_current_11k5t_17", Un = "_auto_11k5t_24", Gn = "_wordmark_11k5t_31", Ve = {
  gem: zn,
  deep: Vn,
  current: Zn,
  auto: Un,
  wordmark: Gn
}, Xn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Kn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Yn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${U().replace(/:/g, "")}-sunrise`, s = `url(#${i})`, l = [Ve[t], o].filter(Boolean).join(" ");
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
        Xn.map((d) => /* @__PURE__ */ a("path", { d, fill: s }, d)),
        e === "full" ? /* @__PURE__ */ a("path", { d: Kn, className: Ve.wordmark }) : null,
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ x("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ a("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ a("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ a("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const yt = "(hover: hover) and (pointer: fine)";
function Qn(e) {
  const t = window.matchMedia(yt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Jn() {
  return window.matchMedia(yt).matches;
}
function eo() {
  return !0;
}
function to() {
  return Le(Qn, Jn, eo);
}
const no = "_wrapper_1lm6c_4", oo = "_tooltip_1lm6c_10", ro = "_enter_1lm6c_30", ao = "_centered_1lm6c_47", io = "_centeredText_1lm6c_58", so = "_rich_1lm6c_69", lo = "_title_1lm6c_77", co = "_description_1lm6c_85", uo = "_bulletList_1lm6c_95", fo = "_bulletItem_1lm6c_104", _o = "_bulletDot_1lm6c_110", mo = "_bulletText_1lm6c_119", ho = "_action_1lm6c_128", po = "_actionText_1lm6c_144", go = "_tail_1lm6c_156", O = {
  wrapper: no,
  tooltip: oo,
  enter: ro,
  centered: ao,
  centeredText: io,
  rich: so,
  title: lo,
  description: co,
  bulletList: uo,
  bulletItem: fo,
  bulletDot: _o,
  bulletText: mo,
  action: ho,
  actionText: po,
  tail: go
}, De = 8;
function Nl(e) {
  const t = U(), n = $(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, s = to(), [l, c] = I(!1), d = i ? !!e.open : l, h = () => c(!0), g = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: m } = qt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [zt(De), Vt({ padding: De }), Zt({ padding: De })],
    whileElementsMounted: Pt
  });
  R(() => {
    if (i || s || !d) return;
    function k(p) {
      const N = n.current;
      N && (p.target instanceof Node && N.contains(p.target) || c(!1));
    }
    return document.addEventListener("pointerdown", k), () => document.removeEventListener("pointerdown", k);
  }, [i, s, d]);
  const [y, v = "center"] = m.split("-"), b = (k) => {
    k.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ x(
    "div",
    {
      className: [O.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !i && s ? h : void 0,
      onMouseLeave: !i && s ? g : void 0,
      onClick: !i && !s ? () => c((k) => !k) : void 0,
      onFocus: !i && s && !o ? h : void 0,
      onBlur: !i && s && !o ? g : void 0,
      onFocusCapture: !i && s && o ? h : void 0,
      onBlurCapture: !i && s && o ? g : void 0,
      onKeyDown: o ? void 0 : b,
      ref: (k) => {
        n.current = k;
        const p = k?.querySelector("[data-tooltip-anchor]");
        _.setReference(p ?? k);
      },
      children: [
        yo(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ x(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
            className: [
              O.tooltip,
              O.tail,
              u && O.enter,
              e.variant === "centered" && O.centered,
              e.variant === "rich" && O.rich,
              e.variant === "action" && O.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": y,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ a("p", { className: O.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ a("p", { className: O.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ x(pe, { children: [
                /* @__PURE__ */ a("p", { className: O.title, children: e.title }),
                e.description && /* @__PURE__ */ a("p", { className: O.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ a("ul", { className: O.bulletList, children: e.bullets.map((k, p) => /* @__PURE__ */ x("li", { className: O.bulletItem, children: [
                  /* @__PURE__ */ a("span", { className: O.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ a("span", { className: O.bulletText, children: k })
                ] }, p)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function yo(e, t) {
  if (!ft(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Ht(n, { "aria-describedby": o || void 0 });
}
function vo({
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
const bo = /* @__PURE__ */ w.forwardRef(vo);
function wo({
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
const ko = /* @__PURE__ */ w.forwardRef(wo);
function xo({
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
const Eo = /* @__PURE__ */ w.forwardRef(xo);
function No({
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
const So = /* @__PURE__ */ w.forwardRef(No);
function $o({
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
const Co = /* @__PURE__ */ w.forwardRef($o);
function Lo({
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
const Io = /* @__PURE__ */ w.forwardRef(Lo);
function jo({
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
const Ro = /* @__PURE__ */ w.forwardRef(jo);
function Bo({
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
const Mo = /* @__PURE__ */ w.forwardRef(Bo);
function Do({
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
const To = /* @__PURE__ */ w.forwardRef(Do);
function Fo({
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
const Ao = /* @__PURE__ */ w.forwardRef(Fo);
function Ho({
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
const ve = /* @__PURE__ */ w.forwardRef(Ho), Oo = "_clear_1qww1_3", Wo = "_hidden_1qww1_22", qo = "_wash_1qww1_28", Po = "_panel_1qww1_33", zo = "_icon_1qww1_48", ce = {
  clear: Oo,
  hidden: Wo,
  wash: qo,
  panel: Po,
  icon: zo
};
function Vo({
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
        ce.clear,
        e === "panel" ? ce.panel : ce.wash,
        n ? ce.hidden : "",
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
      children: /* @__PURE__ */ a(ve, { className: ce.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Zo = "_root_xeewa_4", Uo = "_field_xeewa_12", Go = "_input_xeewa_37", Xo = "_slot_xeewa_44", Ko = "_label_xeewa_45", Yo = "_labelled_xeewa_51", Qo = "_sizeMd_xeewa_55", Jo = "_sizeLg_xeewa_60", er = "_insetEnd_xeewa_67", tr = "_surfaceWash_xeewa_79", nr = "_surfacePanel_xeewa_83", or = "_inputUi_xeewa_124", rr = "_inputMono_xeewa_131", ar = "_control_xeewa_171", ir = "_floating_xeewa_192", A = {
  root: Zo,
  field: Uo,
  input: Go,
  slot: Xo,
  label: Ko,
  labelled: Yo,
  sizeMd: Qo,
  sizeLg: Jo,
  insetEnd: er,
  surfaceWash: tr,
  surfacePanel: nr,
  inputUi: or,
  inputMono: rr,
  control: ar,
  floating: ir
}, sr = {
  wash: A.surfaceWash,
  panel: A.surfacePanel
}, Sl = ge(function({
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
  id: g,
  type: _ = "text",
  value: f,
  defaultValue: u,
  label: m,
  onInput: y,
  disabled: v,
  "aria-label": b,
  "aria-describedby": k,
  ...p
}, N) {
  const j = re(), F = n ?? j, Q = U(), W = U(), H = g ?? (m ? Q : void 0), q = [k, d != null && d !== "" ? W : void 0].filter(Boolean).join(" ") || void 0, E = String(f ?? "").length > 0, [B, L] = I(
    () => String(u ?? "").length > 0
  ), S = f !== void 0 ? E : B, M = /* @__PURE__ */ a(
    "input",
    {
      ...p,
      ref: N,
      id: H,
      type: _,
      value: f,
      defaultValue: u,
      disabled: v,
      "aria-label": m ? void 0 : b,
      "aria-describedby": q,
      onInput: (D) => {
        f === void 0 && L(D.currentTarget.value.length > 0), y?.(D);
      },
      className: [A.input, o === "mono" ? A.inputMono : A.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ x("span", { className: [A.root, h].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ x(
      "span",
      {
        className: [
          A.field,
          t === "lg" ? A.sizeLg : A.sizeMd,
          sr[F],
          m ? A.labelled : "",
          m && S ? A.floating : "",
          s && !v || i ? A.insetEnd : ""
        ].filter(Boolean).join(" "),
        children: [
          r ? /* @__PURE__ */ a("span", { className: A.slot, "aria-hidden": !0, children: r }) : null,
          m ? /* @__PURE__ */ x("span", { className: A.control, children: [
            M,
            /* @__PURE__ */ a("label", { className: A.label, htmlFor: H, children: m })
          ] }) : M,
          s && !v ? /* @__PURE__ */ a(Vo, { surface: F, label: l, hidden: !E, onClear: c }) : null,
          i ? /* @__PURE__ */ a("span", { className: A.slot, "aria-hidden": !0, children: i }) : null
        ]
      }
    ),
    d != null && d !== "" ? /* @__PURE__ */ a(oe, { id: W, as: "p", variant: "role-supporting", tone: "secondary", children: d }) : null
  ] });
}), lr = "_root_k3c5z_3", cr = "_input_k3c5z_10", dr = "_surfaceWash_k3c5z_27", ur = "_surfacePanel_k3c5z_31", fr = "_count_k3c5z_71", de = {
  root: lr,
  input: cr,
  surfaceWash: dr,
  surfacePanel: ur,
  count: fr
};
function $l({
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
  const d = re(), h = e ?? d, g = U(), _ = r ?? g, f = U(), u = U(), m = String(s ?? "").length, y = t && i != null, v = n != null && n !== "", b = [l, v ? u : void 0, y ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ x("div", { className: [de.root, o].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a(
      "textarea",
      {
        ...c,
        id: _,
        value: s,
        maxLength: i,
        "aria-describedby": b,
        className: [de.input, h === "panel" ? de.surfacePanel : de.surfaceWash].join(" ")
      }
    ),
    v ? /* @__PURE__ */ a(oe, { id: u, as: "p", variant: "role-supporting", tone: "secondary", children: n }) : null,
    y ? /* @__PURE__ */ x("p", { id: f, className: de.count, children: [
      m,
      "/",
      i
    ] }) : null
  ] });
}
const _r = "_root_1g6y0_3", mr = "_rootFullWidth_1g6y0_13", hr = "_key_1g6y0_17", pr = "_keyBackspace_1g6y0_54", gr = "_backspaceIcon_1g6y0_58", ue = {
  root: _r,
  rootFullWidth: mr,
  key: hr,
  keyBackspace: pr,
  backspaceIcon: gr
}, yr = [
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
function Cl({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ue.root, n && ue.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, role: "group", "aria-label": "Amount keypad", children: yr.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: [ue.key, i && ue.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ a(ko, { className: ue.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function le(e) {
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
function vr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function br(e, t) {
  const n = vr(e, t);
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
function wr(e, t) {
  return le(br(e, t));
}
function kr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function xr(e, t) {
  return /^\d$/.test(t) ? le(`${e}${t}`) : le(e);
}
function Er(e) {
  return e ? e.includes(".") ? le(e) : le(`${e}.`) : "0.";
}
function Nr(e) {
  return e ? le(e.slice(0, -1)) : "";
}
function Ll(e, t) {
  return t === "backspace" ? Nr(e) : t === "." ? Er(e) : xr(e, t);
}
function Sr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const vt = "…", Ze = 8, Ue = 4, Ge = 4, Xe = 4, Ke = 6, Ye = 6;
function $r(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Ze + Ue + 3 ? null : { prefix: "", head: t.slice(0, Ze), tail: t.slice(-Ue) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ge + Xe ? null : { prefix: "0x", head: n.slice(0, Ge), tail: n.slice(-Xe) };
  }
  return null;
}
function Cr(e) {
  const t = $r(e);
  return t ? `${t.prefix}${t.head}${vt}${t.tail}` : e;
}
function Lr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function Il(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${vt}${t.slice(-Ye)}`;
}
const Ir = 479, bt = `(max-width: ${Ir}px)`;
function jr(e) {
  const t = window.matchMedia(bt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Rr() {
  return window.matchMedia(bt).matches;
}
function Br() {
  return !1;
}
function Mr() {
  return Le(jr, Rr, Br);
}
function Dr(e = typeof window > "u" ? "" : window.location.search) {
  const t = Mr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Tr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function jl() {
  const [e, t] = I(!1), n = $e(() => {
    Tr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = $e((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Fr = "_root_n3nbl_3", Ar = "_keypad_n3nbl_10", Hr = "_field_n3nbl_16", Or = "_measure_n3nbl_31", Wr = "_display_n3nbl_44", qr = "_input_n3nbl_45", Pr = "_fieldHasValue_n3nbl_71", zr = "_displayActive_n3nbl_75", Vr = "_displayError_n3nbl_80", Zr = "_inputInert_n3nbl_101", Ur = "_caret_n3nbl_105", Gr = "_caretError_n3nbl_124", Xr = "_describedBy_n3nbl_145", P = {
  root: Fr,
  keypad: Ar,
  field: Hr,
  measure: Or,
  display: Wr,
  input: qr,
  fieldHasValue: Pr,
  displayActive: zr,
  displayError: Vr,
  inputInert: Zr,
  caret: Ur,
  caretError: Gr,
  describedBy: Xr
};
function Kr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Qe = 2, Yr = 2;
function Qr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const g = e.value.slice(t) || "0", _ = l.measureText(g);
    return c - _.actualBoundingBoxLeft - Qe - Yr;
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
const Rl = ge(function({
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
}, g) {
  const _ = Dr(), u = (i === "auto" ? _ : i) === "keypad", m = U(), y = $(null), v = $(null), b = $(null), [k, p] = I(!1), [N, j] = I(0), [F, Q] = I(null), W = kr(t), H = Sr(t), q = !!r, E = $e(
    (S) => {
      y.current = S, Je(g, S), Je(l, S);
    },
    [g, l]
  ), B = $(!1);
  R(() => {
    if (B.current) return;
    if (!s || u) {
      B.current = !0;
      return;
    }
    const S = window.setTimeout(() => {
      B.current = !0;
      const M = y.current;
      M?.focus({ preventScroll: !0 }), M && document.activeElement === M && p(!0);
    }, 0);
    return () => window.clearTimeout(S);
  }, [s, u]);
  const L = $e(() => {
    const S = y.current;
    if (!S) return;
    const M = Qr(S);
    j((D) => Math.abs(D - M) < 0.5 ? D : M);
  }, []);
  return R(() => {
    if (!k) return;
    const S = () => {
      document.activeElement === y.current && L();
    };
    return document.addEventListener("selectionchange", S), () => document.removeEventListener("selectionchange", S);
  }, [k, L]), se(() => {
    k && L();
  }, [k, W, F, L]), se(() => {
    const S = v.current, M = b.current;
    if (!S || !M) return;
    const D = () => {
      const we = getComputedStyle(S), Mt = (parseFloat(we.paddingLeft) || 0) + (parseFloat(we.paddingRight) || 0), Dt = S.clientWidth - Mt, Tt = Number(we.getPropertyValue("--semantic-component-amount-font-size")) || Number(we.getPropertyValue("--primitives-fontSize-4xl")), qe = Kr(M.scrollWidth, Dt, Tt);
      Q((Pe) => Pe === qe ? Pe : qe);
    };
    D();
    const be = new ResizeObserver(D);
    return be.observe(S), () => be.disconnect();
  }, [W]), /* @__PURE__ */ x(
    "div",
    {
      ref: v,
      className: [P.root, u ? P.keypad : "", c ? _t.shake : "", h].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ x(
          "span",
          {
            className: [P.field, H ? P.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ a("span", { ref: b, className: P.measure, "aria-hidden": !0, children: W || "0" }),
              /* @__PURE__ */ a(
                "span",
                {
                  className: [P.display, H ? P.displayActive : "", q ? P.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: H ? W : "0"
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
                  className: [P.input, u ? P.inputInert : ""].filter(Boolean).join(" "),
                  value: W,
                  onChange: (S) => n(wr(S.target.value, W)),
                  "aria-label": o,
                  "aria-invalid": q || void 0,
                  "aria-describedby": q ? m : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    p(!0), L();
                  },
                  onBlur: () => p(!1)
                }
              ),
              k && !u ? /* @__PURE__ */ a(
                "span",
                {
                  className: [P.caret, q ? P.caretError : ""].filter(Boolean).join(" "),
                  style: { left: N },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        q ? /* @__PURE__ */ a("span", { id: m, className: P.describedBy, children: r }) : null
      ]
    }
  );
}), Jr = "_container_1w8ub_3", ea = "_headerRow_1w8ub_10", ta = "_stepName_1w8ub_16", na = "_stepCount_1w8ub_25", oa = "_progressBar_1w8ub_34", ra = "_segment_1w8ub_40", aa = "_active_1w8ub_47", ia = "_error_1w8ub_51", sa = "_confirmed_1w8ub_55", X = {
  container: Jr,
  headerRow: ea,
  stepName: ta,
  stepCount: na,
  progressBar: oa,
  segment: ra,
  active: aa,
  error: ia,
  confirmed: sa
};
function la({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", s = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ x("div", { className: X.container, children: [
    /* @__PURE__ */ x("div", { className: X.headerRow, children: [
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
const ca = "_srOnly_1kuax_3", da = {
  srOnly: ca
}, ua = 220, fa = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, _a = "_shell_1ga69_3", ma = "_shellSimple_1ga69_18", ha = "_shellImmersive_1ga69_27", pa = "_headerImmersive_1ga69_32", ga = "_headerSideSlot_1ga69_40", ya = "_back_1ga69_41", va = "_headerCenter_1ga69_42", ba = "_close_1ga69_46", wa = "_contentImmersive_1ga69_52", ka = "_contentExit_1ga69_58", xa = "_stepBodyEnter_1ga69_65", Ea = "_actionRowEnter_1ga69_66", Na = "_headerExit_1ga69_72", Sa = "_header_1ga69_32", $a = "_headerSimple_1ga69_114", Ca = "_headerTitle_1ga69_136", La = "_backIcon_1ga69_179", Ia = "_headerNoSteps_1ga69_225", ja = "_logoSlot_1ga69_229", Ra = "_logo_1ga69_229", Ba = "_stepsWrap_1ga69_240", Ma = "_content_1ga69_52", Da = "_contentSimple_1ga69_256", Ta = "_stepShell_1ga69_275", Fa = "_stepShellFollowup_1ga69_283", Aa = "_stepShellExit_1ga69_287", C = {
  shell: _a,
  shellSimple: ma,
  shellImmersive: ha,
  headerImmersive: pa,
  headerSideSlot: ga,
  back: ya,
  headerCenter: va,
  close: ba,
  contentImmersive: wa,
  contentExit: ka,
  stepBodyEnter: xa,
  actionRowEnter: Ea,
  headerExit: Na,
  header: Sa,
  headerSimple: $a,
  headerTitle: Ca,
  backIcon: La,
  headerNoSteps: Ia,
  logoSlot: ja,
  logo: Ra,
  stepsWrap: Ba,
  content: Ma,
  contentSimple: Da,
  stepShell: Ta,
  stepShellFollowup: Fa,
  stepShellExit: Aa
}, Bl = C.actionRowEnter, Ml = C.stepBodyEnter;
function Ha({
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
  onClose: g,
  closeButtonRef: _,
  children: f
}) {
  const u = $(null), m = _ ?? u, y = s === "simple", v = l === "immersive", b = [
    C.header,
    (i || y) && C.headerNoSteps,
    y && C.headerSimple,
    v && C.headerImmersive,
    h && C.headerExit
  ].filter(Boolean).join(" "), k = [
    C.shell,
    y && C.shellSimple,
    v && C.shellImmersive
  ].filter(Boolean).join(" "), p = [
    C.content,
    y && C.contentSimple,
    v && C.contentImmersive,
    h && C.contentExit
  ].filter(Boolean).join(" "), N = /* @__PURE__ */ a(
    ye,
    {
      ref: m,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? C.close : void 0,
      icon: /* @__PURE__ */ a(ve, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: g
    }
  );
  return /* @__PURE__ */ x("div", { className: k, style: h ? fa : void 0, children: [
    /* @__PURE__ */ a("header", { className: b, children: y ? /* @__PURE__ */ x(pe, { children: [
      d ? /* @__PURE__ */ a("button", { type: "button", className: C.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ a(bo, { className: C.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ a("span", { className: C.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ a("div", { className: C.headerCenter, children: c }) : /* @__PURE__ */ a("h1", { className: v ? da.srOnly : `${C.headerTitle} armada-text-role-title`, children: o }),
      N
    ] }) : /* @__PURE__ */ x(pe, { children: [
      /* @__PURE__ */ a("div", { className: C.logoSlot, children: /* @__PURE__ */ a(Yn, { variant: "mark", tone: "auto", className: C.logo }) }),
      i ? null : /* @__PURE__ */ a("div", { className: C.stepsWrap, children: /* @__PURE__ */ a(
        la,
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
    /* @__PURE__ */ a("div", { className: p, children: f })
  ] });
}
function Oa() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Wa({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = $(t);
  o.current = t;
  const r = $(e), i = $(e), s = $("idle"), l = $(null), [c, d] = I(e), [h, g] = I(t), [_, f] = I("idle"), [u, m] = I(!1);
  function y(b) {
    r.current = b, i.current = b, s.current = "idle", d(b), g(o.current), f("idle");
  }
  se(() => {
    if (n || Oa()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && m(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, s.current !== "exit" && (s.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, m(!0), y(i.current);
    }, ua)));
  }, [e, n]), se(() => {
    _ === "idle" && e === c && g(t);
  }, [t, _, e, c]), R(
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
let he = 0, Se = null;
function qa() {
  if (he += 1, he > 1) return;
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
function Pa() {
  if (he = Math.max(0, he - 1), he > 0 || Se === null) return;
  const { body: e, documentElement: t } = document, n = Se;
  Se = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function je(e) {
  R(() => {
    if (e)
      return qa(), Pa;
  }, [e]);
}
const ie = [];
let Ce = !1;
function wt(e) {
  if (e.key !== "Escape") return;
  const t = ie[ie.length - 1];
  t && (e.preventDefault(), t());
}
function za() {
  Ce || (Ce = !0, document.addEventListener("keydown", wt));
}
function Va() {
  ie.length === 0 && Ce && (document.removeEventListener("keydown", wt), Ce = !1);
}
function Re(e, t = !0) {
  const n = $(e);
  n.current = e, R(() => {
    if (!t) return;
    const o = () => n.current();
    return ie.push(o), za(), () => {
      const r = ie.indexOf(o);
      r >= 0 && ie.splice(r, 1), Va();
    };
  }, [t]);
}
const Za = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Ua(e) {
  return Array.from(e.querySelectorAll(Za)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Be(e, t = !0) {
  R(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = Ua(e.current);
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
const ne = [];
let Ga = 0, Oe = 0;
const Ae = /* @__PURE__ */ new Set();
function kt(e) {
  return Ae.add(e), () => Ae.delete(e);
}
function et() {
  return Oe;
}
function xt() {
  Ae.forEach((e) => e());
}
function Et() {
  const e = ++Ga;
  return ne.push(e), Oe = ne.length, xt(), e;
}
function Nt(e) {
  const t = ne.indexOf(e);
  t >= 0 && ne.splice(t, 1), Oe = ne.length, xt();
}
function Xa() {
  return ne[ne.length - 1] ?? 0;
}
function Dl() {
  const e = Et();
  return () => Nt(e);
}
function Ka(e) {
  const t = Le(kt, Xa, () => 0), [n, o] = I(0);
  return R(() => {
    if (!e) return;
    const r = Et();
    return o(r), () => {
      Nt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function We() {
  return Le(kt, et, et);
}
function Me(e) {
  const t = $(null);
  R(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ya = "_overlay_16axk_3", Qa = "_overlaySkipEnter_16axk_25", Ja = "_overlayExiting_16axk_30", ei = "_dialog_16axk_43", ke = {
  overlay: Ya,
  overlaySkipEnter: Qa,
  overlayExiting: Ja,
  dialog: ei
};
function ti({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const s = $(null), l = We(), c = l === 0;
  je(!0), Me(!0), Re(n, !t), Be(s, c && !t), R(() => {
    if (t || !c) return;
    (o?.current ?? s.current)?.focus({ preventScroll: !0 });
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
        ref: s,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: ke.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const ni = "_root_r2z1w_4", oi = "_slot_r2z1w_11", ri = "_rootStack_r2z1w_18", xe = {
  root: ni,
  slot: oi,
  rootStack: ri
};
function Ee({ action: e, fallback: t }) {
  return /* @__PURE__ */ a(
    xn,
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
function ai(e) {
  return e.variant === "danger" ? (console.warn("FlowFooter: danger replaces the primary. It is not the secondary."), { ...e, variant: "secondary" }) : e.variant !== "ghost" ? e : (console.warn("FlowFooter: the secondary action cannot be ghost."), { ...e, variant: "secondary" });
}
function Tl({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [xe.root, o === "stack" && xe.rootStack, n].filter(Boolean).join(" "), i = t ? ai(t) : void 0;
  return o === "stack" ? /* @__PURE__ */ x("footer", { className: r, children: [
    /* @__PURE__ */ a(Ee, { action: e, fallback: "primary" }),
    i ? /* @__PURE__ */ a(Ee, { action: i, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ x("footer", { className: r, children: [
    i ? /* @__PURE__ */ a("div", { className: xe.slot, children: /* @__PURE__ */ a(Ee, { action: i, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ a("div", { className: xe.slot, children: /* @__PURE__ */ a(Ee, { action: e, fallback: "primary" }) })
  ] });
}
const ii = "_stepColumn_mpztm_4", si = "_stepColumnFill_mpztm_13", tt = {
  stepColumn: ii,
  stepColumnFill: si
};
function Fl({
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
  onBack: g,
  fill: _ = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [tt.stepColumn, _ && tt.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(ti, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ a(
    Ha,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: i,
      hideSteps: s,
      exiting: l,
      chrome: d,
      headerCenter: h,
      onBack: g,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ a(Wa, { stepKey: c, skipExit: l, children: /* @__PURE__ */ a("div", { className: u, children: f }) }) : /* @__PURE__ */ a("div", { className: u, children: f })
    }
  ) });
}
const li = "_scrim_m66dy_3", ci = "_scrimExit_m66dy_13", di = "_panel_m66dy_17", ui = "_panelExit_m66dy_34", fi = "_header_m66dy_38", _i = "_title_m66dy_50", mi = "_body_m66dy_60", ee = {
  scrim: li,
  scrimExit: ci,
  panel: di,
  panelExit: ui,
  header: fi,
  title: _i,
  body: mi
}, nt = J["panel-out"];
function hi() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function Al({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: s,
  children: l
}) {
  const c = U(), d = $(null), [h, g] = I(e), [_, f] = I(!1), u = We(), m = u === 0;
  if (je(e || _), Me(h), Re(t, h && !_), Be(d, h && m), R(() => {
    if (e) {
      g(!0), f(!1);
      return;
    }
    if (!h) return;
    const v = hi();
    if (v === 0) {
      g(!1), f(!1);
      return;
    }
    f(!0);
    const b = window.setTimeout(() => {
      g(!1), f(!1);
    }, v);
    return () => window.clearTimeout(b);
  }, [e, h]), R(() => {
    !h || _ || !e || !m || d.current?.focus({ preventScroll: !0 });
  }, [h, _, e, m]), !h) return null;
  const y = [ee.panel, r, _ && ee.panelExit].filter(Boolean).join(" ");
  return Ie(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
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
              n ? /* @__PURE__ */ x("div", { className: [ee.header, i].filter(Boolean).join(" "), children: [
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
              /* @__PURE__ */ a("div", { className: [ee.body, s].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const pi = "_scrim_10vn1_3", gi = "_scrimExit_10vn1_17", yi = "_sheet_10vn1_21", vi = "_sheetExit_10vn1_42", bi = "_handleRow_10vn1_46", wi = "_handle_10vn1_46", ki = "_header_10vn1_60", xi = "_title_10vn1_70", Ei = "_body_10vn1_80", K = {
  scrim: pi,
  scrimExit: gi,
  sheet: yi,
  sheetExit: vi,
  handleRow: bi,
  handle: wi,
  header: ki,
  title: xi,
  body: Ei
}, ot = J["panel-out"];
function Ni() {
  return typeof window > "u" ? ot : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ot;
}
function Hl({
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
  const h = U(), g = $(null), [_, f] = I(e), [u, m] = I(!1), y = $(n);
  y.current = n;
  const v = We(), b = v === 0;
  if (je(e || u), Me(_), Re(t, _ && !u), Be(g, _ && b), R(() => {
    if (e) {
      f(!0), m(!1);
      return;
    }
    if (!_) return;
    const p = Ni();
    if (p === 0) {
      f(!1), m(!1), y.current?.();
      return;
    }
    m(!0);
    const N = window.setTimeout(() => {
      f(!1), m(!1), y.current?.();
    }, p);
    return () => window.clearTimeout(N);
  }, [e, _]), R(() => {
    !_ || u || !e || !b || g.current?.focus({ preventScroll: !0 });
  }, [_, u, e, b]), !_) return null;
  const k = [K.sheet, s, u && K.sheetExit].filter(Boolean).join(" ");
  return Ie(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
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
            ref: g,
            onClick: (p) => p.stopPropagation(),
            children: [
              /* @__PURE__ */ a("div", { className: K.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ a("span", { className: K.handle }) }),
              o ? /* @__PURE__ */ x("div", { className: [K.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ a("h2", { id: h, className: `${K.title} armada-text-role-title`, children: o }),
                i ? /* @__PURE__ */ a(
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
const Si = "_surface_137qj_1", $i = "_pass_137qj_13", Ci = "_hero_137qj_20", Li = "_featured_137qj_25", Ii = "_subtle_137qj_30", ji = "_item_137qj_35", Ri = "_subtlePanel_137qj_40", Bi = "_itemPanel_137qj_44", fe = {
  surface: Si,
  pass: $i,
  hero: Ci,
  featured: Li,
  subtle: Ii,
  item: ji,
  subtlePanel: Ri,
  itemPanel: Bi
};
function Mi(e) {
  const t = e.trim();
  return t.includes("(") || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(t) ? t : t.startsWith("--") ? `var(${t})` : t.startsWith("primitives-") || t.startsWith("semantic-") ? `var(--${t})` : `var(--primitives-${t})`;
}
function St({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  nestedPad: r,
  style: i,
  children: s,
  ...l
}) {
  const c = re(), h = (t ?? (e === "subtle" || e === "item" ? c : "wash")) === "panel", g = [
    fe.surface,
    fe[e],
    h && e === "subtle" && fe.subtlePanel,
    h && e === "item" && fe.itemPanel,
    o
  ].filter(Boolean).join(" "), _ = r ? { ...i, "--surface-nested-pad": Mi(r) } : i;
  return /* @__PURE__ */ a(n, { className: g, style: _, ...l, children: /* @__PURE__ */ a("span", { className: fe.pass, children: s }) });
}
const Di = "_row_zde3h_4", Ti = "_interactive_zde3h_24", Fi = "_copy_zde3h_28", Ai = "_title_zde3h_36", Hi = "_subtitle_zde3h_37", Oi = "_trailing_zde3h_49", Wi = "_end_zde3h_54", qi = "_chevron_zde3h_61", Pi = "_wash_zde3h_69", zi = "_panel_zde3h_73", Y = {
  row: Di,
  interactive: Ti,
  copy: Fi,
  title: Ai,
  subtitle: Hi,
  trailing: Oi,
  end: Wi,
  chevron: qi,
  wash: Pi,
  panel: zi
};
function Ol({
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
  "aria-label": g,
  className: _
}) {
  const f = re(), u = i ?? f, m = l != null || s != null, y = m && r, v = [Y.row, m && Y.interactive, Y[u], _].filter(Boolean).join(" ");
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
      "aria-label": g,
      type: l == null && m ? "button" : void 0,
      onClick: s,
      children: [
        e,
        /* @__PURE__ */ x("span", { className: Y.copy, children: [
          /* @__PURE__ */ a("span", { className: `${Y.title} armada-text-role-row-title`, children: t }),
          n != null ? /* @__PURE__ */ a("span", { className: `${Y.subtitle} armada-text-role-meta`, children: n }) : null
        ] }),
        o != null || y ? /* @__PURE__ */ x("span", { className: Y.end, children: [
          o != null ? /* @__PURE__ */ a("span", { className: Y.trailing, children: o }) : null,
          y ? /* @__PURE__ */ a(So, { className: Y.chevron, strokeWidth: 1.5, "aria-hidden": !0 }) : null
        ] }) : null
      ]
    }
  );
}
const Vi = "_overlay_1qep9_4", Zi = "_overlayExit_1qep9_17", Ui = "_overlayStill_1qep9_21", Gi = "_dialog_1qep9_25", Xi = "_dialogExit_1qep9_39", Ki = "_dialogStill_1qep9_43", Yi = "_header_1qep9_47", Qi = "_title_1qep9_56", Ji = "_body_1qep9_63", es = "_introGroup_1qep9_71", ts = "_footer_1qep9_77", Z = {
  overlay: Vi,
  overlayExit: Zi,
  overlayStill: Ui,
  dialog: Gi,
  dialogExit: Xi,
  dialogStill: Ki,
  header: Yi,
  title: Qi,
  body: Ji,
  introGroup: es,
  footer: ts
}, rt = J["dialog-out"];
function ns() {
  return typeof window > "u" ? rt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : rt;
}
function Wl({
  open: e,
  onClose: t,
  title: n,
  intro: o,
  detail: r,
  dismissible: i = !0,
  children: s,
  footer: l
}) {
  const c = U(), d = $(null), [h, g] = I(e), [_, f] = I(!1), [u, m] = I(!1), y = Ka(e);
  je(e || _), Me(e), Re(i ? t : () => {
  }, e && y), Be(d, e && y), R(() => {
    if (e) {
      g(!0), f(!1), m(!1);
      return;
    }
    if (!h) return;
    const N = ns();
    if (N === 0) {
      g(!1), f(!1), m(!1);
      return;
    }
    f(!0);
    const j = window.setTimeout(() => {
      g(!1), f(!1), m(!1);
    }, N);
    return () => window.clearTimeout(j);
  }, [e, h]), R(() => {
    !e || !y || d.current?.focus({ preventScroll: !0 });
  }, [e, y]);
  const v = o != null && o !== "", b = r != null && r !== "";
  if (b && !v && console.warn("Dialog: detail explains the intro, so it needs an intro."), !h) return null;
  const k = u && !_, p = (N) => {
    N.target === N.currentTarget && (_ || m(!0));
  };
  return Ie(
    /* @__PURE__ */ a(He, { value: "panel", children: /* @__PURE__ */ a(
      "div",
      {
        className: [
          Z.overlay,
          _ && Z.overlayExit,
          k && Z.overlayStill
        ].filter(Boolean).join(" "),
        role: "presentation",
        onClick: i ? t : void 0,
        children: /* @__PURE__ */ x(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": c,
            className: [Z.dialog, _ && Z.dialogExit, k && Z.dialogStill].filter(Boolean).join(" "),
            tabIndex: -1,
            ref: d,
            onClick: (N) => N.stopPropagation(),
            onAnimationEnd: p,
            children: [
              /* @__PURE__ */ x("div", { className: Z.header, children: [
                /* @__PURE__ */ a("h2", { id: c, className: `${Z.title} armada-text-role-title`, children: n }),
                i ? /* @__PURE__ */ a(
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
                s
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
const os = "_notice_x8lsl_1", rs = "_icon_x8lsl_13", as = "_info_x8lsl_25", is = "_warning_x8lsl_29", ss = "_error_x8lsl_33", ls = "_copy_x8lsl_37", cs = "_action_x8lsl_46", _e = {
  notice: os,
  icon: rs,
  info: as,
  warning: is,
  error: ss,
  copy: ls,
  action: cs
}, ds = {
  info: Mo,
  warning: Ro,
  error: Io
};
function us({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = ds[e], s = e === "error", l = [_e.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    St,
    {
      level: "featured",
      className: l,
      role: s ? "alert" : "status",
      ...s ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ a("span", { className: [_e.icon, _e[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ a(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ x("span", { className: _e.copy, children: [
          t ? /* @__PURE__ */ a(oe, { as: "span", variant: "role-title", children: t }) : null,
          /* @__PURE__ */ a(oe, { as: "span", variant: "role-supporting", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ a("span", { className: _e.action, children: o }) : null
      ]
    }
  );
}
const fs = "_stack_qd7rp_1", _s = {
  stack: fs
}, Te = { error: 0, warning: 1, info: 2 };
function ql({ children: e, className: t }) {
  const n = Ot.toArray(e).sort((o, r) => at(o) - at(r));
  return /* @__PURE__ */ a("div", { className: [_s.stack, t].filter(Boolean).join(" "), children: n });
}
function at(e) {
  if (!ft(e) || e.type !== us) return Te.info + 1;
  const t = e.props.tone;
  return t != null ? Te[t] : Te.info + 1;
}
function Pl({ address: e, className: t }) {
  const n = Cr(e);
  return /* @__PURE__ */ a(oe, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const ms = "_root_10lop_1", hs = "_group_10lop_15", it = {
  root: ms,
  group: hs
};
function zl({ value: e, className: t }) {
  const n = [it.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, children: Lr(e).map((o, r) => /* @__PURE__ */ a("span", { className: it.group, children: o }, r)) });
}
const ps = "_copy_1jqef_1", gs = "_slot_1jqef_25", ys = "_icon_1jqef_32", vs = "_copyIcon_1jqef_38", bs = "_checkIcon_1jqef_42", ws = "_copied_1jqef_48", te = {
  copy: ps,
  slot: gs,
  icon: ys,
  copyIcon: vs,
  checkIcon: bs,
  copied: ws
}, ks = 2e3;
function Vl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = I(!1), s = $(null);
  R(() => () => {
    s.current && clearTimeout(s.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), s.current && clearTimeout(s.current), s.current = setTimeout(() => i(!1), ks);
  }
  const c = [te.copy, r && te.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: /* @__PURE__ */ x("span", { className: te.slot, children: [
    /* @__PURE__ */ a(Co, { className: `${te.icon} ${te.copyIcon}`, strokeWidth: 1.75, "aria-hidden": !0 }),
    /* @__PURE__ */ a(Eo, { className: `${te.icon} ${te.checkIcon}`, strokeWidth: 1.75, "aria-hidden": !0 })
  ] }) });
}
const xs = J["balance-roll-start"], Es = J["balance-roll"], $t = J["balance-stagger"], st = J["balance-fold"], Ns = J["balance-settle"];
function Ss() {
  return xs;
}
function Ct() {
  return Es;
}
const $s = "_root_b6o2y_3", Cs = "_digitColumn_b6o2y_13", Ls = "_digitTrack_b6o2y_21", Is = "_digitTrackRoll_b6o2y_28", js = "_digitHidden_b6o2y_37", Rs = "_digitVisible_b6o2y_41", Bs = "_digitCell_b6o2y_46", Ms = "_separator_b6o2y_53", Ds = "_separatorVisible_b6o2y_61", Ts = "_paddingFold_b6o2y_70", Fs = "_collapsed_b6o2y_75", z = {
  root: $s,
  digitColumn: Cs,
  digitTrack: Ls,
  digitTrackRoll: Is,
  digitHidden: js,
  digitVisible: Rs,
  digitCell: Bs,
  separator: Ms,
  separatorVisible: Ds,
  paddingFold: Ts,
  collapsed: Fs
}, Lt = 1;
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
function It(e, t, n) {
  if (t !== "fromValue" || !n)
    return lt(e).map((u, m, y) => {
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
  const o = ct(n), r = ct(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), s = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, m) => u < i ? u >= i - m.int : u - i < m.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < s; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < s; ) r.fracDigits.push(0);
  const h = s > 0 ? `${dt(r.intDigits)}.${"0".repeat(s)}` : dt(r.intDigits), g = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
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
      fromDigit: g[f] ?? 0,
      toDigit: _[f] ?? 0,
      inFrom: d(f, l),
      inTo: d(f, c)
    };
    return f += 1, m;
  });
}
function As(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, s = Math.max(0, n - st + e.digitIndex * o);
  return {
    className: [z.paddingFold, !r && z.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${st}ms`,
      transitionDelay: i ? `${s}ms` : void 0
    }
  };
}
function jt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Ns;
}
function Zl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = Ct(),
  digitStaggerMs: r = $t
} = {}) {
  const i = It(e, t, n).filter((s) => s.type === "digit");
  return jt(i.length, o, r);
}
function Hs(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + Lt * 10 + n;
}
function Os() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ws({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: s,
  fold: l
}) {
  const c = e, d = Hs(e, t), h = o ? d : c, g = o && d !== c;
  return /* @__PURE__ */ a(
    "span",
    {
      className: [z.digitColumn, r ? z.digitVisible : z.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(
        "span",
        {
          className: g ? `${z.digitTrack} ${z.digitTrackRoll}` : z.digitTrack,
          style: {
            "--digit-offset": h,
            transitionDuration: g ? `${i}ms` : void 0,
            transitionDelay: g ? `${n * s}ms` : void 0
          },
          children: Array.from({ length: (Lt + 2) * 10 }, (_, f) => /* @__PURE__ */ a("span", { className: z.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function Ul({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: s = Ss(),
  rollDurationMs: l = Ct(),
  digitStaggerMs: c = $t,
  onRollEnd: d
}) {
  const h = Os(), g = n && !h, [_, f] = I(!g || o === "fromValue"), [u, m] = I(!1), y = ut(
    () => It(e, o, r),
    [e, o, r]
  );
  R(() => {
    if (!g) {
      f(!0), m(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), m(!1);
      let j = 0;
      const F = window.requestAnimationFrame(() => {
        j = window.requestAnimationFrame(() => m(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(j);
      };
    }
    f(!1), m(!1);
    const p = i === 0 ? s : 0, N = window.setTimeout(() => {
      f(!0), m(!0);
    }, p);
    return () => window.clearTimeout(N);
  }, [g, o, s, i, e, r]);
  const v = $(d);
  R(() => {
    v.current = d;
  });
  const b = y.filter((p) => p.type === "digit").length;
  R(() => {
    if (!g) {
      v.current?.();
      return;
    }
    if (!u) return;
    const p = window.setTimeout(
      () => v.current?.(),
      jt(b, l, c)
    );
    return () => window.clearTimeout(p);
  }, [g, u, l, c, b]);
  const k = [z.root, t].filter(Boolean).join(" ");
  return g ? /* @__PURE__ */ a("span", { className: k, "aria-label": e, children: y.map((p) => {
    const N = As(p, u, l, c);
    return p.type === "digit" ? /* @__PURE__ */ a(
      Ws,
      {
        fromDigit: p.fromDigit,
        toDigit: p.toDigit,
        digitIndex: p.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: N
      },
      p.key
    ) : /* @__PURE__ */ a(
      "span",
      {
        className: [z.separator, _ && z.separatorVisible, N?.className].filter(Boolean).join(" "),
        style: N?.style,
        "aria-hidden": !0,
        children: p.char
      },
      p.key
    );
  }) }) : /* @__PURE__ */ a("span", { className: k, "aria-label": e, children: e });
}
const qs = "_glyph_8bioo_1", Ps = {
  glyph: qs
};
function Gl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ a(
    ye,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ a("span", { className: Ps.glyph, children: n ? /* @__PURE__ */ a(Ao, { strokeWidth: 1.5 }) : /* @__PURE__ */ a(To, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const Rt = ge(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? me("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : me(Wt, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return me(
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
Rt.displayName = "BaseIcon";
const zs = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = ge(
    ({ variant: i = o, fallback: s, ...l }, c) => {
      const d = t[i];
      return d ? me(
        Rt,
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
    return me(o, c, d);
  });
}
const Vs = {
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
}, Zs = zs("TokenUSDC", Vs), Us = "_badge_qlmjk_1", Gs = "_md_qlmjk_10", Xs = "_sm_qlmjk_15", Ks = "_icon_qlmjk_20", Ne = {
  badge: Us,
  md: Gs,
  sm: Xs,
  icon: Ks
};
function Xl({ size: e = "md", className: t }) {
  const n = [Ne.badge, e === "sm" ? Ne.sm : Ne.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ a(Zs, { variant: "branded", className: Ne.icon }) });
}
const Ys = "_tag_8jmbz_1", Qs = "_dot_8jmbz_18", Js = "_active_8jmbz_25", el = "_warning_8jmbz_26", tl = "_error_8jmbz_27", nl = "_neutral_8jmbz_28", ol = "_lavender_8jmbz_29", Fe = {
  tag: Ys,
  dot: Qs,
  active: Js,
  warning: el,
  error: tl,
  neutral: nl,
  lavender: ol
};
function Kl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ x("span", { className: [Fe.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ a("span", { className: [Fe.dot, Fe[t]].join(" ") }),
    e
  ] });
}
const rl = "_track_1jp4t_1", al = "_trackWash_1jp4t_11", il = "_trackPanel_1jp4t_15", sl = "_trackFit_1jp4t_19", ll = "_trackFill_1jp4t_24", cl = "_trackScroll_1jp4t_28", dl = "_scroller_1jp4t_34", ul = "_scrollerFadeEnd_1jp4t_45", fl = "_scrollerFadeStart_1jp4t_46", _l = "_scrollerFadeBoth_1jp4t_47", ml = "_scrollRow_1jp4t_98", hl = "_indicator_1jp4t_105", pl = "_indicatorScroll_1jp4t_117", gl = "_tab_1jp4t_133", yl = "_tabScroll_1jp4t_153", vl = "_tabSm_1jp4t_158", bl = "_tabMd_1jp4t_168", T = {
  track: rl,
  trackWash: al,
  trackPanel: il,
  trackFit: sl,
  trackFill: ll,
  trackScroll: cl,
  scroller: dl,
  scrollerFadeEnd: ul,
  scrollerFadeStart: fl,
  scrollerFadeBoth: _l,
  scrollRow: ml,
  indicator: hl,
  indicatorScroll: pl,
  tab: gl,
  tabScroll: yl,
  tabSm: vl,
  tabMd: bl
};
function Yl({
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
  const h = re(), g = s ?? h, _ = $(null), f = $(null), u = $(null), m = $([]), [y, v] = I({ left: 0, width: 0 }), [b, k] = I({ start: !1, end: !1 }), p = Math.max(
    0,
    e.findIndex((E) => E.id === t)
  ), N = Math.max(e.length, 1), j = i === "scroll";
  se(() => {
    if (!j) return;
    function E() {
      const D = m.current[p];
      D && v({ left: D.offsetLeft, width: D.offsetWidth });
    }
    function B() {
      const D = f.current;
      if (!D) return;
      const be = D.scrollWidth - D.clientWidth;
      k({
        start: D.scrollLeft > 1,
        end: be - D.scrollLeft > 1
      });
    }
    E(), B();
    const L = u.current, S = f.current;
    if (!L || !S || typeof ResizeObserver > "u") return;
    const M = new ResizeObserver(() => {
      E(), B();
    });
    return M.observe(L), M.observe(S), S.addEventListener("scroll", B, { passive: !0 }), () => {
      M.disconnect(), S.removeEventListener("scroll", B);
    };
  }, [j, e, p, o]), R(() => {
    const E = _.current, B = m.current[p];
    !E || !B || E.contains(document.activeElement) && (B.focus(), j && B.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [j, p]);
  function F(E) {
    const B = e[E];
    B && n(B.id);
  }
  function Q(E) {
    if (e.length !== 0) {
      if (E.key === "ArrowRight" || E.key === "ArrowDown") {
        E.preventDefault(), F((p + 1) % e.length);
        return;
      }
      if (E.key === "ArrowLeft" || E.key === "ArrowUp") {
        E.preventDefault(), F((p - 1 + e.length) % e.length);
        return;
      }
      if (E.key === "Home") {
        E.preventDefault(), F(0);
        return;
      }
      E.key === "End" && (E.preventDefault(), F(e.length - 1));
    }
  }
  const W = [
    T.track,
    g === "panel" ? T.trackPanel : T.trackWash,
    j ? T.trackScroll : r === "fill" ? T.trackFill : T.trackFit,
    d
  ].filter(Boolean).join(" "), H = l != null && l !== "", q = e.map((E, B) => {
    const L = E.id === t, S = H ? `${l}-${E.id}` : void 0;
    return /* @__PURE__ */ a(
      "button",
      {
        ref: (M) => {
          m.current[B] = M;
        },
        type: "button",
        role: H ? "tab" : "radio",
        id: S ? `${S}-tab` : void 0,
        "data-selected": L ? "true" : void 0,
        "aria-selected": H ? L : void 0,
        "aria-checked": H ? void 0 : L,
        "aria-controls": S,
        tabIndex: L ? 0 : -1,
        className: [
          T.tab,
          o === "sm" ? T.tabSm : T.tabMd,
          j && T.tabScroll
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
      className: W,
      role: H ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: Q,
      style: { "--segment-count": N },
      children: j ? /* @__PURE__ */ a(
        "div",
        {
          ref: f,
          className: [
            T.scroller,
            b.start && b.end && T.scrollerFadeBoth,
            b.start && !b.end && T.scrollerFadeStart,
            !b.start && b.end && T.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ x("div", { ref: u, className: T.scrollRow, children: [
            /* @__PURE__ */ a(
              "span",
              {
                className: [T.indicator, T.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${y.left}px)`,
                  width: y.width
                },
                "aria-hidden": !0
              }
            ),
            q
          ] })
        }
      ) : /* @__PURE__ */ x(pe, { children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: T.indicator,
            style: { transform: `translateX(${p * 100}%)` },
            "aria-hidden": !0
          }
        ),
        q
      ] })
    }
  );
}
const Ql = _t.shake;
export {
  Pl as Address,
  zl as AddressGroups,
  Rl as AmountInput,
  Yn as ArmadaLogo,
  ot as BOTTOM_SHEET_EXIT_MS,
  Hl as BottomSheet,
  xn as Button,
  Vo as ClearButton,
  Vl as CopyButton,
  rt as DIALOG_EXIT_MS,
  Wl as Dialog,
  Tl as FlowFooter,
  ti as FlowModalOverlay,
  Fl as FlowShell,
  ye as IconButton,
  Ol as ListRow,
  Ir as MOBILE_LAYOUT_MAX_WIDTH_PX,
  bt as MOBILE_LAYOUT_QUERY,
  Ha as ModalShell,
  Wa as ModalStepSwitch,
  us as Notice,
  ql as NoticeStack,
  Cl as NumericKeypad,
  Ul as RollingBalanceValue,
  nt as SIDE_PANEL_EXIT_MS,
  Yl as SegmentedControl,
  Al as SidePanel,
  pt as Spinner,
  la as Steps,
  St as Surface,
  gt as SurfaceContext,
  He as SurfaceProvider,
  Kl as Tag,
  oe as Text,
  $l as TextArea,
  Sl as TextField,
  Gl as ThemeToggle,
  Xl as TokenBadge,
  Nl as Tooltip,
  Nr as applyKeypadBackspace,
  Er as applyKeypadDecimal,
  xr as applyKeypadDigit,
  Ll as applyKeypadKey,
  Ni as bottomSheetExitMs,
  ns as dialogExitMs,
  kr as formatAmountInputDisplay,
  Il as formatHash,
  Lr as groupAddress,
  Sr as hasActiveAmount,
  Ql as incompleteCtaShakeClass,
  Bl as modalActionRowEnter,
  Ml as modalStepBodyEnter,
  Dl as registerNestedDialog,
  Zl as rollSettleMs,
  wr as sanitizeAmountEdit,
  le as sanitizeAmountInput,
  Cr as shortAddress,
  hi as sidePanelExitMs,
  $r as splitAddressForDisplay,
  Dr as useAmountEntryMode,
  je as useBodyScrollLock,
  Re as useEscapeKey,
  Be as useFocusTrap,
  Mr as useMobileLayout,
  We as useNestedDialogCount,
  jl as useNudgeShake,
  Ka as useRegisterNestedDialog,
  Me as useRestoreFocus,
  re as useSurfaceContext
};
