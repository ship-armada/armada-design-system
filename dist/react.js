import { jsx as e, jsxs as b, Fragment as T } from "react/jsx-runtime";
import { useMemo as R, forwardRef as Z, useId as q, useSyncExternalStore as E, useRef as S, useState as D, useEffect as I, isValidElement as F, cloneElement as A } from "react";
import { useFloating as P, autoUpdate as O, offset as K, flip as U, shift as G } from "@floating-ui/react";
const Q = "_spinner_1ijdj_3", W = "_ring_1ijdj_10", X = "_md_1ijdj_14", Y = "_sm_1ijdj_24", z = "_lavender_1ijdj_34", J = "_current_1ijdj_38", tt = "_tick_1ijdj_42", et = "_tickSweep_1ijdj_1", x = {
  spinner: Q,
  ring: W,
  md: X,
  sm: Y,
  lavender: z,
  current: J,
  tick: tt,
  tickSweep: et,
  static: "_static_1ijdj_92"
}, nt = { sm: 12, md: 24 };
function B({ size: t = "md", tone: r = "lavender", variant: a = "sweep" }) {
  const i = nt[t], _ = R(() => Array.from({ length: i }, (n, s) => s), [i]), o = [x.spinner, x[t], x[r], a === "static" ? x.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "span",
    {
      className: o,
      style: { "--tick-count": i },
      "aria-hidden": "true",
      children: /* @__PURE__ */ e("span", { className: x.ring, children: _.map((n) => /* @__PURE__ */ e("span", { className: x.tick, style: { "--i": n } }, n)) })
    }
  );
}
const ot = "_btn_1gxj9_4", it = "_sm_1gxj9_28", st = "_md_1gxj9_35", rt = "_lg_1gxj9_42", at = "_leading_1gxj9_49", ct = "_trailing_1gxj9_52", lt = "_icon_1gxj9_56", dt = "_primary_1gxj9_80", _t = "_hero_1gxj9_85", ut = "_secondary_1gxj9_95", mt = "_panel_1gxj9_100", pt = "_ghost_1gxj9_105", ft = "_loading_1gxj9_110", ht = "_notReady_1gxj9_115", bt = "_disabled_1gxj9_120", m = {
  btn: ot,
  sm: it,
  md: st,
  lg: rt,
  leading: at,
  trailing: ct,
  icon: lt,
  primary: dt,
  hero: _t,
  secondary: ut,
  panel: mt,
  ghost: pt,
  loading: ft,
  notReady: ht,
  disabled: bt
};
function pe({
  variant: t = "primary",
  size: r = "md",
  surface: a = "wash",
  label: i,
  leadingIcon: _,
  trailingIcon: o,
  loading: n = !1,
  disabled: s = !1,
  notReady: d = !1,
  onNotReadyClick: u,
  href: h,
  target: g,
  rel: y,
  onClick: w,
  type: L = "button",
  className: H
}) {
  const j = o != null || n, C = d && !s, v = [
    m.btn,
    m[t],
    m[r],
    a === "panel" && m.panel,
    _ != null && m.leading,
    j && m.trailing,
    n && m.loading,
    s && m.disabled,
    C && !n && m.notReady,
    H ?? ""
  ].filter(Boolean).join(" "), c = (k) => {
    if (n || s) {
      k.preventDefault();
      return;
    }
    if (d) {
      k.preventDefault(), u?.();
      return;
    }
    w?.();
  }, f = /* @__PURE__ */ b(T, { children: [
    _ != null ? /* @__PURE__ */ e("span", { className: m.icon, "aria-hidden": "true", children: _ }) : null,
    /* @__PURE__ */ e("span", { children: i }),
    j ? /* @__PURE__ */ e("span", { className: m.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ e(B, { size: "sm", tone: "current" }) : o }) : null
  ] });
  return h !== void 0 ? /* @__PURE__ */ e(
    "a",
    {
      className: v,
      href: s ? void 0 : h,
      target: g,
      rel: y,
      "aria-disabled": s || C ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      tabIndex: s ? -1 : void 0,
      onClick: c,
      children: f
    }
  ) : /* @__PURE__ */ e(
    "button",
    {
      type: L,
      className: v,
      disabled: s,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      onClick: c,
      children: f
    }
  );
}
const gt = "_button_2bqdl_4", vt = "_circle_2bqdl_22", yt = "_sm_2bqdl_36", Lt = "_md_2bqdl_52", Ht = "_lg_2bqdl_57", jt = "_icon_2bqdl_62", Ct = "_label_2bqdl_87", xt = "_primary_2bqdl_91", wt = "_hero_2bqdl_96", kt = "_secondary_2bqdl_106", Nt = "_panel_2bqdl_111", $t = "_ghost_2bqdl_116", Mt = "_loading_2bqdl_121", Tt = "_notReady_2bqdl_126", qt = "_disabled_2bqdl_131", p = {
  button: gt,
  circle: vt,
  sm: yt,
  md: Lt,
  lg: Ht,
  icon: jt,
  label: Ct,
  primary: xt,
  hero: wt,
  secondary: kt,
  panel: Nt,
  ghost: $t,
  loading: Mt,
  notReady: Tt,
  disabled: qt
}, fe = Z(function({
  variant: r = "primary",
  size: a = "md",
  surface: i = "wash",
  icon: _,
  label: o,
  "aria-label": n,
  loading: s = !1,
  disabled: d = !1,
  notReady: u = !1,
  onNotReadyClick: h,
  onClick: g,
  type: y = "button",
  className: w
}, L) {
  const H = u && !d, j = [
    p.button,
    p[r],
    p[a],
    i === "panel" && p.panel,
    s && p.loading,
    d && p.disabled,
    H && !s && p.notReady,
    w ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: L,
      type: y,
      className: j,
      onClick: (v) => {
        if (s || d) {
          v.preventDefault();
          return;
        }
        if (u) {
          v.preventDefault(), h?.();
          return;
        }
        g?.();
      },
      disabled: d,
      "aria-label": n,
      "aria-disabled": H ? !0 : void 0,
      "aria-busy": s ? !0 : void 0,
      children: [
        /* @__PURE__ */ e("span", { className: p.circle, children: /* @__PURE__ */ e("span", { className: p.icon, "aria-hidden": "true", children: s ? /* @__PURE__ */ e(B, { size: "sm", tone: "current" }) : _ }) }),
        o !== void 0 ? /* @__PURE__ */ e("span", { className: `${p.label} armada-text-ui-label-md`, children: o }) : null
      ]
    }
  );
});
function Bt(t) {
  return `armada-text-${t}`;
}
const Vt = "_root_14vmn_3", Rt = "_primary_14vmn_7", Zt = "_secondary_14vmn_11", Et = "_muted_14vmn_15", $ = {
  root: Vt,
  primary: Rt,
  secondary: Zt,
  muted: Et
};
function he({
  variant: t,
  as: r = "p",
  tone: a = "primary",
  className: i,
  ..._
}) {
  const o = [Bt(t), $.root, $[a], i].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(r, { className: o, ..._ });
}
const St = "_gem_11k5t_3", Dt = "_deep_11k5t_10", It = "_current_11k5t_17", Ft = "_auto_11k5t_24", At = "_wordmark_11k5t_31", M = {
  gem: St,
  deep: Dt,
  current: It,
  auto: Ft,
  wordmark: At
}, Pt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ot = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function be({
  variant: t = "full",
  tone: r = "auto",
  size: a = 32,
  className: i,
  decorative: _ = !1
}) {
  const o = `${q().replace(/:/g, "")}-sunrise`, n = `url(#${o})`, s = [M[r], i].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "svg",
    {
      className: s,
      width: t === "mark" ? a : 132,
      height: t === "mark" ? a : 32,
      viewBox: t === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ..._ ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Pt.map((u) => /* @__PURE__ */ e("path", { d: u, fill: n }, u)),
        t === "full" ? /* @__PURE__ */ e("path", { d: Ot, className: M.wordmark }) : null,
        /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ b("linearGradient", { id: o, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ e("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ e("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ e("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const V = "(hover: hover) and (pointer: fine)";
function Kt(t) {
  const r = window.matchMedia(V);
  return r.addEventListener("change", t), () => r.removeEventListener("change", t);
}
function Ut() {
  return window.matchMedia(V).matches;
}
function Gt() {
  return !0;
}
function Qt() {
  return E(Kt, Ut, Gt);
}
const Wt = "_wrapper_1n6dt_4", Xt = "_tooltip_1n6dt_14", Yt = "_enter_1n6dt_34", zt = "_centered_1n6dt_51", Jt = "_centeredText_1n6dt_62", te = "_rich_1n6dt_73", ee = "_title_1n6dt_81", ne = "_description_1n6dt_89", oe = "_bulletList_1n6dt_98", ie = "_bulletItem_1n6dt_107", se = "_bulletDot_1n6dt_113", re = "_bulletText_1n6dt_122", ae = "_action_1n6dt_130", ce = "_actionText_1n6dt_146", le = "_tail_1n6dt_158", l = {
  wrapper: Wt,
  tooltip: Xt,
  enter: Yt,
  centered: zt,
  centeredText: Jt,
  rich: te,
  title: ee,
  description: ne,
  bulletList: oe,
  bulletItem: ie,
  bulletDot: se,
  bulletText: re,
  action: ae,
  actionText: ce,
  tail: le
}, N = 8;
function ge(t) {
  const r = q(), a = S(null), i = t.variant === "action", _ = t.variant === "centered" && t.announce, o = t.open !== void 0, n = Qt(), [s, d] = D(!1), u = o ? !!t.open : s, h = () => d(!0), g = () => d(!1), { refs: y, floatingStyles: w, isPositioned: L, placement: H } = P({
    open: u,
    placement: "top",
    strategy: "absolute",
    middleware: [K(N), U({ padding: N }), G({ padding: N })],
    whileElementsMounted: O
  });
  I(() => {
    if (o || n || !u) return;
    function c(f) {
      const k = a.current;
      k && (f.target instanceof Node && k.contains(f.target) || d(!1));
    }
    return document.addEventListener("pointerdown", c), () => document.removeEventListener("pointerdown", c);
  }, [o, n, u]);
  const [j, C = "center"] = H.split("-"), v = (c) => {
    c.key === "Escape" && (d(!1), a.current?.focus());
  };
  return /* @__PURE__ */ b(
    "div",
    {
      className: l.wrapper,
      onMouseEnter: !o && n ? h : void 0,
      onMouseLeave: !o && n ? g : void 0,
      onClick: !o && !n ? () => d((c) => !c) : void 0,
      onFocus: !o && n && !i ? h : void 0,
      onBlur: !o && n && !i ? g : void 0,
      onFocusCapture: !o && n && i ? h : void 0,
      onBlurCapture: !o && n && i ? g : void 0,
      onKeyDown: i ? void 0 : v,
      ref: (c) => {
        a.current = c;
        const f = c?.querySelector("[data-tooltip-anchor]");
        y.setReference(f ?? c);
      },
      children: [
        de(t.children, u && !i ? r : void 0),
        u && /* @__PURE__ */ b(
          "div",
          {
            id: r,
            ref: y.setFloating,
            style: { ...w, visibility: L ? "visible" : "hidden" },
            className: [
              l.tooltip,
              l.tail,
              L && l.enter,
              t.variant === "centered" && l.centered,
              t.variant === "rich" && l.rich,
              t.variant === "action" && l.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": _ ? "polite" : void 0,
            "data-side": j,
            "data-align": C,
            children: [
              t.variant === "centered" && /* @__PURE__ */ e("p", { className: l.centeredText, children: t.content }),
              t.variant === "action" && /* @__PURE__ */ e("p", { className: l.actionText, children: t.content }),
              t.variant === "rich" && /* @__PURE__ */ b(T, { children: [
                /* @__PURE__ */ e("p", { className: l.title, children: t.title }),
                t.description && /* @__PURE__ */ e("p", { className: l.description, children: t.description }),
                t.bullets && t.bullets.length > 0 && /* @__PURE__ */ e("ul", { className: l.bulletList, children: t.bullets.map((c, f) => /* @__PURE__ */ b("li", { className: l.bulletItem, children: [
                  /* @__PURE__ */ e("span", { className: l.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ e("span", { className: l.bulletText, children: c })
                ] }, f)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function de(t, r) {
  if (!F(t)) return t;
  const a = t, i = [a.props["aria-describedby"], r].filter(Boolean).join(" ");
  return A(a, { "aria-describedby": i || void 0 });
}
export {
  be as ArmadaLogo,
  pe as Button,
  fe as IconButton,
  B as Spinner,
  he as Text,
  ge as Tooltip
};
