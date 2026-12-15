import { jsx as s, jsxs as x, Fragment as le } from "react/jsx-runtime";
import * as v from "react";
import { useMemo as rt, forwardRef as de, useId as X, useSyncExternalStore as Le, useRef as C, useState as j, useEffect as B, isValidElement as wt, cloneElement as kt, useCallback as ve, useLayoutEffect as ce, createElement as ie, Fragment as Et } from "react";
import { useFloating as xt, autoUpdate as Nt, offset as St, flip as Ct, shift as Lt } from "@floating-ui/react";
import { createPortal as $e } from "react-dom";
const $t = "_shake_1hdv3_2", st = {
  shake: $t
}, jt = "_spinner_1ijdj_3", Mt = "_ring_1ijdj_10", Bt = "_md_1ijdj_14", Rt = "_sm_1ijdj_24", It = "_lavender_1ijdj_34", Dt = "_current_1ijdj_38", Tt = "_tick_1ijdj_42", Ft = "_tickSweep_1ijdj_1", G = {
  spinner: jt,
  ring: Mt,
  md: Bt,
  sm: Rt,
  lavender: It,
  current: Dt,
  tick: Tt,
  tickSweep: Ft,
  static: "_static_1ijdj_92"
}, At = { sm: 12, md: 24 };
function it({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = At[e], r = rt(() => Array.from({ length: o }, (a, l) => l), [o]), i = [G.spinner, G[e], G[t], n === "static" ? G.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: G.ring, children: r.map((a) => /* @__PURE__ */ s("span", { className: G.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Ht = "_btn_sjdk7_4", Ot = "_sm_sjdk7_28", Wt = "_md_sjdk7_35", qt = "_lg_sjdk7_42", Pt = "_leading_sjdk7_49", zt = "_trailing_sjdk7_52", Vt = "_icon_sjdk7_56", Zt = "_primary_sjdk7_80", Ut = "_hero_sjdk7_85", Xt = "_secondary_sjdk7_95", Kt = "_panel_sjdk7_100", Yt = "_ghost_sjdk7_105", Gt = "_loading_sjdk7_110", Qt = "_notReady_sjdk7_115", Jt = "_disabled_sjdk7_120", O = {
  btn: Ht,
  sm: Ot,
  md: Wt,
  lg: qt,
  leading: Pt,
  trailing: zt,
  icon: Vt,
  primary: Zt,
  hero: Ut,
  secondary: Xt,
  panel: Kt,
  ghost: Yt,
  loading: Gt,
  notReady: Qt,
  disabled: Jt
};
function en({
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
  rel: f,
  onClick: _,
  type: u = "button",
  className: p
}) {
  const y = i != null || a, g = c && !l, E = [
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
  ].filter(Boolean).join(" "), w = (S) => {
    if (a || l) {
      S.preventDefault();
      return;
    }
    if (c) {
      S.preventDefault(), d?.();
      return;
    }
    _?.();
  }, b = /* @__PURE__ */ x(le, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(it, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: E,
      href: l ? void 0 : m,
      target: h,
      rel: f,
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
      className: E,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: w,
      children: b
    }
  );
}
const tn = "_button_2bqdl_4", nn = "_circle_2bqdl_22", on = "_sm_2bqdl_36", rn = "_md_2bqdl_52", sn = "_lg_2bqdl_57", an = "_icon_2bqdl_62", ln = "_label_2bqdl_87", cn = "_primary_2bqdl_91", dn = "_hero_2bqdl_96", un = "_secondary_2bqdl_106", fn = "_panel_2bqdl_111", _n = "_ghost_2bqdl_116", mn = "_loading_2bqdl_121", hn = "_notReady_2bqdl_126", pn = "_disabled_2bqdl_131", q = {
  button: tn,
  circle: nn,
  sm: on,
  md: rn,
  lg: sn,
  icon: an,
  label: ln,
  primary: cn,
  hero: dn,
  secondary: un,
  panel: fn,
  ghost: _n,
  loading: mn,
  notReady: hn,
  disabled: pn
}, ke = de(function({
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
  type: f = "button",
  className: _
}, u) {
  const p = d && !c, y = [
    q.button,
    q[t],
    q[n],
    o === "panel" && q.panel,
    l && q.loading,
    c && q.disabled,
    p && !l && q.notReady,
    _ ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    "button",
    {
      ref: u,
      type: f,
      className: y,
      onClick: (E) => {
        if (l || c) {
          E.preventDefault();
          return;
        }
        if (d) {
          E.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: q.circle, children: /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(it, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${q.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function gn(e) {
  return `armada-text-${e}`;
}
const bn = "_root_14vmn_3", yn = "_primary_14vmn_7", vn = "_secondary_14vmn_11", wn = "_muted_14vmn_15", Ae = {
  root: bn,
  primary: yn,
  secondary: vn,
  muted: wn
};
function Se({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [gn(e), Ae.root, Ae[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const kn = "_gem_11k5t_3", En = "_deep_11k5t_10", xn = "_current_11k5t_17", Nn = "_auto_11k5t_24", Sn = "_wordmark_11k5t_31", He = {
  gem: kn,
  deep: En,
  current: xn,
  auto: Nn,
  wordmark: Sn
}, Cn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ln = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function $n({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [He[t], o].filter(Boolean).join(" ");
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
        Cn.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: Ln, className: He.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ x("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const at = "(hover: hover) and (pointer: fine)";
function jn(e) {
  const t = window.matchMedia(at);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Mn() {
  return window.matchMedia(at).matches;
}
function Bn() {
  return !0;
}
function Rn() {
  return Le(jn, Mn, Bn);
}
const In = "_wrapper_g3fmr_4", Dn = "_tooltip_g3fmr_10", Tn = "_enter_g3fmr_30", Fn = "_centered_g3fmr_47", An = "_centeredText_g3fmr_58", Hn = "_rich_g3fmr_69", On = "_title_g3fmr_77", Wn = "_description_g3fmr_85", qn = "_bulletList_g3fmr_94", Pn = "_bulletItem_g3fmr_103", zn = "_bulletDot_g3fmr_109", Vn = "_bulletText_g3fmr_118", Zn = "_action_g3fmr_126", Un = "_actionText_g3fmr_142", Xn = "_tail_g3fmr_154", D = {
  wrapper: In,
  tooltip: Dn,
  enter: Tn,
  centered: Fn,
  centeredText: An,
  rich: Hn,
  title: On,
  description: Wn,
  bulletList: qn,
  bulletItem: Pn,
  bulletDot: zn,
  bulletText: Vn,
  action: Zn,
  actionText: Un,
  tail: Xn
}, xe = 8;
function xa(e) {
  const t = X(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = Rn(), [l, c] = j(!1), d = i ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: f, floatingStyles: _, isPositioned: u, placement: p } = xt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [St(xe), Ct({ padding: xe }), Lt({ padding: xe })],
    whileElementsMounted: Nt
  });
  B(() => {
    if (i || a || !d) return;
    function w(b) {
      const S = n.current;
      S && (b.target instanceof Node && S.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", w), () => document.removeEventListener("pointerdown", w);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), E = (w) => {
    w.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ x(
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
      onKeyDown: o ? void 0 : E,
      ref: (w) => {
        n.current = w;
        const b = w?.querySelector("[data-tooltip-anchor]");
        f.setReference(b ?? w);
      },
      children: [
        Kn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ x(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ..._, visibility: u ? "visible" : "hidden" },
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
              e.variant === "rich" && /* @__PURE__ */ x(le, { children: [
                /* @__PURE__ */ s("p", { className: D.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: D.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: D.bulletList, children: e.bullets.map((w, b) => /* @__PURE__ */ x("li", { className: D.bulletItem, children: [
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
function Kn(e, t) {
  if (!wt(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return kt(n, { "aria-describedby": o || void 0 });
}
function Yn({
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
const Gn = /* @__PURE__ */ v.forwardRef(Yn);
function Qn({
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
const Jn = /* @__PURE__ */ v.forwardRef(Qn);
function eo({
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
const to = /* @__PURE__ */ v.forwardRef(eo);
function no({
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
const oo = /* @__PURE__ */ v.forwardRef(no);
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
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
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
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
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
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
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
    d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
  }));
}
const fo = /* @__PURE__ */ v.forwardRef(uo);
function _o({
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
const mo = /* @__PURE__ */ v.forwardRef(_o);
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
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Ee = /* @__PURE__ */ v.forwardRef(ho), po = "_clear_1qww1_3", go = "_hidden_1qww1_22", bo = "_wash_1qww1_28", yo = "_panel_1qww1_33", vo = "_icon_1qww1_48", ne = {
  clear: po,
  hidden: go,
  wash: bo,
  panel: yo,
  icon: vo
};
function wo({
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
        ne.clear,
        e === "panel" ? ne.panel : ne.wash,
        n ? ne.hidden : "",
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
      children: /* @__PURE__ */ s(Ee, { className: ne.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const ko = "_field_x0w5g_3", Eo = "_input_x0w5g_28", xo = "_slot_x0w5g_35", No = "_label_x0w5g_36", So = "_labelled_x0w5g_42", Co = "_sizeMd_x0w5g_46", Lo = "_sizeLg_x0w5g_51", $o = "_insetEnd_x0w5g_58", jo = "_surfaceWash_x0w5g_70", Mo = "_surfacePanel_x0w5g_74", Bo = "_inputUi_x0w5g_115", Ro = "_inputMono_x0w5g_122", Io = "_control_x0w5g_162", Do = "_floating_x0w5g_183", T = {
  field: ko,
  input: Eo,
  slot: xo,
  label: No,
  labelled: So,
  sizeMd: Co,
  sizeLg: Lo,
  insetEnd: $o,
  surfaceWash: jo,
  surfacePanel: Mo,
  inputUi: Bo,
  inputMono: Ro,
  control: Io,
  floating: Do
}, To = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, Na = de(function({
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
  value: f,
  defaultValue: _,
  label: u,
  onInput: p,
  disabled: y,
  "aria-label": g,
  ...E
}, w) {
  const b = X(), S = m ?? (u ? b : void 0), P = String(f ?? "").length > 0, [F, Y] = j(
    () => String(_ ?? "").length > 0
  ), k = f !== void 0 ? P : F, L = /* @__PURE__ */ s(
    "input",
    {
      ...E,
      ref: w,
      id: S,
      type: h,
      value: f,
      defaultValue: _,
      disabled: y,
      "aria-label": u ? void 0 : g,
      onInput: (R) => {
        f === void 0 && Y(R.currentTarget.value.length > 0), p?.(R);
      },
      className: [T.input, o === "mono" ? T.inputMono : T.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ x(
    "span",
    {
      className: [
        T.field,
        t === "lg" ? T.sizeLg : T.sizeMd,
        To[n],
        u ? T.labelled : "",
        u && k ? T.floating : "",
        a && !y || i ? T.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ x("span", { className: T.control, children: [
          L,
          /* @__PURE__ */ s("label", { className: T.label, htmlFor: S, children: u })
        ] }) : L,
        a && !y ? /* @__PURE__ */ s(wo, { surface: n, label: l, hidden: !P, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), Fo = "_root_k3c5z_3", Ao = "_input_k3c5z_10", Ho = "_surfaceWash_k3c5z_27", Oo = "_surfacePanel_k3c5z_31", Wo = "_count_k3c5z_71", oe = {
  root: Fo,
  input: Ao,
  surfaceWash: Ho,
  surfacePanel: Oo,
  count: Wo
};
function Sa({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: i,
  "aria-describedby": a,
  ...l
}) {
  const c = X(), d = o ?? c, m = X(), h = String(i ?? "").length, f = t && r != null, _ = [a, f ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ x("div", { className: [oe.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": _,
        className: [oe.input, e === "panel" ? oe.surfacePanel : oe.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ x("p", { id: m, className: oe.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const qo = "_root_dxxim_3", Po = "_rootFullWidth_dxxim_13", zo = "_key_dxxim_17", Vo = "_keyBackspace_dxxim_54", Zo = "_backspaceIcon_dxxim_58", re = {
  root: qo,
  rootFullWidth: Po,
  key: zo,
  keyBackspace: Vo,
  backspaceIcon: Zo
}, Uo = [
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
function Ca({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [re.root, n && re.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Uo.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [re.key, i && re.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(Jn, { className: re.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function ee(e) {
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
function Xo(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Ko(e, t) {
  const n = Xo(e, t);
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
function Yo(e, t) {
  return ee(Ko(e, t));
}
function Go(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Qo(e, t) {
  return /^\d$/.test(t) ? ee(`${e}${t}`) : ee(e);
}
function Jo(e) {
  return e ? e.includes(".") ? ee(e) : ee(`${e}.`) : "0.";
}
function er(e) {
  return e ? ee(e.slice(0, -1)) : "";
}
function La(e, t) {
  return t === "backspace" ? er(e) : t === "." ? Jo(e) : Qo(e, t);
}
function tr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const lt = "…", Oe = 8, We = 4, qe = 4, Pe = 4, ze = 6, Ve = 6;
function nr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Oe + We + 3 ? null : { prefix: "", head: t.slice(0, Oe), tail: t.slice(-We) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= qe + Pe ? null : { prefix: "0x", head: n.slice(0, qe), tail: n.slice(-Pe) };
  }
  return null;
}
function or(e) {
  const t = nr(e);
  return t ? `${t.prefix}${t.head}${lt}${t.tail}` : e;
}
function rr(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function $a(e) {
  const t = e.trim();
  return t.length <= ze + Ve + 3 ? t : `${t.slice(0, ze)}${lt}${t.slice(-Ve)}`;
}
const sr = 479, ct = `(max-width: ${sr}px)`;
function ir(e) {
  const t = window.matchMedia(ct);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function ar() {
  return window.matchMedia(ct).matches;
}
function lr() {
  return !1;
}
function cr() {
  return Le(ir, ar, lr);
}
function dr(e = typeof window > "u" ? "" : window.location.search) {
  const t = cr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function ur() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ja() {
  const [e, t] = j(!1), n = ve(() => {
    ur() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = ve((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const fr = "_root_4e6qr_3", _r = "_keypad_4e6qr_10", mr = "_field_4e6qr_16", hr = "_measure_4e6qr_31", pr = "_display_4e6qr_44", gr = "_input_4e6qr_45", br = "_fieldHasValue_4e6qr_70", yr = "_displayActive_4e6qr_74", vr = "_displayError_4e6qr_79", wr = "_inputInert_4e6qr_100", kr = "_caret_4e6qr_104", Er = "_caretError_4e6qr_123", xr = "_describedBy_4e6qr_144", A = {
  root: fr,
  keypad: _r,
  field: mr,
  measure: hr,
  display: pr,
  input: gr,
  fieldHasValue: br,
  displayActive: yr,
  displayError: vr,
  inputInert: wr,
  caret: kr,
  caretError: Er,
  describedBy: xr
};
function Nr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ze = 2, Sr = 2;
function Cr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const h = e.value.slice(t) || "0", f = l.measureText(h);
    return c - f.actualBoundingBoxLeft - Ze - Sr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Ze;
}
function Ue(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Ma = de(function({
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
  const f = dr(), u = (i === "auto" ? f : i) === "keypad", p = X(), y = C(null), g = C(null), E = C(null), [w, b] = j(!1), [S, P] = j(0), [F, Y] = j(null), k = Go(t), L = tr(t), R = !!r, W = ve(
    ($) => {
      y.current = $, Ue(h, $), Ue(l, $);
    },
    [h, l]
  ), z = C(!1);
  B(() => {
    if (z.current) return;
    if (!a || u) {
      z.current = !0;
      return;
    }
    const $ = window.setTimeout(() => {
      z.current = !0;
      const V = y.current;
      V?.focus({ preventScroll: !0 }), V && document.activeElement === V && b(!0);
    }, 0);
    return () => window.clearTimeout($);
  }, [a, u]);
  const I = ve(() => {
    const $ = y.current;
    if (!$) return;
    const V = Cr($);
    P((te) => Math.abs(te - V) < 0.5 ? te : V);
  }, []);
  return B(() => {
    if (!w) return;
    const $ = () => {
      document.activeElement === y.current && I();
    };
    return document.addEventListener("selectionchange", $), () => document.removeEventListener("selectionchange", $);
  }, [w, I]), ce(() => {
    w && I();
  }, [w, k, F, I]), ce(() => {
    const $ = g.current, V = E.current;
    if (!$ || !V) return;
    const te = () => {
      const fe = getComputedStyle($), bt = (parseFloat(fe.paddingLeft) || 0) + (parseFloat(fe.paddingRight) || 0), yt = $.clientWidth - bt, vt = Number(fe.getPropertyValue("--semantic-component-amount-font-size")) || Number(fe.getPropertyValue("--primitives-fontSize-4xl")), Te = Nr(V.scrollWidth, yt, vt);
      Y((Fe) => Fe === Te ? Fe : Te);
    };
    te();
    const De = new ResizeObserver(te);
    return De.observe($), () => De.disconnect();
  }, [k]), /* @__PURE__ */ x(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? st.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ x(
          "span",
          {
            className: [A.field, L ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: E, className: A.measure, "aria-hidden": !0, children: k || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, L ? A.displayActive : "", R ? A.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: L ? k : "0"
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
                  onChange: ($) => n(Yo($.target.value, k)),
                  "aria-label": o,
                  "aria-invalid": R || void 0,
                  "aria-describedby": R ? p : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    b(!0), I();
                  },
                  onBlur: () => b(!1)
                }
              ),
              w && !u ? /* @__PURE__ */ s(
                "span",
                {
                  className: [A.caret, R ? A.caretError : ""].filter(Boolean).join(" "),
                  style: { left: S },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        R ? /* @__PURE__ */ s("span", { id: p, className: A.describedBy, children: r }) : null
      ]
    }
  );
}), Lr = "_container_1w8ub_3", $r = "_headerRow_1w8ub_10", jr = "_stepName_1w8ub_16", Mr = "_stepCount_1w8ub_25", Br = "_progressBar_1w8ub_34", Rr = "_segment_1w8ub_40", Ir = "_active_1w8ub_47", Dr = "_error_1w8ub_51", Tr = "_confirmed_1w8ub_55", Z = {
  container: Lr,
  headerRow: $r,
  stepName: jr,
  stepCount: Mr,
  progressBar: Br,
  segment: Rr,
  active: Ir,
  error: Dr,
  confirmed: Tr
};
function Fr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ x("div", { className: Z.container, children: [
    /* @__PURE__ */ x("div", { className: Z.headerRow, children: [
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
const Ar = "_srOnly_1kuax_3", Hr = {
  srOnly: Ar
}, Or = 220, Wr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, qr = "_shell_1blb6_3", Pr = "_shellSimple_1blb6_20", zr = "_shellImmersive_1blb6_29", Vr = "_headerImmersive_1blb6_34", Zr = "_headerSideSlot_1blb6_42", Ur = "_back_1blb6_43", Xr = "_headerCenter_1blb6_44", Kr = "_close_1blb6_48", Yr = "_contentImmersive_1blb6_54", Gr = "_contentExit_1blb6_60", Qr = "_stepBodyEnter_1blb6_67", Jr = "_actionRowEnter_1blb6_68", es = "_headerExit_1blb6_74", ts = "_header_1blb6_34", ns = "_headerSimple_1blb6_116", os = "_headerTitle_1blb6_138", rs = "_backIcon_1blb6_186", ss = "_headerNoSteps_1blb6_232", is = "_logoSlot_1blb6_236", as = "_logo_1blb6_236", ls = "_stepsWrap_1blb6_247", cs = "_content_1blb6_54", ds = "_contentSimple_1blb6_263", us = "_stepShell_1blb6_282", fs = "_stepShellFollowup_1blb6_290", _s = "_stepShellExit_1blb6_294", N = {
  shell: qr,
  shellSimple: Pr,
  shellImmersive: zr,
  headerImmersive: Vr,
  headerSideSlot: Zr,
  back: Ur,
  headerCenter: Xr,
  close: Kr,
  contentImmersive: Yr,
  contentExit: Gr,
  stepBodyEnter: Qr,
  actionRowEnter: Jr,
  headerExit: es,
  header: ts,
  headerSimple: ns,
  headerTitle: os,
  backIcon: rs,
  headerNoSteps: ss,
  logoSlot: is,
  logo: as,
  stepsWrap: ls,
  content: cs,
  contentSimple: ds,
  stepShell: us,
  stepShellFollowup: fs,
  stepShellExit: _s
}, Ba = N.actionRowEnter, Ra = N.stepBodyEnter;
function ms({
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
  closeButtonRef: f,
  children: _
}) {
  const u = C(null), p = f ?? u, y = a === "simple", g = l === "immersive", E = [
    N.header,
    (i || y) && N.headerNoSteps,
    y && N.headerSimple,
    g && N.headerImmersive,
    m && N.headerExit
  ].filter(Boolean).join(" "), w = [
    N.shell,
    y && N.shellSimple,
    g && N.shellImmersive
  ].filter(Boolean).join(" "), b = [
    N.content,
    y && N.contentSimple,
    g && N.contentImmersive,
    m && N.contentExit
  ].filter(Boolean).join(" "), S = /* @__PURE__ */ s(
    ke,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? N.close : void 0,
      icon: /* @__PURE__ */ s(Ee, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ x("div", { className: w, style: m ? Wr : void 0, children: [
    /* @__PURE__ */ s("header", { className: E, children: y ? /* @__PURE__ */ x(le, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: N.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(Gn, { className: N.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: N.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: N.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? Hr.srOnly : N.headerTitle, children: o }),
      S
    ] }) : /* @__PURE__ */ x(le, { children: [
      /* @__PURE__ */ s("div", { className: N.logoSlot, children: /* @__PURE__ */ s($n, { variant: "mark", tone: "auto", className: N.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: N.stepsWrap, children: /* @__PURE__ */ s(
        Fr,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: r
        }
      ) }),
      S
    ] }) }),
    /* @__PURE__ */ s("div", { className: b, children: _ })
  ] });
}
function hs() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ps({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), i = C(e), a = C("idle"), l = C(null), [c, d] = j(e), [m, h] = j(t), [f, _] = j("idle"), [u, p] = j(!1);
  function y(E) {
    r.current = E, i.current = E, a.current = "idle", d(E), h(o.current), _("idle");
  }
  ce(() => {
    if (n || hs()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", _("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, Or)));
  }, [e, n]), ce(() => {
    f === "idle" && e === c && h(t);
  }, [t, f, e, c]), B(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const g = [
    N.stepShell,
    f === "exit" ? N.stepShellExit : "",
    u && f !== "exit" ? N.stepShellFollowup : ""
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
let ae = 0, be = null;
function gs() {
  if (ae += 1, ae > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  be = {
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
function bs() {
  if (ae = Math.max(0, ae - 1), ae > 0 || be === null) return;
  const { body: e, documentElement: t } = document, n = be;
  be = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function je(e) {
  B(() => {
    if (e)
      return gs(), bs;
  }, [e]);
}
const J = [];
let we = !1;
function dt(e) {
  if (e.key !== "Escape") return;
  const t = J[J.length - 1];
  t && (e.preventDefault(), t());
}
function ys() {
  we || (we = !0, document.addEventListener("keydown", dt));
}
function vs() {
  J.length === 0 && we && (document.removeEventListener("keydown", dt), we = !1);
}
function Me(e, t = !0) {
  const n = C(e);
  n.current = e, B(() => {
    if (!t) return;
    const o = () => n.current();
    return J.push(o), ys(), () => {
      const r = J.indexOf(o);
      r >= 0 && J.splice(r, 1), vs();
    };
  }, [t]);
}
const ws = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function ks(e) {
  return Array.from(e.querySelectorAll(ws)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Be(e, t = !0) {
  B(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = ks(e.current);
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
let ye = 0;
const Ce = /* @__PURE__ */ new Set();
function Es(e) {
  return Ce.add(e), () => Ce.delete(e);
}
function Xe() {
  return ye;
}
function Ke() {
  Ce.forEach((e) => e());
}
function Ia() {
  return ye += 1, Ke(), () => {
    ye = Math.max(0, ye - 1), Ke();
  };
}
function Re() {
  return Le(Es, Xe, Xe);
}
function Ie(e) {
  const t = C(null);
  B(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const xs = "_overlay_1erf4_3", Ns = "_overlaySkipEnter_1erf4_25", Ss = "_overlayExiting_1erf4_30", Cs = "_dialog_1erf4_43", _e = {
  overlay: xs,
  overlaySkipEnter: Ns,
  overlayExiting: Ss,
  dialog: Cs
};
function Ls({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = C(null), l = Re(), c = l === 0;
  je(!0), Ie(!0), Me(n, !t), Be(a, c && !t), B(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    _e.overlay,
    r && _e.overlaySkipEnter,
    t && _e.overlayExiting
  ].filter(Boolean).join(" ");
  return $e(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: _e.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const $s = "_root_r2z1w_4", js = "_slot_r2z1w_11", Ms = "_rootStack_r2z1w_18", me = {
  root: $s,
  slot: js,
  rootStack: Ms
};
function he({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    en,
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
function Da({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [me.root, o === "stack" && me.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ x("footer", { className: r, children: [
    /* @__PURE__ */ s(he, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(he, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ x("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: me.slot, children: /* @__PURE__ */ s(he, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: me.slot, children: /* @__PURE__ */ s(he, { action: e, fallback: "primary" }) })
  ] });
}
const Bs = "_stepColumn_1wf9x_4", Rs = "_stepColumnFill_1wf9x_13", Ye = {
  stepColumn: Bs,
  stepColumnFill: Rs
};
function Ta({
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
  fill: f = !1,
  children: _
}) {
  if (!e && !l) return null;
  const u = [Ye.stepColumn, f && Ye.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(Ls, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    ms,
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
      children: c !== void 0 ? /* @__PURE__ */ s(ps, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: _ }) }) : /* @__PURE__ */ s("div", { className: u, children: _ })
    }
  ) });
}
const Is = "_scrim_1mg36_3", Ds = "_scrimExit_1mg36_13", Ts = "_panel_1mg36_17", Fs = "_panelExit_1mg36_34", As = "_header_1mg36_38", Hs = "_title_1mg36_50", Os = "_body_1mg36_64", K = {
  scrim: Is,
  scrimExit: Ds,
  panel: Ts,
  panelExit: Fs,
  header: As,
  title: Hs,
  body: Os
}, Ge = 240;
function Ws() {
  return typeof window > "u" ? Ge : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Ge;
}
function Fa({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = C(null), [m, h] = j(e), [f, _] = j(!1), u = Re(), p = u === 0;
  if (je(e || f), Ie(m), Me(t, m && !f), Be(d, m && p), B(() => {
    if (e) {
      h(!0), _(!1);
      return;
    }
    if (!m) return;
    const g = Ws();
    if (g === 0) {
      h(!1), _(!1);
      return;
    }
    _(!0);
    const E = window.setTimeout(() => {
      h(!1), _(!1);
    }, g);
    return () => window.clearTimeout(E);
  }, [e, m]), B(() => {
    !m || f || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [m, f, e, p]), !m) return null;
  const y = [K.panel, r, f && K.panelExit].filter(Boolean).join(" ");
  return $e(
    /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, f && K.scrimExit].filter(Boolean).join(" "),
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
            onClick: (g) => g.stopPropagation(),
            children: [
              n ? /* @__PURE__ */ x("div", { className: [K.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: K.title, children: n }),
                /* @__PURE__ */ s(
                  ke,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(Ee, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const qs = "_scrim_1uked_3", Ps = "_scrimExit_1uked_17", zs = "_sheet_1uked_21", Vs = "_sheetExit_1uked_42", Zs = "_handleRow_1uked_46", Us = "_handle_1uked_46", Xs = "_header_1uked_60", Ks = "_title_1uked_70", Ys = "_body_1uked_84", U = {
  scrim: qs,
  scrimExit: Ps,
  sheet: zs,
  sheetExit: Vs,
  handleRow: Zs,
  handle: Us,
  header: Xs,
  title: Ks,
  body: Ys
}, Qe = 320;
function Gs() {
  return typeof window > "u" ? Qe : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Qe;
}
function Aa({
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
  const m = X(), h = C(null), [f, _] = j(e), [u, p] = j(!1), y = C(n);
  y.current = n;
  const g = Re(), E = g === 0;
  if (je(e || u), Ie(f), Me(t, f && !u), Be(h, f && E), B(() => {
    if (e) {
      _(!0), p(!1);
      return;
    }
    if (!f) return;
    const b = Gs();
    if (b === 0) {
      _(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const S = window.setTimeout(() => {
      _(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout(S);
  }, [e, f]), B(() => {
    !f || u || !e || !E || h.current?.focus({ preventScroll: !0 });
  }, [f, u, e, E]), !f) return null;
  const w = [U.sheet, a, u && U.sheetExit].filter(Boolean).join(" ");
  return $e(
    /* @__PURE__ */ s(
      "div",
      {
        className: [U.scrim, u && U.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ x(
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
              o ? /* @__PURE__ */ x("div", { className: [U.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: U.title, children: o }),
                i ? /* @__PURE__ */ s(
                  ke,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(Ee, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Qs = "_surface_1iaqz_1", Js = "_pass_1iaqz_13", ei = "_hero_1iaqz_20", ti = "_featured_1iaqz_29", ni = "_subtle_1iaqz_34", oi = "_item_1iaqz_39", ri = "_subtlePanel_1iaqz_44", si = "_itemPanel_1iaqz_48", se = {
  surface: Qs,
  pass: Js,
  hero: ei,
  featured: ti,
  subtle: ni,
  item: oi,
  subtlePanel: ri,
  itemPanel: si
};
function ii({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    se.surface,
    se[e],
    a && e === "subtle" && se.subtlePanel,
    a && e === "item" && se.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: se.pass, children: r }) });
}
const ai = "_notice_1kjg4_1", li = "_icon_1kjg4_13", ci = "_info_1kjg4_25", di = "_warning_1kjg4_29", ui = "_error_1kjg4_33", fi = "_copy_1kjg4_37", _i = "_title_1kjg4_46", mi = "_action_1kjg4_50", Q = {
  notice: ai,
  icon: li,
  info: ci,
  warning: di,
  error: ui,
  copy: fi,
  title: _i,
  action: mi
}, hi = {
  info: co,
  warning: ao,
  error: so
};
function Ha({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = hi[e], a = e === "error", l = [Q.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    ii,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [Q.icon, Q[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ x("span", { className: Q.copy, children: [
          t ? /* @__PURE__ */ s(Se, { as: "span", variant: "ui-body-sm", className: Q.title, children: t }) : null,
          /* @__PURE__ */ s(Se, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: Q.action, children: o }) : null
      ]
    }
  );
}
function Oa({ address: e, className: t }) {
  const n = or(e);
  return /* @__PURE__ */ s(Se, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const pi = "_root_10lop_1", gi = "_group_10lop_15", Je = {
  root: pi,
  group: gi
};
function Wa({ value: e, className: t }) {
  const n = [Je.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: rr(e).map((o, r) => /* @__PURE__ */ s("span", { className: Je.group, children: o }, r)) });
}
const bi = "_copy_in4cf_1", yi = "_icon_in4cf_25", vi = "_copied_in4cf_30", pe = {
  copy: bi,
  icon: yi,
  copied: vi
}, wi = 2e3;
function qa({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = j(!1), a = C(null);
  B(() => () => {
    a.current && clearTimeout(a.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => i(!1), wi);
  }
  const c = [pe.copy, r && pe.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(to, { className: pe.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(oo, { className: pe.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const ue = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, ki = ue["balance-roll-start"], Ei = ue["balance-roll"], ut = ue["balance-stagger"], et = ue["balance-fold"], xi = ue["balance-settle"];
function Ni() {
  return ki;
}
function ft() {
  return Ei;
}
const Si = "_root_1ps7r_3", Ci = "_digitColumn_1ps7r_13", Li = "_digitTrack_1ps7r_21", $i = "_digitTrackRoll_1ps7r_28", ji = "_digitHidden_1ps7r_37", Mi = "_digitVisible_1ps7r_41", Bi = "_digitCell_1ps7r_46", Ri = "_separator_1ps7r_53", Ii = "_separatorVisible_1ps7r_61", Di = "_paddingFold_1ps7r_70", Ti = "_collapsed_1ps7r_75", H = {
  root: Si,
  digitColumn: Ci,
  digitTrack: Li,
  digitTrackRoll: $i,
  digitHidden: ji,
  digitVisible: Mi,
  digitCell: Bi,
  separator: Ri,
  separatorVisible: Ii,
  paddingFold: Di,
  collapsed: Ti
}, _t = 1;
function tt(e) {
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
function nt(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function ot(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function mt(e, t, n) {
  if (t !== "fromValue" || !n)
    return tt(e).map((u, p, y) => {
      const g = y.slice(0, p).filter((E) => E.type === "digit").length;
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
  const o = nt(n), r = nt(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${ot(r.intDigits)}.${"0".repeat(a)}` : ot(r.intDigits), h = [...o.intDigits, ...o.fracDigits], f = [...r.intDigits, ...r.fracDigits];
  let _ = 0;
  return tt(m).map((u) => {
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
      toDigit: f[_] ?? 0,
      inFrom: d(_, l),
      inTo: d(_, c)
    };
    return _ += 1, p;
  });
}
function Fi(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - et + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${et}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function ht(e, t, n) {
  return t + Math.max(0, e - 1) * n + xi;
}
function Pa(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = ft(),
  digitStaggerMs: r = ut
} = {}) {
  const i = mt(e, t, n).filter((a) => a.type === "digit");
  return ht(i.length, o, r);
}
function Ai(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + _t * 10 + n;
}
function Hi() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Oi({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = Ai(e, t), m = o ? d : c, h = o && d !== c;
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
          children: Array.from({ length: (_t + 2) * 10 }, (f, _) => /* @__PURE__ */ s("span", { className: H.digitCell, children: _ % 10 }, _))
        }
      )
    }
  );
}
function za({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = Ni(),
  rollDurationMs: l = ft(),
  digitStaggerMs: c = ut,
  onRollEnd: d
}) {
  const m = Hi(), h = n && !m, [f, _] = j(!h || o === "fromValue"), [u, p] = j(!1), y = rt(
    () => mt(e, o, r),
    [e, o, r]
  );
  B(() => {
    if (!h) {
      _(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      _(!0), p(!1);
      let P = 0;
      const F = window.requestAnimationFrame(() => {
        P = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(P);
      };
    }
    _(!1), p(!1);
    const b = i === 0 ? a : 0, S = window.setTimeout(() => {
      _(!0), p(!0);
    }, b);
    return () => window.clearTimeout(S);
  }, [h, o, a, i, e, r]);
  const g = C(d);
  B(() => {
    g.current = d;
  });
  const E = y.filter((b) => b.type === "digit").length;
  B(() => {
    if (!h) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      ht(E, l, c)
    );
    return () => window.clearTimeout(b);
  }, [h, u, l, c, E]);
  const w = [H.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: y.map((b) => {
    const S = Fi(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      Oi,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: f,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: S
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, f && H.separatorVisible, S?.className].filter(Boolean).join(" "),
        style: S?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: e });
}
const Wi = "_glyph_8bioo_1", qi = {
  glyph: Wi
};
function Va({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    ke,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: qi.glyph, children: n ? /* @__PURE__ */ s(mo, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(fo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const pt = de(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ie("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ie(Et, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return ie(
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
pt.displayName = "BaseIcon";
const Pi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = de(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? ie(
        pt,
        { fallback: a, ...l, ref: c },
        gt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function gt(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? gt(i) : void 0;
    return ie(o, c, d);
  });
}
const zi = {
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
}, Vi = Pi("TokenUSDC", zi), Zi = "_badge_qlmjk_1", Ui = "_md_qlmjk_10", Xi = "_sm_qlmjk_15", Ki = "_icon_qlmjk_20", ge = {
  badge: Zi,
  md: Ui,
  sm: Xi,
  icon: Ki
};
function Za({ size: e = "md", className: t }) {
  const n = [ge.badge, e === "sm" ? ge.sm : ge.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(Vi, { variant: "branded", className: ge.icon }) });
}
const Yi = "_tag_8jmbz_1", Gi = "_dot_8jmbz_18", Qi = "_active_8jmbz_25", Ji = "_warning_8jmbz_26", ea = "_error_8jmbz_27", ta = "_neutral_8jmbz_28", na = "_lavender_8jmbz_29", Ne = {
  tag: Yi,
  dot: Gi,
  active: Qi,
  warning: Ji,
  error: ea,
  neutral: ta,
  lavender: na
};
function Ua({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ x("span", { className: [Ne.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Ne.dot, Ne[t]].join(" ") }),
    e
  ] });
}
const oa = "_track_6g3ol_1", ra = "_trackWash_6g3ol_11", sa = "_trackPanel_6g3ol_15", ia = "_trackSm_6g3ol_19", aa = "_trackMd_6g3ol_24", la = "_trackScroll_6g3ol_28", ca = "_scroller_6g3ol_34", da = "_scrollerFadeEnd_6g3ol_45", ua = "_scrollerFadeStart_6g3ol_46", fa = "_scrollerFadeBoth_6g3ol_47", _a = "_scrollRow_6g3ol_98", ma = "_indicator_6g3ol_105", ha = "_indicatorScroll_6g3ol_117", pa = "_tab_6g3ol_133", ga = "_tabScroll_6g3ol_153", ba = "_tabSm_6g3ol_158", ya = "_tabMd_6g3ol_168", M = {
  track: oa,
  trackWash: ra,
  trackPanel: sa,
  trackSm: ia,
  trackMd: aa,
  trackScroll: la,
  scroller: ca,
  scrollerFadeEnd: da,
  scrollerFadeStart: ua,
  scrollerFadeBoth: fa,
  scrollRow: _a,
  indicator: ma,
  indicatorScroll: ha,
  tab: pa,
  tabScroll: ga,
  tabSm: ba,
  tabMd: ya
};
function Xa({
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
  const d = C(null), m = C(null), h = C(null), f = C([]), [_, u] = j({ left: 0, width: 0 }), [p, y] = j({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((k) => k.id === t)
  ), E = Math.max(e.length, 1), w = r === "scroll";
  ce(() => {
    if (!w) return;
    function k() {
      const I = f.current[g];
      I && u({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function L() {
      const I = m.current;
      if (!I) return;
      const $ = I.scrollWidth - I.clientWidth;
      y({
        start: I.scrollLeft > 1,
        end: $ - I.scrollLeft > 1
      });
    }
    k(), L();
    const R = h.current, W = m.current;
    if (!R || !W || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      k(), L();
    });
    return z.observe(R), z.observe(W), W.addEventListener("scroll", L, { passive: !0 }), () => {
      z.disconnect(), W.removeEventListener("scroll", L);
    };
  }, [w, e, g, o]), B(() => {
    const k = d.current, L = f.current[g];
    !k || !L || k.contains(document.activeElement) && (L.focus(), w && L.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [w, g]);
  function b(k) {
    const L = e[k];
    L && n(L.id);
  }
  function S(k) {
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
    M.track,
    i === "panel" ? M.trackPanel : M.trackWash,
    w ? M.trackScroll : o === "sm" ? M.trackSm : M.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", Y = e.map((k, L) => {
    const R = k.id === t, W = F ? `${a}-${k.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          f.current[L] = z;
        },
        type: "button",
        role: F ? "tab" : "radio",
        id: W ? `${W}-tab` : void 0,
        "data-selected": R ? "true" : void 0,
        "aria-selected": F ? R : void 0,
        "aria-checked": F ? void 0 : R,
        "aria-controls": W,
        tabIndex: R ? 0 : -1,
        className: [
          M.tab,
          o === "sm" ? M.tabSm : M.tabMd,
          w && M.tabScroll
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
      onKeyDown: S,
      style: { "--segment-count": E },
      children: w ? /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: [
            M.scroller,
            p.start && p.end && M.scrollerFadeBoth,
            p.start && !p.end && M.scrollerFadeStart,
            !p.start && p.end && M.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ x("div", { ref: h, className: M.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [M.indicator, M.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${_.left}px)`,
                  width: _.width
                },
                "aria-hidden": !0
              }
            ),
            Y
          ] })
        }
      ) : /* @__PURE__ */ x(le, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: M.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Y
      ] })
    }
  );
}
const Ka = st.shake;
export {
  Oa as Address,
  Wa as AddressGroups,
  Ma as AmountInput,
  $n as ArmadaLogo,
  Qe as BOTTOM_SHEET_EXIT_MS,
  Aa as BottomSheet,
  en as Button,
  wo as ClearButton,
  qa as CopyButton,
  Da as FlowFooter,
  Ls as FlowModalOverlay,
  Ta as FlowShell,
  ke as IconButton,
  sr as MOBILE_LAYOUT_MAX_WIDTH_PX,
  ct as MOBILE_LAYOUT_QUERY,
  ms as ModalShell,
  ps as ModalStepSwitch,
  Ha as Notice,
  Ca as NumericKeypad,
  za as RollingBalanceValue,
  Ge as SIDE_PANEL_EXIT_MS,
  Xa as SegmentedControl,
  Fa as SidePanel,
  it as Spinner,
  Fr as Steps,
  ii as Surface,
  Ua as Tag,
  Se as Text,
  Sa as TextArea,
  Na as TextField,
  Va as ThemeToggle,
  Za as TokenBadge,
  xa as Tooltip,
  er as applyKeypadBackspace,
  Jo as applyKeypadDecimal,
  Qo as applyKeypadDigit,
  La as applyKeypadKey,
  Gs as bottomSheetExitMs,
  Go as formatAmountInputDisplay,
  $a as formatHash,
  rr as groupAddress,
  tr as hasActiveAmount,
  Ka as incompleteCtaShakeClass,
  Ba as modalActionRowEnter,
  Ra as modalStepBodyEnter,
  Ia as registerNestedDialog,
  Pa as rollSettleMs,
  Yo as sanitizeAmountEdit,
  ee as sanitizeAmountInput,
  or as shortAddress,
  Ws as sidePanelExitMs,
  nr as splitAddressForDisplay,
  dr as useAmountEntryMode,
  je as useBodyScrollLock,
  Me as useEscapeKey,
  Be as useFocusTrap,
  cr as useMobileLayout,
  Re as useNestedDialogCount,
  ja as useNudgeShake,
  Ie as useRestoreFocus
};
