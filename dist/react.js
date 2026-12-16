import { jsx as i, jsxs as N, Fragment as fe } from "react/jsx-runtime";
import * as b from "react";
import { useMemo as lt, createContext as Bt, useContext as It, forwardRef as me, useId as K, useSyncExternalStore as $e, useRef as C, useState as L, useEffect as B, isValidElement as Rt, cloneElement as Mt, useCallback as Se, useLayoutEffect as _e, createElement as de, Fragment as Dt } from "react";
import { useFloating as Tt, autoUpdate as Ft, offset as At, flip as Ht, shift as Ot } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const qt = "_shake_1hdv3_2", ct = {
  shake: qt
}, Wt = "_spinner_1ijdj_3", Pt = "_ring_1ijdj_10", Vt = "_md_1ijdj_14", zt = "_sm_1ijdj_24", Zt = "_lavender_1ijdj_34", Ut = "_current_1ijdj_38", Xt = "_tick_1ijdj_42", Kt = "_tickSweep_1ijdj_1", te = {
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
  const o = Yt[e], r = lt(() => Array.from({ length: o }, (a, l) => l), [o]), s = [te.spinner, te[e], te[t], n === "static" ? te.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ i("span", { className: te.ring, children: r.map((a) => /* @__PURE__ */ i("span", { className: te.tick, style: { "--i": a } }, a)) })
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
  return /* @__PURE__ */ i(ut.Provider, { value: e, children: t });
}
const Gt = "_btn_sjdk7_4", Qt = "_sm_sjdk7_28", Jt = "_md_sjdk7_35", en = "_lg_sjdk7_42", tn = "_leading_sjdk7_49", nn = "_trailing_sjdk7_52", on = "_icon_sjdk7_56", rn = "_primary_sjdk7_80", sn = "_hero_sjdk7_85", an = "_secondary_sjdk7_95", ln = "_panel_sjdk7_100", cn = "_ghost_sjdk7_105", dn = "_loading_sjdk7_110", un = "_notReady_sjdk7_115", fn = "_disabled_sjdk7_120", P = {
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
  trailingIcon: s,
  loading: a = !1,
  disabled: l = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: m,
  target: h,
  rel: f,
  onClick: _,
  type: u = "button",
  className: g
}) {
  const y = J(), v = n ?? y, w = s != null || a, k = c && !l, p = [
    P.btn,
    P[e],
    P[t],
    v === "panel" && P.panel,
    r != null && P.leading,
    w && P.trailing,
    a && P.loading,
    l && P.disabled,
    k && !a && P.notReady,
    g ?? ""
  ].filter(Boolean).join(" "), $ = (M) => {
    if (a || l) {
      M.preventDefault();
      return;
    }
    if (c) {
      M.preventDefault(), d?.();
      return;
    }
    _?.();
  }, R = /* @__PURE__ */ N(fe, { children: [
    r != null ? /* @__PURE__ */ i("span", { className: P.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ i("span", { children: o }),
    w ? /* @__PURE__ */ i("span", { className: P.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ i(dt, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ i(
    "a",
    {
      className: p,
      href: l ? void 0 : m,
      target: h,
      rel: f,
      "aria-disabled": l || k ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: $,
      children: R
    }
  ) : /* @__PURE__ */ i(
    "button",
    {
      type: u,
      className: p,
      disabled: l,
      "aria-disabled": k ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: $,
      children: R
    }
  );
}
const mn = "_button_2bqdl_4", hn = "_circle_2bqdl_22", pn = "_sm_2bqdl_36", gn = "_md_2bqdl_52", yn = "_lg_2bqdl_57", bn = "_icon_2bqdl_62", vn = "_label_2bqdl_87", wn = "_primary_2bqdl_91", kn = "_hero_2bqdl_96", Nn = "_secondary_2bqdl_106", En = "_panel_2bqdl_111", xn = "_ghost_2bqdl_116", Sn = "_loading_2bqdl_121", Cn = "_notReady_2bqdl_126", $n = "_disabled_2bqdl_131", Z = {
  button: mn,
  circle: hn,
  sm: pn,
  md: gn,
  lg: yn,
  icon: bn,
  label: vn,
  primary: wn,
  hero: kn,
  secondary: Nn,
  panel: En,
  ghost: xn,
  loading: Sn,
  notReady: Cn,
  disabled: $n
}, he = me(function({
  variant: t = "primary",
  size: n = "md",
  surface: o,
  icon: r,
  label: s,
  "aria-label": a,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: h,
  type: f = "button",
  className: _
}, u) {
  const g = J(), y = o ?? g, v = d && !c, w = [
    Z.button,
    Z[t],
    Z[n],
    y === "panel" && Z.panel,
    l && Z.loading,
    c && Z.disabled,
    v && !l && Z.notReady,
    _ ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    "button",
    {
      ref: u,
      type: f,
      className: w,
      onClick: (p) => {
        if (l || c) {
          p.preventDefault();
          return;
        }
        if (d) {
          p.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ i("span", { className: Z.circle, children: /* @__PURE__ */ i("span", { className: Z.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ i(dt, { size: "sm", tone: "current" }) : r }) }),
        s !== void 0 ? /* @__PURE__ */ i("span", { className: `${Z.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function jn(e) {
  return `armada-text-${e}`;
}
const Ln = "_root_14vmn_3", Bn = "_primary_14vmn_7", In = "_secondary_14vmn_11", Rn = "_muted_14vmn_15", Pe = {
  root: Ln,
  primary: Bn,
  secondary: In,
  muted: Rn
};
function Te({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const s = [jn(e), Pe.root, Pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(t, { className: s, ...r });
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
  const s = `${K().replace(/:/g, "")}-sunrise`, a = `url(#${s})`, l = [Ve[t], o].filter(Boolean).join(" ");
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
        Hn.map((d) => /* @__PURE__ */ i("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ i("path", { d: On, className: Ve.wordmark }) : null,
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ N("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ i("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ i("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ i("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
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
  return $e(Wn, Pn, Vn);
}
const Zn = "_wrapper_g3fmr_4", Un = "_tooltip_g3fmr_10", Xn = "_enter_g3fmr_30", Kn = "_centered_g3fmr_47", Yn = "_centeredText_g3fmr_58", Gn = "_rich_g3fmr_69", Qn = "_title_g3fmr_77", Jn = "_description_g3fmr_85", eo = "_bulletList_g3fmr_94", to = "_bulletItem_g3fmr_103", no = "_bulletDot_g3fmr_109", oo = "_bulletText_g3fmr_118", ro = "_action_g3fmr_126", io = "_actionText_g3fmr_142", so = "_tail_g3fmr_154", F = {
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
  actionText: io,
  tail: so
}, Me = 8;
function Ga(e) {
  const t = K(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, s = e.open !== void 0, a = zn(), [l, c] = L(!1), d = s ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: f, floatingStyles: _, isPositioned: u, placement: g } = Tt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [At(Me), Ht({ padding: Me }), Ot({ padding: Me })],
    whileElementsMounted: Ft
  });
  B(() => {
    if (s || a || !d) return;
    function k(p) {
      const $ = n.current;
      $ && (p.target instanceof Node && $.contains(p.target) || c(!1));
    }
    return document.addEventListener("pointerdown", k), () => document.removeEventListener("pointerdown", k);
  }, [s, a, d]);
  const [y, v = "center"] = g.split("-"), w = (k) => {
    k.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ N(
    "div",
    {
      className: [F.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !s && a ? m : void 0,
      onMouseLeave: !s && a ? h : void 0,
      onClick: !s && !a ? () => c((k) => !k) : void 0,
      onFocus: !s && a && !o ? m : void 0,
      onBlur: !s && a && !o ? h : void 0,
      onFocusCapture: !s && a && o ? m : void 0,
      onBlurCapture: !s && a && o ? h : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (k) => {
        n.current = k;
        const p = k?.querySelector("[data-tooltip-anchor]");
        f.setReference(p ?? k);
      },
      children: [
        ao(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ N(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ..._, visibility: u ? "visible" : "hidden" },
            className: [
              F.tooltip,
              F.tail,
              u && F.enter,
              e.variant === "centered" && F.centered,
              e.variant === "rich" && F.rich,
              e.variant === "action" && F.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": y,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ i("p", { className: F.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ i("p", { className: F.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ N(fe, { children: [
                /* @__PURE__ */ i("p", { className: F.title, children: e.title }),
                e.description && /* @__PURE__ */ i("p", { className: F.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ i("ul", { className: F.bulletList, children: e.bullets.map((k, p) => /* @__PURE__ */ N("li", { className: F.bulletItem, children: [
                  /* @__PURE__ */ i("span", { className: F.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ i("span", { className: F.bulletText, children: k })
                ] }, p)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function ao(e, t) {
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
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const vo = /* @__PURE__ */ b.forwardRef(bo);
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
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const Eo = /* @__PURE__ */ b.forwardRef(No);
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
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const So = /* @__PURE__ */ b.forwardRef(xo);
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
const pe = /* @__PURE__ */ b.forwardRef(Co), $o = "_clear_1qww1_3", jo = "_hidden_1qww1_22", Lo = "_wash_1qww1_28", Bo = "_panel_1qww1_33", Io = "_icon_1qww1_48", se = {
  clear: $o,
  hidden: jo,
  wash: Lo,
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
  className: a,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ i(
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
        o?.(), s?.(d);
      },
      children: /* @__PURE__ */ i(pe, { className: se.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Mo = "_field_1muwr_3", Do = "_input_1muwr_28", To = "_slot_1muwr_34", Fo = "_label_1muwr_35", Ao = "_labelled_1muwr_41", Ho = "_sizeMd_1muwr_45", Oo = "_sizeLg_1muwr_50", qo = "_insetEnd_1muwr_57", Wo = "_surfaceWash_1muwr_69", Po = "_surfacePanel_1muwr_73", Vo = "_inputUi_1muwr_114", zo = "_inputMono_1muwr_121", Zo = "_control_1muwr_161", Uo = "_floating_1muwr_182", A = {
  field: Mo,
  input: Do,
  slot: To,
  label: Fo,
  labelled: Ao,
  sizeMd: Ho,
  sizeLg: Oo,
  insetEnd: qo,
  surfaceWash: Wo,
  surfacePanel: Po,
  inputUi: Vo,
  inputMono: zo,
  control: Zo,
  floating: Uo
}, Xo = {
  wash: A.surfaceWash,
  panel: A.surfacePanel
}, Qa = me(function({
  size: t = "md",
  surface: n,
  valueFont: o = "ui",
  leading: r,
  trailing: s,
  clearable: a = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  className: d,
  id: m,
  type: h = "text",
  value: f,
  defaultValue: _,
  label: u,
  onInput: g,
  disabled: y,
  "aria-label": v,
  ...w
}, k) {
  const p = J(), $ = n ?? p, R = K(), M = m ?? (u ? R : void 0), ee = String(f ?? "").length > 0, [V, W] = L(
    () => String(_ ?? "").length > 0
  ), z = f !== void 0 ? ee : V, E = /* @__PURE__ */ i(
    "input",
    {
      ...w,
      ref: k,
      id: M,
      type: h,
      value: f,
      defaultValue: _,
      disabled: y,
      "aria-label": u ? void 0 : v,
      onInput: (j) => {
        f === void 0 && W(j.currentTarget.value.length > 0), g?.(j);
      },
      className: [A.input, o === "mono" ? A.inputMono : A.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ N(
    "span",
    {
      className: [
        A.field,
        t === "lg" ? A.sizeLg : A.sizeMd,
        Xo[$],
        u ? A.labelled : "",
        u && z ? A.floating : "",
        a && !y || s ? A.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ i("span", { className: A.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ N("span", { className: A.control, children: [
          E,
          /* @__PURE__ */ i("label", { className: A.label, htmlFor: M, children: u })
        ] }) : E,
        a && !y ? /* @__PURE__ */ i(Ro, { surface: $, label: l, hidden: !ee, onClear: c }) : null,
        s ? /* @__PURE__ */ i("span", { className: A.slot, "aria-hidden": !0, children: s }) : null
      ]
    }
  );
}), Ko = "_root_n9dgc_3", Yo = "_input_n9dgc_10", Go = "_surfaceWash_n9dgc_27", Qo = "_surfacePanel_n9dgc_31", Jo = "_count_n9dgc_70", ae = {
  root: Ko,
  input: Yo,
  surfaceWash: Go,
  surfacePanel: Qo,
  count: Jo
};
function Ja({
  surface: e,
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: s,
  "aria-describedby": a,
  ...l
}) {
  const c = J(), d = e ?? c, m = K(), h = o ?? m, f = K(), _ = String(s ?? "").length, u = t && r != null, g = [a, u ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ N("div", { className: [ae.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i(
      "textarea",
      {
        ...l,
        id: h,
        value: s,
        maxLength: r,
        "aria-describedby": g,
        className: [ae.input, d === "panel" ? ae.surfacePanel : ae.surfaceWash].join(" ")
      }
    ),
    u ? /* @__PURE__ */ N("p", { id: f, className: ae.count, children: [
      _,
      "/",
      r
    ] }) : null
  ] });
}
const er = "_root_dxxim_3", tr = "_rootFullWidth_dxxim_13", nr = "_key_dxxim_17", or = "_keyBackspace_dxxim_54", rr = "_backspaceIcon_dxxim_58", le = {
  root: er,
  rootFullWidth: tr,
  key: nr,
  keyBackspace: or,
  backspaceIcon: rr
}, ir = [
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
  const o = [le.root, n && le.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: o, role: "group", "aria-label": "Amount keypad", children: ir.map((r) => {
    const s = r === "backspace";
    return /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: [le.key, s && le.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": s ? "Delete" : r === "." ? "Decimal point" : r,
        children: s ? /* @__PURE__ */ i(fo, { className: le.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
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
function sr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function ar(e, t) {
  const n = sr(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const r = e.lastIndexOf(".");
  if (r !== -1)
    return o < r ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const s = e.split(",").length - 1, a = e.slice(o + 1).replace(/\D/g, "").length;
  return s === 1 && a !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function lr(e, t) {
  return ie(ar(e, t));
}
function cr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function dr(e, t) {
  return /^\d$/.test(t) ? ie(`${e}${t}`) : ie(e);
}
function ur(e) {
  return e ? e.includes(".") ? ie(e) : ie(`${e}.`) : "0.";
}
function fr(e) {
  return e ? ie(e.slice(0, -1)) : "";
}
function tl(e, t) {
  return t === "backspace" ? fr(e) : t === "." ? ur(e) : dr(e, t);
}
function _r(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const _t = "…", ze = 8, Ze = 4, Ue = 4, Xe = 4, Ke = 6, Ye = 6;
function mr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= ze + Ze + 3 ? null : { prefix: "", head: t.slice(0, ze), tail: t.slice(-Ze) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ue + Xe ? null : { prefix: "0x", head: n.slice(0, Ue), tail: n.slice(-Xe) };
  }
  return null;
}
function hr(e) {
  const t = mr(e);
  return t ? `${t.prefix}${t.head}${_t}${t.tail}` : e;
}
function pr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function nl(e) {
  const t = e.trim();
  return t.length <= Ke + Ye + 3 ? t : `${t.slice(0, Ke)}${_t}${t.slice(-Ye)}`;
}
const gr = 479, mt = `(max-width: ${gr}px)`;
function yr(e) {
  const t = window.matchMedia(mt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function br() {
  return window.matchMedia(mt).matches;
}
function vr() {
  return !1;
}
function wr() {
  return $e(yr, br, vr);
}
function kr(e = typeof window > "u" ? "" : window.location.search) {
  const t = wr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Nr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ol() {
  const [e, t] = L(!1), n = Se(() => {
    Nr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Se((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Er = "_root_18koq_3", xr = "_keypad_18koq_10", Sr = "_field_18koq_16", Cr = "_measure_18koq_31", $r = "_display_18koq_44", jr = "_input_18koq_45", Lr = "_fieldHasValue_18koq_70", Br = "_displayActive_18koq_74", Ir = "_displayError_18koq_79", Rr = "_inputInert_18koq_100", Mr = "_caret_18koq_104", Dr = "_caretError_18koq_123", Tr = "_describedBy_18koq_144", O = {
  root: Er,
  keypad: xr,
  field: Sr,
  measure: Cr,
  display: $r,
  input: jr,
  fieldHasValue: Lr,
  displayActive: Br,
  displayError: Ir,
  inputInert: Rr,
  caret: Mr,
  caretError: Dr,
  describedBy: Tr
};
function Fr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ge = 2, Ar = 2;
function Hr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), s = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -s;
  if (!n) {
    const h = e.value.slice(t) || "0", f = l.measureText(h);
    return c - f.actualBoundingBoxLeft - Ge - Ar;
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
const rl = me(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: s = "auto",
  focusOnOpen: a = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, h) {
  const f = kr(), u = (s === "auto" ? f : s) === "keypad", g = K(), y = C(null), v = C(null), w = C(null), [k, p] = L(!1), [$, R] = L(0), [M, ee] = L(null), V = cr(t), W = _r(t), z = !!r, E = Se(
    (x) => {
      y.current = x, Qe(h, x), Qe(l, x);
    },
    [h, l]
  ), j = C(!1);
  B(() => {
    if (j.current) return;
    if (!a || u) {
      j.current = !0;
      return;
    }
    const x = window.setTimeout(() => {
      j.current = !0;
      const D = y.current;
      D?.focus({ preventScroll: !0 }), D && document.activeElement === D && p(!0);
    }, 0);
    return () => window.clearTimeout(x);
  }, [a, u]);
  const H = Se(() => {
    const x = y.current;
    if (!x) return;
    const D = Hr(x);
    R((T) => Math.abs(T - D) < 0.5 ? T : D);
  }, []);
  return B(() => {
    if (!k) return;
    const x = () => {
      document.activeElement === y.current && H();
    };
    return document.addEventListener("selectionchange", x), () => document.removeEventListener("selectionchange", x);
  }, [k, H]), _e(() => {
    k && H();
  }, [k, V, M, H]), _e(() => {
    const x = v.current, D = w.current;
    if (!x || !D) return;
    const T = () => {
      const be = getComputedStyle(x), $t = (parseFloat(be.paddingLeft) || 0) + (parseFloat(be.paddingRight) || 0), jt = x.clientWidth - $t, Lt = Number(be.getPropertyValue("--semantic-component-amount-font-size")) || Number(be.getPropertyValue("--primitives-fontSize-4xl")), qe = Fr(D.scrollWidth, jt, Lt);
      ee((We) => We === qe ? We : qe);
    };
    T();
    const ye = new ResizeObserver(T);
    return ye.observe(x), () => ye.disconnect();
  }, [V]), /* @__PURE__ */ N(
    "div",
    {
      ref: v,
      className: [O.root, u ? O.keypad : "", c ? ct.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ N(
          "span",
          {
            className: [O.field, W ? O.fieldHasValue : ""].filter(Boolean).join(" "),
            style: M === null ? void 0 : { "--amount-font-size": String(M) },
            children: [
              /* @__PURE__ */ i("span", { ref: w, className: O.measure, "aria-hidden": !0, children: V || "0" }),
              /* @__PURE__ */ i(
                "span",
                {
                  className: [O.display, W ? O.displayActive : "", z ? O.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: W ? V : "0"
                }
              ),
              /* @__PURE__ */ i(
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
                  value: V,
                  onChange: (x) => n(lr(x.target.value, V)),
                  "aria-label": o,
                  "aria-invalid": z || void 0,
                  "aria-describedby": z ? g : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    p(!0), H();
                  },
                  onBlur: () => p(!1)
                }
              ),
              k && !u ? /* @__PURE__ */ i(
                "span",
                {
                  className: [O.caret, z ? O.caretError : ""].filter(Boolean).join(" "),
                  style: { left: $ },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        z ? /* @__PURE__ */ i("span", { id: g, className: O.describedBy, children: r }) : null
      ]
    }
  );
}), Or = "_container_1w8ub_3", qr = "_headerRow_1w8ub_10", Wr = "_stepName_1w8ub_16", Pr = "_stepCount_1w8ub_25", Vr = "_progressBar_1w8ub_34", zr = "_segment_1w8ub_40", Zr = "_active_1w8ub_47", Ur = "_error_1w8ub_51", Xr = "_confirmed_1w8ub_55", U = {
  container: Or,
  headerRow: qr,
  stepName: Wr,
  stepCount: Pr,
  progressBar: Vr,
  segment: zr,
  active: Zr,
  error: Ur,
  confirmed: Xr
};
function Kr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const s = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ N("div", { className: U.container, children: [
    /* @__PURE__ */ N("div", { className: U.headerRow, children: [
      /* @__PURE__ */ i("span", { className: U.stepName, children: s }),
      r ? null : /* @__PURE__ */ i("span", { className: U.stepCount, children: a })
    ] }),
    /* @__PURE__ */ i("div", { className: U.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        U.segment,
        n === "confirmed" && U.confirmed,
        n === "error" && d && U.error,
        n === "default" && d && U.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ i("div", { className: m }, c);
    }) })
  ] });
}
const Yr = "_srOnly_1kuax_3", Gr = {
  srOnly: Yr
}, Qr = 220, Jr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, ei = "_shell_fyeea_3", ti = "_shellSimple_fyeea_20", ni = "_shellImmersive_fyeea_29", oi = "_headerImmersive_fyeea_34", ri = "_headerSideSlot_fyeea_42", ii = "_back_fyeea_43", si = "_headerCenter_fyeea_44", ai = "_close_fyeea_48", li = "_contentImmersive_fyeea_54", ci = "_contentExit_fyeea_60", di = "_stepBodyEnter_fyeea_67", ui = "_actionRowEnter_fyeea_68", fi = "_headerExit_fyeea_74", _i = "_header_fyeea_34", mi = "_headerSimple_fyeea_116", hi = "_headerTitle_fyeea_138", pi = "_backIcon_fyeea_186", gi = "_headerNoSteps_fyeea_232", yi = "_logoSlot_fyeea_236", bi = "_logo_fyeea_236", vi = "_stepsWrap_fyeea_247", wi = "_content_fyeea_54", ki = "_contentSimple_fyeea_263", Ni = "_stepShell_fyeea_282", Ei = "_stepShellFollowup_fyeea_290", xi = "_stepShellExit_fyeea_294", S = {
  shell: ei,
  shellSimple: ti,
  shellImmersive: ni,
  headerImmersive: oi,
  headerSideSlot: ri,
  back: ii,
  headerCenter: si,
  close: ai,
  contentImmersive: li,
  contentExit: ci,
  stepBodyEnter: di,
  actionRowEnter: ui,
  headerExit: fi,
  header: _i,
  headerSimple: mi,
  headerTitle: hi,
  backIcon: pi,
  headerNoSteps: gi,
  logoSlot: yi,
  logo: bi,
  stepsWrap: vi,
  content: wi,
  contentSimple: ki,
  stepShell: Ni,
  stepShellFollowup: Ei,
  stepShellExit: xi
}, il = S.actionRowEnter, sl = S.stepBodyEnter;
function Si({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: r = !1,
  hideSteps: s = !1,
  chrome: a = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: h,
  closeButtonRef: f,
  children: _
}) {
  const u = C(null), g = f ?? u, y = a === "simple", v = l === "immersive", w = [
    S.header,
    (s || y) && S.headerNoSteps,
    y && S.headerSimple,
    v && S.headerImmersive,
    m && S.headerExit
  ].filter(Boolean).join(" "), k = [
    S.shell,
    y && S.shellSimple,
    v && S.shellImmersive
  ].filter(Boolean).join(" "), p = [
    S.content,
    y && S.contentSimple,
    v && S.contentImmersive,
    m && S.contentExit
  ].filter(Boolean).join(" "), $ = /* @__PURE__ */ i(
    he,
    {
      ref: g,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? S.close : void 0,
      icon: /* @__PURE__ */ i(pe, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ N("div", { className: k, style: m ? Jr : void 0, children: [
    /* @__PURE__ */ i("header", { className: w, children: y ? /* @__PURE__ */ N(fe, { children: [
      d ? /* @__PURE__ */ i("button", { type: "button", className: S.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ i(co, { className: S.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ i("span", { className: S.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ i("div", { className: S.headerCenter, children: c }) : /* @__PURE__ */ i("h1", { className: v ? Gr.srOnly : S.headerTitle, children: o }),
      $
    ] }) : /* @__PURE__ */ N(fe, { children: [
      /* @__PURE__ */ i("div", { className: S.logoSlot, children: /* @__PURE__ */ i(qn, { variant: "mark", tone: "auto", className: S.logo }) }),
      s ? null : /* @__PURE__ */ i("div", { className: S.stepsWrap, children: /* @__PURE__ */ i(
        Kr,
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
    /* @__PURE__ */ i("div", { className: p, children: _ })
  ] });
}
function Ci() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function $i({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), s = C(e), a = C("idle"), l = C(null), [c, d] = L(e), [m, h] = L(t), [f, _] = L("idle"), [u, g] = L(!1);
  function y(w) {
    r.current = w, s.current = w, a.current = "idle", d(w), h(o.current), _("idle");
  }
  _e(() => {
    if (n || Ci()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && g(!0), y(e);
      return;
    }
    e !== r.current && (s.current = e, a.current !== "exit" && (a.current = "exit", _("exit"), l.current = window.setTimeout(() => {
      l.current = null, g(!0), y(s.current);
    }, Qr)));
  }, [e, n]), _e(() => {
    f === "idle" && e === c && h(t);
  }, [t, f, e, c]), B(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const v = [
    S.stepShell,
    f === "exit" ? S.stepShellExit : "",
    u && f !== "exit" ? S.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "div",
    {
      className: v,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: m
    }
  );
}
let ue = 0, xe = null;
function ji() {
  if (ue += 1, ue > 1) return;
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
function Li() {
  if (ue = Math.max(0, ue - 1), ue > 0 || xe === null) return;
  const { body: e, documentElement: t } = document, n = xe;
  xe = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Le(e) {
  B(() => {
    if (e)
      return ji(), Li;
  }, [e]);
}
const re = [];
let Ce = !1;
function ht(e) {
  if (e.key !== "Escape") return;
  const t = re[re.length - 1];
  t && (e.preventDefault(), t());
}
function Bi() {
  Ce || (Ce = !0, document.addEventListener("keydown", ht));
}
function Ii() {
  re.length === 0 && Ce && (document.removeEventListener("keydown", ht), Ce = !1);
}
function Be(e, t = !0) {
  const n = C(e);
  n.current = e, B(() => {
    if (!t) return;
    const o = () => n.current();
    return re.push(o), Bi(), () => {
      const r = re.indexOf(o);
      r >= 0 && re.splice(r, 1), Ii();
    };
  }, [t]);
}
const Ri = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Mi(e) {
  return Array.from(e.querySelectorAll(Ri)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Ie(e, t = !0) {
  B(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const s = Mi(e.current);
      if (s.length === 0) {
        r.preventDefault();
        return;
      }
      const a = s[0], l = s[s.length - 1], c = document.activeElement, d = c === e.current;
      if (r.shiftKey) {
        (d || c === a || !e.current.contains(c)) && (r.preventDefault(), l?.focus());
        return;
      }
      (d || c === l) && (r.preventDefault(), a?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
const Q = [];
let Di = 0, He = 0;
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
  const e = ++Di;
  return Q.push(e), He = Q.length, gt(), e;
}
function bt(e) {
  const t = Q.indexOf(e);
  t >= 0 && Q.splice(t, 1), He = Q.length, gt();
}
function Ti() {
  return Q[Q.length - 1] ?? 0;
}
function al() {
  const e = yt();
  return () => bt(e);
}
function Fi(e) {
  const t = $e(pt, Ti, () => 0), [n, o] = L(0);
  return B(() => {
    if (!e) return;
    const r = yt();
    return o(r), () => {
      bt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function Oe() {
  return $e(pt, Je, Je);
}
function Re(e) {
  const t = C(null);
  B(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ai = "_overlay_16axk_3", Hi = "_overlaySkipEnter_16axk_25", Oi = "_overlayExiting_16axk_30", qi = "_dialog_16axk_43", ve = {
  overlay: Ai,
  overlaySkipEnter: Hi,
  overlayExiting: Oi,
  dialog: qi
};
function Wi({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: s
}) {
  const a = C(null), l = Oe(), c = l === 0;
  Le(!0), Re(!0), Be(n, !t), Ie(a, c && !t), B(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    ve.overlay,
    r && ve.overlaySkipEnter,
    t && ve.overlayExiting
  ].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ i("div", { className: d, children: /* @__PURE__ */ i(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: ve.dialog,
        tabIndex: -1,
        children: s
      }
    ) }),
    document.body
  );
}
const Pi = "_root_r2z1w_4", Vi = "_slot_r2z1w_11", zi = "_rootStack_r2z1w_18", we = {
  root: Pi,
  slot: Vi,
  rootStack: zi
};
function ke({ action: e, fallback: t }) {
  return /* @__PURE__ */ i(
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
function ll({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [we.root, o === "stack" && we.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ N("footer", { className: r, children: [
    /* @__PURE__ */ i(ke, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ i(ke, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ N("footer", { className: r, children: [
    t ? /* @__PURE__ */ i("div", { className: we.slot, children: /* @__PURE__ */ i(ke, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ i("div", { className: we.slot, children: /* @__PURE__ */ i(ke, { action: e, fallback: "primary" }) })
  ] });
}
const Zi = "_stepColumn_1wf9x_4", Ui = "_stepColumnFill_1wf9x_13", et = {
  stepColumn: Zi,
  stepColumnFill: Ui
};
function cl({
  open: e,
  onClose: t,
  title: n,
  steps: o,
  currentStep: r,
  status: s = "default",
  hideSteps: a = !1,
  exiting: l = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: m,
  onBack: h,
  fill: f = !1,
  children: _
}) {
  if (!e && !l) return null;
  const u = [et.stepColumn, f && et.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(Wi, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ i(
    Si,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: s,
      hideSteps: a,
      exiting: l,
      chrome: d,
      headerCenter: m,
      onBack: h,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ i($i, { stepKey: c, skipExit: l, children: /* @__PURE__ */ i("div", { className: u, children: _ }) }) : /* @__PURE__ */ i("div", { className: u, children: _ })
    }
  ) });
}
const Xi = "_scrim_uial2_3", Ki = "_scrimExit_uial2_13", Yi = "_panel_uial2_17", Gi = "_panelExit_uial2_34", Qi = "_header_uial2_38", Ji = "_title_uial2_50", es = "_body_uial2_64", Y = {
  scrim: Xi,
  scrimExit: Ki,
  panel: Yi,
  panelExit: Gi,
  header: Qi,
  title: Ji,
  body: es
}, tt = 240;
function ts() {
  return typeof window > "u" ? tt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : tt;
}
function dl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: s,
  bodyClassName: a,
  children: l
}) {
  const c = K(), d = C(null), [m, h] = L(e), [f, _] = L(!1), u = Oe(), g = u === 0;
  if (Le(e || f), Re(m), Be(t, m && !f), Ie(d, m && g), B(() => {
    if (e) {
      h(!0), _(!1);
      return;
    }
    if (!m) return;
    const v = ts();
    if (v === 0) {
      h(!1), _(!1);
      return;
    }
    _(!0);
    const w = window.setTimeout(() => {
      h(!1), _(!1);
    }, v);
    return () => window.clearTimeout(w);
  }, [e, m]), B(() => {
    !m || f || !e || !g || d.current?.focus({ preventScroll: !0 });
  }, [m, f, e, g]), !m) return null;
  const y = [Y.panel, r, f && Y.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ i(Ae, { value: "panel", children: /* @__PURE__ */ i(
      "div",
      {
        className: [Y.scrim, f && Y.scrimExit].filter(Boolean).join(" "),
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
            onClick: (v) => v.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ N("div", { className: [Y.header, s].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ i("h2", { id: c, className: Y.title, children: n }),
                /* @__PURE__ */ i(
                  he,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ i(pe, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                )
              ] }) : null,
              /* @__PURE__ */ i("div", { className: [Y.body, a].filter(Boolean).join(" "), children: l })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const ns = "_scrim_1vfbl_3", os = "_scrimExit_1vfbl_17", rs = "_sheet_1vfbl_21", is = "_sheetExit_1vfbl_42", ss = "_handleRow_1vfbl_46", as = "_handle_1vfbl_46", ls = "_header_1vfbl_60", cs = "_title_1vfbl_70", ds = "_body_1vfbl_84", X = {
  scrim: ns,
  scrimExit: os,
  sheet: rs,
  sheetExit: is,
  handleRow: ss,
  handle: as,
  header: ls,
  title: cs,
  body: ds
}, nt = 320;
function us() {
  return typeof window > "u" ? nt : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : nt;
}
function ul({
  open: e,
  onClose: t,
  onExited: n,
  title: o,
  ariaLabel: r,
  showClose: s = !0,
  sheetClassName: a,
  headerClassName: l,
  bodyClassName: c,
  children: d
}) {
  const m = K(), h = C(null), [f, _] = L(e), [u, g] = L(!1), y = C(n);
  y.current = n;
  const v = Oe(), w = v === 0;
  if (Le(e || u), Re(f), Be(t, f && !u), Ie(h, f && w), B(() => {
    if (e) {
      _(!0), g(!1);
      return;
    }
    if (!f) return;
    const p = us();
    if (p === 0) {
      _(!1), g(!1), y.current?.();
      return;
    }
    g(!0);
    const $ = window.setTimeout(() => {
      _(!1), g(!1), y.current?.();
    }, p);
    return () => window.clearTimeout($);
  }, [e, f]), B(() => {
    !f || u || !e || !w || h.current?.focus({ preventScroll: !0 });
  }, [f, u, e, w]), !f) return null;
  const k = [X.sheet, a, u && X.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ i(Ae, { value: "panel", children: /* @__PURE__ */ i(
      "div",
      {
        className: [X.scrim, u && X.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ N(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": o ? m : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": v > 0 ? !0 : void 0,
            className: k,
            tabIndex: -1,
            ref: h,
            onClick: (p) => p.stopPropagation(),
            children: [
              /* @__PURE__ */ i("div", { className: X.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ i("span", { className: X.handle }) }),
              o ? /* @__PURE__ */ N("div", { className: [X.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ i("h2", { id: m, className: X.title, children: o }),
                s ? /* @__PURE__ */ i(
                  he,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ i(pe, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }) : null,
              /* @__PURE__ */ i("div", { className: [X.body, c].filter(Boolean).join(" "), children: d })
            ]
          }
        )
      }
    ) }),
    document.body
  );
}
const fs = "_surface_137qj_1", _s = "_pass_137qj_13", ms = "_hero_137qj_20", hs = "_featured_137qj_25", ps = "_subtle_137qj_30", gs = "_item_137qj_35", ys = "_subtlePanel_137qj_40", bs = "_itemPanel_137qj_44", ce = {
  surface: fs,
  pass: _s,
  hero: ms,
  featured: hs,
  subtle: ps,
  item: gs,
  subtlePanel: ys,
  itemPanel: bs
};
function vt({
  level: e,
  surface: t,
  as: n = "div",
  className: o,
  children: r,
  ...s
}) {
  const a = J(), c = (t ?? (e === "subtle" || e === "item" ? a : "wash")) === "panel", d = [
    ce.surface,
    ce[e],
    c && e === "subtle" && ce.subtlePanel,
    c && e === "item" && ce.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(n, { className: d, ...s, children: /* @__PURE__ */ i("span", { className: ce.pass, children: r }) });
}
const vs = "_row_at4c5_4", ws = "_interactive_at4c5_24", ks = "_copy_at4c5_28", Ns = "_title_at4c5_36", Es = "_subtitle_at4c5_37", xs = "_trailing_at4c5_59", Ss = "_wash_at4c5_65", Cs = "_panel_at4c5_69", G = {
  row: vs,
  interactive: ws,
  copy: ks,
  title: Ns,
  subtitle: Es,
  trailing: xs,
  wash: Ss,
  panel: Cs
};
function fl({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  surface: r,
  onClick: s,
  href: a,
  id: l,
  style: c,
  "aria-label": d,
  className: m
}) {
  const h = J(), f = r ?? h, _ = a != null || s != null, u = [G.row, _ && G.interactive, G[f], m].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    vt,
    {
      as: a != null ? "a" : _ ? "button" : "div",
      level: "subtle",
      surface: f,
      id: l,
      style: c,
      className: u,
      href: a,
      "aria-label": d,
      type: a == null && _ ? "button" : void 0,
      onClick: s,
      children: [
        e,
        /* @__PURE__ */ N("span", { className: G.copy, children: [
          /* @__PURE__ */ i("span", { className: G.title, children: t }),
          n != null ? /* @__PURE__ */ i("span", { className: G.subtitle, children: n }) : null
        ] }),
        o != null ? /* @__PURE__ */ i("span", { className: G.trailing, children: o }) : null
      ]
    }
  );
}
const $s = "_overlay_12lq0_4", js = "_dialog_12lq0_16", Ls = "_header_12lq0_28", Bs = "_title_12lq0_37", Is = "_body_12lq0_48", Rs = "_footer_12lq0_56", ne = {
  overlay: $s,
  dialog: js,
  header: Ls,
  title: Bs,
  body: Is,
  footer: Rs
};
function _l({
  open: e,
  onClose: t,
  title: n,
  dismissible: o = !0,
  children: r,
  footer: s
}) {
  const a = K(), l = C(null), c = Fi(e);
  return Le(e), Re(e), Be(o ? t : () => {
  }, e && c), Ie(l, e && c), B(() => {
    !e || !c || l.current?.focus({ preventScroll: !0 });
  }, [e, c]), e ? je(
    /* @__PURE__ */ i(Ae, { value: "panel", children: /* @__PURE__ */ i(
      "div",
      {
        className: ne.overlay,
        role: "presentation",
        onClick: o ? t : void 0,
        children: /* @__PURE__ */ N(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": a,
            className: ne.dialog,
            tabIndex: -1,
            ref: l,
            onClick: (d) => d.stopPropagation(),
            children: [
              /* @__PURE__ */ N("div", { className: ne.header, children: [
                /* @__PURE__ */ i("h2", { id: a, className: ne.title, children: n }),
                o ? /* @__PURE__ */ i(
                  he,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ i(pe, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ i("div", { className: ne.body, children: r }),
              s != null ? /* @__PURE__ */ i("div", { className: ne.footer, children: s }) : null
            ]
          }
        )
      }
    ) }),
    document.body
  ) : null;
}
const Ms = "_notice_1kjg4_1", Ds = "_icon_1kjg4_13", Ts = "_info_1kjg4_25", Fs = "_warning_1kjg4_29", As = "_error_1kjg4_33", Hs = "_copy_1kjg4_37", Os = "_title_1kjg4_46", qs = "_action_1kjg4_50", oe = {
  notice: Ms,
  icon: Ds,
  info: Ts,
  warning: Fs,
  error: As,
  copy: Hs,
  title: Os,
  action: qs
}, Ws = {
  info: ko,
  warning: vo,
  error: yo
};
function ml({ tone: e, title: t, body: n, action: o, className: r }) {
  const s = Ws[e], a = e === "error", l = [oe.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ N(
    vt,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ i("span", { className: [oe.icon, oe[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ i(s, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ N("span", { className: oe.copy, children: [
          t ? /* @__PURE__ */ i(Te, { as: "span", variant: "ui-body-sm", className: oe.title, children: t }) : null,
          /* @__PURE__ */ i(Te, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ i("span", { className: oe.action, children: o }) : null
      ]
    }
  );
}
function hl({ address: e, className: t }) {
  const n = hr(e);
  return /* @__PURE__ */ i(Te, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const Ps = "_root_10lop_1", Vs = "_group_10lop_15", ot = {
  root: Ps,
  group: Vs
};
function pl({ value: e, className: t }) {
  const n = [ot.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: n, children: pr(e).map((o, r) => /* @__PURE__ */ i("span", { className: ot.group, children: o }, r)) });
}
const zs = "_copy_in4cf_1", Zs = "_icon_in4cf_25", Us = "_copied_in4cf_30", Ne = {
  copy: zs,
  icon: Zs,
  copied: Us
}, Xs = 2e3;
function gl({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, s] = L(!1), a = C(null);
  B(() => () => {
    a.current && clearTimeout(a.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Xs);
  }
  const c = [Ne.copy, r && Ne.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ i(mo, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ i(po, { className: Ne.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ge = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, Ks = ge["balance-roll-start"], Ys = ge["balance-roll"], wt = ge["balance-stagger"], rt = ge["balance-fold"], Gs = ge["balance-settle"];
function Qs() {
  return Ks;
}
function kt() {
  return Ys;
}
const Js = "_root_1ps7r_3", ea = "_digitColumn_1ps7r_13", ta = "_digitTrack_1ps7r_21", na = "_digitTrackRoll_1ps7r_28", oa = "_digitHidden_1ps7r_37", ra = "_digitVisible_1ps7r_41", ia = "_digitCell_1ps7r_46", sa = "_separator_1ps7r_53", aa = "_separatorVisible_1ps7r_61", la = "_paddingFold_1ps7r_70", ca = "_collapsed_1ps7r_75", q = {
  root: Js,
  digitColumn: ea,
  digitTrack: ta,
  digitTrackRoll: na,
  digitHidden: oa,
  digitVisible: ra,
  digitCell: ia,
  separator: sa,
  separatorVisible: aa,
  paddingFold: la,
  collapsed: ca
}, Nt = 1;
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
function st(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((s) => Number(s)),
    fracDigits: r.split("").map((s) => Number(s))
  };
}
function at(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Et(e, t, n) {
  if (t !== "fromValue" || !n)
    return it(e).map((u, g, y) => {
      const v = y.slice(0, g).filter((w) => w.type === "digit").length;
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
  const o = st(n), r = st(e), s = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, g) => u < s ? u >= s - g.int : u - s < g.frac;
  for (; o.intDigits.length < s; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < s; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${at(r.intDigits)}.${"0".repeat(a)}` : at(r.intDigits), h = [...o.intDigits, ...o.fracDigits], f = [...r.intDigits, ...r.fracDigits];
  let _ = 0;
  return it(m).map((u) => {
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
    const g = {
      type: "digit",
      key: u.key,
      digitIndex: _,
      fromDigit: h[_] ?? 0,
      toDigit: f[_] ?? 0,
      inFrom: d(_, l),
      inTo: d(_, c)
    };
    return _ += 1, g;
  });
}
function da(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, s = t && !r, a = Math.max(0, n - rt + e.digitIndex * o);
  return {
    className: [q.paddingFold, !r && q.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${rt}ms`,
      transitionDelay: s ? `${a}ms` : void 0
    }
  };
}
function xt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Gs;
}
function yl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = kt(),
  digitStaggerMs: r = wt
} = {}) {
  const s = Et(e, t, n).filter((a) => a.type === "digit");
  return xt(s.length, o, r);
}
function ua(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + Nt * 10 + n;
}
function fa() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function _a({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: s,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = ua(e, t), m = o ? d : c, h = o && d !== c;
  return /* @__PURE__ */ i(
    "span",
    {
      className: [q.digitColumn, r ? q.digitVisible : q.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ i(
        "span",
        {
          className: h ? `${q.digitTrack} ${q.digitTrackRoll}` : q.digitTrack,
          style: {
            "--digit-offset": m,
            transitionDuration: h ? `${s}ms` : void 0,
            transitionDelay: h ? `${n * a}ms` : void 0
          },
          children: Array.from({ length: (Nt + 2) * 10 }, (f, _) => /* @__PURE__ */ i("span", { className: q.digitCell, children: _ % 10 }, _))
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
  rollStartMs: a = Qs(),
  rollDurationMs: l = kt(),
  digitStaggerMs: c = wt,
  onRollEnd: d
}) {
  const m = fa(), h = n && !m, [f, _] = L(!h || o === "fromValue"), [u, g] = L(!1), y = lt(
    () => Et(e, o, r),
    [e, o, r]
  );
  B(() => {
    if (!h) {
      _(!0), g(!1);
      return;
    }
    if (o === "fromValue") {
      _(!0), g(!1);
      let R = 0;
      const M = window.requestAnimationFrame(() => {
        R = window.requestAnimationFrame(() => g(!0));
      });
      return () => {
        window.cancelAnimationFrame(M), window.cancelAnimationFrame(R);
      };
    }
    _(!1), g(!1);
    const p = s === 0 ? a : 0, $ = window.setTimeout(() => {
      _(!0), g(!0);
    }, p);
    return () => window.clearTimeout($);
  }, [h, o, a, s, e, r]);
  const v = C(d);
  B(() => {
    v.current = d;
  });
  const w = y.filter((p) => p.type === "digit").length;
  B(() => {
    if (!h) {
      v.current?.();
      return;
    }
    if (!u) return;
    const p = window.setTimeout(
      () => v.current?.(),
      xt(w, l, c)
    );
    return () => window.clearTimeout(p);
  }, [h, u, l, c, w]);
  const k = [q.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ i("span", { className: k, "aria-label": e, children: y.map((p) => {
    const $ = da(p, u, l, c);
    return p.type === "digit" ? /* @__PURE__ */ i(
      _a,
      {
        fromDigit: p.fromDigit,
        toDigit: p.toDigit,
        digitIndex: p.digitIndex,
        animating: u,
        visible: f,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: $
      },
      p.key
    ) : /* @__PURE__ */ i(
      "span",
      {
        className: [q.separator, f && q.separatorVisible, $?.className].filter(Boolean).join(" "),
        style: $?.style,
        "aria-hidden": !0,
        children: p.char
      },
      p.key
    );
  }) }) : /* @__PURE__ */ i("span", { className: k, "aria-label": e, children: e });
}
const ma = "_glyph_8bioo_1", ha = {
  glyph: ma
};
function vl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ i(
    he,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ i("span", { className: ha.glyph, children: n ? /* @__PURE__ */ i(So, { strokeWidth: 1.5 }) : /* @__PURE__ */ i(Eo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const St = me(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? de("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : de(Dt, null, n);
    const s = o.className ? `web3icons ${o.className}` : "web3icons";
    return de(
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
const pa = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = me(
    ({ variant: s = o, fallback: a, ...l }, c) => {
      const d = t[s];
      return d ? de(
        St,
        { fallback: a, ...l, ref: c },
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
    const [o, r, s] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = s ? Ct(s) : void 0;
    return de(o, c, d);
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
}, ya = pa("TokenUSDC", ga), ba = "_badge_qlmjk_1", va = "_md_qlmjk_10", wa = "_sm_qlmjk_15", ka = "_icon_qlmjk_20", Ee = {
  badge: ba,
  md: va,
  sm: wa,
  icon: ka
};
function wl({ size: e = "md", className: t }) {
  const n = [Ee.badge, e === "sm" ? Ee.sm : Ee.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ i(ya, { variant: "branded", className: Ee.icon }) });
}
const Na = "_tag_8jmbz_1", Ea = "_dot_8jmbz_18", xa = "_active_8jmbz_25", Sa = "_warning_8jmbz_26", Ca = "_error_8jmbz_27", $a = "_neutral_8jmbz_28", ja = "_lavender_8jmbz_29", De = {
  tag: Na,
  dot: Ea,
  active: xa,
  warning: Sa,
  error: Ca,
  neutral: $a,
  lavender: ja
};
function kl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ N("span", { className: [De.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ i("span", { className: [De.dot, De[t]].join(" ") }),
    e
  ] });
}
const La = "_track_bi6mj_1", Ba = "_trackWash_bi6mj_11", Ia = "_trackPanel_bi6mj_15", Ra = "_trackFit_bi6mj_19", Ma = "_trackFill_bi6mj_24", Da = "_trackScroll_bi6mj_28", Ta = "_scroller_bi6mj_34", Fa = "_scrollerFadeEnd_bi6mj_45", Aa = "_scrollerFadeStart_bi6mj_46", Ha = "_scrollerFadeBoth_bi6mj_47", Oa = "_scrollRow_bi6mj_105", qa = "_indicator_bi6mj_112", Wa = "_indicatorScroll_bi6mj_124", Pa = "_tab_bi6mj_140", Va = "_tabScroll_bi6mj_160", za = "_tabSm_bi6mj_165", Za = "_tabMd_bi6mj_175", I = {
  track: La,
  trackWash: Ba,
  trackPanel: Ia,
  trackFit: Ra,
  trackFill: Ma,
  trackScroll: Da,
  scroller: Ta,
  scrollerFadeEnd: Fa,
  scrollerFadeStart: Aa,
  scrollerFadeBoth: Ha,
  scrollRow: Oa,
  indicator: qa,
  indicatorScroll: Wa,
  tab: Pa,
  tabScroll: Va,
  tabSm: za,
  tabMd: Za
};
function Nl({
  options: e,
  value: t,
  onChange: n,
  size: o = "md",
  width: r = "fit",
  layout: s = "equal",
  surface: a,
  panelIdPrefix: l,
  "aria-label": c,
  className: d
}) {
  const m = J(), h = a ?? m, f = C(null), _ = C(null), u = C(null), g = C([]), [y, v] = L({ left: 0, width: 0 }), [w, k] = L({ start: !1, end: !1 }), p = Math.max(
    0,
    e.findIndex((E) => E.id === t)
  ), $ = Math.max(e.length, 1), R = s === "scroll";
  _e(() => {
    if (!R) return;
    function E() {
      const T = g.current[p];
      T && v({ left: T.offsetLeft, width: T.offsetWidth });
    }
    function j() {
      const T = _.current;
      if (!T) return;
      const ye = T.scrollWidth - T.clientWidth;
      k({
        start: T.scrollLeft > 1,
        end: ye - T.scrollLeft > 1
      });
    }
    E(), j();
    const H = u.current, x = _.current;
    if (!H || !x || typeof ResizeObserver > "u") return;
    const D = new ResizeObserver(() => {
      E(), j();
    });
    return D.observe(H), D.observe(x), x.addEventListener("scroll", j, { passive: !0 }), () => {
      D.disconnect(), x.removeEventListener("scroll", j);
    };
  }, [R, e, p, o]), B(() => {
    const E = f.current, j = g.current[p];
    !E || !j || E.contains(document.activeElement) && (j.focus(), R && j.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [R, p]);
  function M(E) {
    const j = e[E];
    j && n(j.id);
  }
  function ee(E) {
    if (e.length !== 0) {
      if (E.key === "ArrowRight" || E.key === "ArrowDown") {
        E.preventDefault(), M((p + 1) % e.length);
        return;
      }
      if (E.key === "ArrowLeft" || E.key === "ArrowUp") {
        E.preventDefault(), M((p - 1 + e.length) % e.length);
        return;
      }
      if (E.key === "Home") {
        E.preventDefault(), M(0);
        return;
      }
      E.key === "End" && (E.preventDefault(), M(e.length - 1));
    }
  }
  const V = [
    I.track,
    h === "panel" ? I.trackPanel : I.trackWash,
    R ? I.trackScroll : r === "fill" ? I.trackFill : I.trackFit,
    d
  ].filter(Boolean).join(" "), W = l != null && l !== "", z = e.map((E, j) => {
    const H = E.id === t, x = W ? `${l}-${E.id}` : void 0;
    return /* @__PURE__ */ i(
      "button",
      {
        ref: (D) => {
          g.current[j] = D;
        },
        type: "button",
        role: W ? "tab" : "radio",
        id: x ? `${x}-tab` : void 0,
        "data-selected": H ? "true" : void 0,
        "aria-selected": W ? H : void 0,
        "aria-checked": W ? void 0 : H,
        "aria-controls": x,
        tabIndex: H ? 0 : -1,
        className: [
          I.tab,
          o === "sm" ? I.tabSm : I.tabMd,
          R && I.tabScroll
        ].filter(Boolean).join(" "),
        onClick: () => n(E.id),
        children: E.label
      },
      E.id
    );
  });
  return /* @__PURE__ */ i(
    "div",
    {
      ref: f,
      className: V,
      role: W ? "tablist" : "radiogroup",
      "aria-label": c,
      onKeyDown: ee,
      style: { "--segment-count": $ },
      children: R ? /* @__PURE__ */ i(
        "div",
        {
          ref: _,
          className: [
            I.scroller,
            w.start && w.end && I.scrollerFadeBoth,
            w.start && !w.end && I.scrollerFadeStart,
            !w.start && w.end && I.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ N("div", { ref: u, className: I.scrollRow, children: [
            /* @__PURE__ */ i(
              "span",
              {
                className: [I.indicator, I.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${y.left}px)`,
                  width: y.width
                },
                "aria-hidden": !0
              }
            ),
            z
          ] })
        }
      ) : /* @__PURE__ */ N(fe, { children: [
        /* @__PURE__ */ i(
          "span",
          {
            className: I.indicator,
            style: { transform: `translateX(${p * 100}%)` },
            "aria-hidden": !0
          }
        ),
        z
      ] })
    }
  );
}
const El = ct.shake;
export {
  hl as Address,
  pl as AddressGroups,
  rl as AmountInput,
  qn as ArmadaLogo,
  nt as BOTTOM_SHEET_EXIT_MS,
  ul as BottomSheet,
  _n as Button,
  Ro as ClearButton,
  gl as CopyButton,
  _l as Dialog,
  ll as FlowFooter,
  Wi as FlowModalOverlay,
  cl as FlowShell,
  he as IconButton,
  fl as ListRow,
  gr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  mt as MOBILE_LAYOUT_QUERY,
  Si as ModalShell,
  $i as ModalStepSwitch,
  ml as Notice,
  el as NumericKeypad,
  bl as RollingBalanceValue,
  tt as SIDE_PANEL_EXIT_MS,
  Nl as SegmentedControl,
  dl as SidePanel,
  dt as Spinner,
  Kr as Steps,
  vt as Surface,
  ut as SurfaceContext,
  Ae as SurfaceProvider,
  kl as Tag,
  Te as Text,
  Ja as TextArea,
  Qa as TextField,
  vl as ThemeToggle,
  wl as TokenBadge,
  Ga as Tooltip,
  fr as applyKeypadBackspace,
  ur as applyKeypadDecimal,
  dr as applyKeypadDigit,
  tl as applyKeypadKey,
  us as bottomSheetExitMs,
  cr as formatAmountInputDisplay,
  nl as formatHash,
  pr as groupAddress,
  _r as hasActiveAmount,
  El as incompleteCtaShakeClass,
  il as modalActionRowEnter,
  sl as modalStepBodyEnter,
  al as registerNestedDialog,
  yl as rollSettleMs,
  lr as sanitizeAmountEdit,
  ie as sanitizeAmountInput,
  hr as shortAddress,
  ts as sidePanelExitMs,
  mr as splitAddressForDisplay,
  kr as useAmountEntryMode,
  Le as useBodyScrollLock,
  Be as useEscapeKey,
  Ie as useFocusTrap,
  wr as useMobileLayout,
  Oe as useNestedDialogCount,
  ol as useNudgeShake,
  Fi as useRegisterNestedDialog,
  Re as useRestoreFocus,
  J as useSurfaceContext
};
