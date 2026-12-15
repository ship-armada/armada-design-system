import { jsx as s, jsxs as E, Fragment as ce } from "react/jsx-runtime";
import * as v from "react";
import { useMemo as st, forwardRef as ue, useId as X, useSyncExternalStore as Le, useRef as C, useState as j, useEffect as M, isValidElement as Et, cloneElement as Nt, useCallback as we, useLayoutEffect as de, createElement as ae, Fragment as xt } from "react";
import { useFloating as St, autoUpdate as Ct, offset as $t, flip as Lt, shift as jt } from "@floating-ui/react";
import { createPortal as je } from "react-dom";
const Bt = "_shake_1hdv3_2", it = {
  shake: Bt
}, Mt = "_spinner_1ijdj_3", Rt = "_ring_1ijdj_10", It = "_md_1ijdj_14", Dt = "_sm_1ijdj_24", Tt = "_lavender_1ijdj_34", Ft = "_current_1ijdj_38", At = "_tick_1ijdj_42", Ht = "_tickSweep_1ijdj_1", Q = {
  spinner: Mt,
  ring: Rt,
  md: It,
  sm: Dt,
  lavender: Tt,
  current: Ft,
  tick: At,
  tickSweep: Ht,
  static: "_static_1ijdj_92"
}, Ot = { sm: 12, md: 24 };
function at({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ot[e], r = st(() => Array.from({ length: o }, (a, l) => l), [o]), i = [Q.spinner, Q[e], Q[t], n === "static" ? Q.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: Q.ring, children: r.map((a) => /* @__PURE__ */ s("span", { className: Q.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Wt = "_btn_sjdk7_4", qt = "_sm_sjdk7_28", Pt = "_md_sjdk7_35", zt = "_lg_sjdk7_42", Vt = "_leading_sjdk7_49", Zt = "_trailing_sjdk7_52", Ut = "_icon_sjdk7_56", Xt = "_primary_sjdk7_80", Kt = "_hero_sjdk7_85", Yt = "_secondary_sjdk7_95", Gt = "_panel_sjdk7_100", Qt = "_ghost_sjdk7_105", Jt = "_loading_sjdk7_110", en = "_notReady_sjdk7_115", tn = "_disabled_sjdk7_120", O = {
  btn: Wt,
  sm: qt,
  md: Pt,
  lg: zt,
  leading: Vt,
  trailing: Zt,
  icon: Ut,
  primary: Xt,
  hero: Kt,
  secondary: Yt,
  panel: Gt,
  ghost: Qt,
  loading: Jt,
  notReady: en,
  disabled: tn
};
function nn({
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
  rel: _,
  onClick: f,
  type: u = "button",
  className: p
}) {
  const y = i != null || a, g = c && !l, N = [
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
    f?.();
  }, b = /* @__PURE__ */ E(ce, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(at, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: N,
      href: l ? void 0 : m,
      target: h,
      rel: _,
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
      className: N,
      disabled: l,
      "aria-disabled": g ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: w,
      children: b
    }
  );
}
const on = "_button_2bqdl_4", rn = "_circle_2bqdl_22", sn = "_sm_2bqdl_36", an = "_md_2bqdl_52", ln = "_lg_2bqdl_57", cn = "_icon_2bqdl_62", dn = "_label_2bqdl_87", un = "_primary_2bqdl_91", _n = "_hero_2bqdl_96", fn = "_secondary_2bqdl_106", mn = "_panel_2bqdl_111", hn = "_ghost_2bqdl_116", pn = "_loading_2bqdl_121", gn = "_notReady_2bqdl_126", bn = "_disabled_2bqdl_131", q = {
  button: on,
  circle: rn,
  sm: sn,
  md: an,
  lg: ln,
  icon: cn,
  label: dn,
  primary: un,
  hero: _n,
  secondary: fn,
  panel: mn,
  ghost: hn,
  loading: pn,
  notReady: gn,
  disabled: bn
}, Ee = ue(function({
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
  type: _ = "button",
  className: f
}, u) {
  const p = d && !c, y = [
    q.button,
    q[t],
    q[n],
    o === "panel" && q.panel,
    l && q.loading,
    c && q.disabled,
    p && !l && q.notReady,
    f ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ E(
    "button",
    {
      ref: u,
      type: _,
      className: y,
      onClick: (N) => {
        if (l || c) {
          N.preventDefault();
          return;
        }
        if (d) {
          N.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: q.circle, children: /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(at, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${q.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function yn(e) {
  return `armada-text-${e}`;
}
const vn = "_root_14vmn_3", wn = "_primary_14vmn_7", kn = "_secondary_14vmn_11", En = "_muted_14vmn_15", He = {
  root: vn,
  primary: wn,
  secondary: kn,
  muted: En
};
function Ce({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [yn(e), He.root, He[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const Nn = "_gem_11k5t_3", xn = "_deep_11k5t_10", Sn = "_current_11k5t_17", Cn = "_auto_11k5t_24", $n = "_wordmark_11k5t_31", Oe = {
  gem: Nn,
  deep: xn,
  current: Sn,
  auto: Cn,
  wordmark: $n
}, Ln = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], jn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Bn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [Oe[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ E(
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
        Ln.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: jn, className: Oe.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ E("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const lt = "(hover: hover) and (pointer: fine)";
function Mn(e) {
  const t = window.matchMedia(lt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Rn() {
  return window.matchMedia(lt).matches;
}
function In() {
  return !0;
}
function Dn() {
  return Le(Mn, Rn, In);
}
const Tn = "_wrapper_g3fmr_4", Fn = "_tooltip_g3fmr_10", An = "_enter_g3fmr_30", Hn = "_centered_g3fmr_47", On = "_centeredText_g3fmr_58", Wn = "_rich_g3fmr_69", qn = "_title_g3fmr_77", Pn = "_description_g3fmr_85", zn = "_bulletList_g3fmr_94", Vn = "_bulletItem_g3fmr_103", Zn = "_bulletDot_g3fmr_109", Un = "_bulletText_g3fmr_118", Xn = "_action_g3fmr_126", Kn = "_actionText_g3fmr_142", Yn = "_tail_g3fmr_154", D = {
  wrapper: Tn,
  tooltip: Fn,
  enter: An,
  centered: Hn,
  centeredText: On,
  rich: Wn,
  title: qn,
  description: Pn,
  bulletList: zn,
  bulletItem: Vn,
  bulletDot: Zn,
  bulletText: Un,
  action: Xn,
  actionText: Kn,
  tail: Yn
}, xe = 8;
function Ra(e) {
  const t = X(), n = C(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = Dn(), [l, c] = j(!1), d = i ? !!e.open : l, m = () => c(!0), h = () => c(!1), { refs: _, floatingStyles: f, isPositioned: u, placement: p } = St({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [$t(xe), Lt({ padding: xe }), jt({ padding: xe })],
    whileElementsMounted: Ct
  });
  M(() => {
    if (i || a || !d) return;
    function w(b) {
      const S = n.current;
      S && (b.target instanceof Node && S.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", w), () => document.removeEventListener("pointerdown", w);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), N = (w) => {
    w.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ E(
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
      onKeyDown: o ? void 0 : N,
      ref: (w) => {
        n.current = w;
        const b = w?.querySelector("[data-tooltip-anchor]");
        _.setReference(b ?? w);
      },
      children: [
        Gn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ E(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...f, visibility: u ? "visible" : "hidden" },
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
              e.variant === "rich" && /* @__PURE__ */ E(ce, { children: [
                /* @__PURE__ */ s("p", { className: D.title, children: e.title }),
                e.description && /* @__PURE__ */ s("p", { className: D.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ s("ul", { className: D.bulletList, children: e.bullets.map((w, b) => /* @__PURE__ */ E("li", { className: D.bulletItem, children: [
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
function Gn(e, t) {
  if (!Et(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Nt(n, { "aria-describedby": o || void 0 });
}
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
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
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
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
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
    d: "m4.5 12.75 6 6 9-13.5"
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
    d: "M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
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
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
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
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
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
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const _o = /* @__PURE__ */ v.forwardRef(uo);
function fo({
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
const mo = /* @__PURE__ */ v.forwardRef(fo);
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
    d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
  }));
}
const po = /* @__PURE__ */ v.forwardRef(ho);
function go({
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
const Ne = /* @__PURE__ */ v.forwardRef(go), bo = "_clear_1qww1_3", yo = "_hidden_1qww1_22", vo = "_wash_1qww1_28", wo = "_panel_1qww1_33", ko = "_icon_1qww1_48", oe = {
  clear: bo,
  hidden: yo,
  wash: vo,
  panel: wo,
  icon: ko
};
function Eo({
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
        oe.clear,
        e === "panel" ? oe.panel : oe.wash,
        n ? oe.hidden : "",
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
      children: /* @__PURE__ */ s(Ne, { className: oe.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const No = "_field_x0w5g_3", xo = "_input_x0w5g_28", So = "_slot_x0w5g_35", Co = "_label_x0w5g_36", $o = "_labelled_x0w5g_42", Lo = "_sizeMd_x0w5g_46", jo = "_sizeLg_x0w5g_51", Bo = "_insetEnd_x0w5g_58", Mo = "_surfaceWash_x0w5g_70", Ro = "_surfacePanel_x0w5g_74", Io = "_inputUi_x0w5g_115", Do = "_inputMono_x0w5g_122", To = "_control_x0w5g_162", Fo = "_floating_x0w5g_183", T = {
  field: No,
  input: xo,
  slot: So,
  label: Co,
  labelled: $o,
  sizeMd: Lo,
  sizeLg: jo,
  insetEnd: Bo,
  surfaceWash: Mo,
  surfacePanel: Ro,
  inputUi: Io,
  inputMono: Do,
  control: To,
  floating: Fo
}, Ao = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, Ia = ue(function({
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
  value: _,
  defaultValue: f,
  label: u,
  onInput: p,
  disabled: y,
  "aria-label": g,
  ...N
}, w) {
  const b = X(), S = m ?? (u ? b : void 0), P = String(_ ?? "").length > 0, [F, G] = j(
    () => String(f ?? "").length > 0
  ), k = _ !== void 0 ? P : F, $ = /* @__PURE__ */ s(
    "input",
    {
      ...N,
      ref: w,
      id: S,
      type: h,
      value: _,
      defaultValue: f,
      disabled: y,
      "aria-label": u ? void 0 : g,
      onInput: (R) => {
        _ === void 0 && G(R.currentTarget.value.length > 0), p?.(R);
      },
      className: [T.input, o === "mono" ? T.inputMono : T.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ E(
    "span",
    {
      className: [
        T.field,
        t === "lg" ? T.sizeLg : T.sizeMd,
        Ao[n],
        u ? T.labelled : "",
        u && k ? T.floating : "",
        a && !y || i ? T.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ E("span", { className: T.control, children: [
          $,
          /* @__PURE__ */ s("label", { className: T.label, htmlFor: S, children: u })
        ] }) : $,
        a && !y ? /* @__PURE__ */ s(Eo, { surface: n, label: l, hidden: !P, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), Ho = "_root_k3c5z_3", Oo = "_input_k3c5z_10", Wo = "_surfaceWash_k3c5z_27", qo = "_surfacePanel_k3c5z_31", Po = "_count_k3c5z_71", re = {
  root: Ho,
  input: Oo,
  surfaceWash: Wo,
  surfacePanel: qo,
  count: Po
};
function Da({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: i,
  "aria-describedby": a,
  ...l
}) {
  const c = X(), d = o ?? c, m = X(), h = String(i ?? "").length, _ = t && r != null, f = [a, _ ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ E("div", { className: [re.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": f,
        className: [re.input, e === "panel" ? re.surfacePanel : re.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ E("p", { id: m, className: re.count, children: [
      h,
      "/",
      r
    ] }) : null
  ] });
}
const zo = "_root_dxxim_3", Vo = "_rootFullWidth_dxxim_13", Zo = "_key_dxxim_17", Uo = "_keyBackspace_dxxim_54", Xo = "_backspaceIcon_dxxim_58", se = {
  root: zo,
  rootFullWidth: Vo,
  key: Zo,
  keyBackspace: Uo,
  backspaceIcon: Xo
}, Ko = [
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
function Ta({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [se.root, n && se.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Ko.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [se.key, i && se.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(to, { className: se.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function te(e) {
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
function Yo(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Go(e, t) {
  const n = Yo(e, t);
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
function Qo(e, t) {
  return te(Go(e, t));
}
function Jo(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function er(e, t) {
  return /^\d$/.test(t) ? te(`${e}${t}`) : te(e);
}
function tr(e) {
  return e ? e.includes(".") ? te(e) : te(`${e}.`) : "0.";
}
function nr(e) {
  return e ? te(e.slice(0, -1)) : "";
}
function Fa(e, t) {
  return t === "backspace" ? nr(e) : t === "." ? tr(e) : er(e, t);
}
function or(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const ct = "…", We = 8, qe = 4, Pe = 4, ze = 4, Ve = 6, Ze = 6;
function rr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= We + qe + 3 ? null : { prefix: "", head: t.slice(0, We), tail: t.slice(-qe) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Pe + ze ? null : { prefix: "0x", head: n.slice(0, Pe), tail: n.slice(-ze) };
  }
  return null;
}
function sr(e) {
  const t = rr(e);
  return t ? `${t.prefix}${t.head}${ct}${t.tail}` : e;
}
function ir(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function Aa(e) {
  const t = e.trim();
  return t.length <= Ve + Ze + 3 ? t : `${t.slice(0, Ve)}${ct}${t.slice(-Ze)}`;
}
const ar = 479, dt = `(max-width: ${ar}px)`;
function lr(e) {
  const t = window.matchMedia(dt);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function cr() {
  return window.matchMedia(dt).matches;
}
function dr() {
  return !1;
}
function ur() {
  return Le(lr, cr, dr);
}
function _r(e = typeof window > "u" ? "" : window.location.search) {
  const t = ur(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function fr() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ha() {
  const [e, t] = j(!1), n = we(() => {
    fr() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = we((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const mr = "_root_4e6qr_3", hr = "_keypad_4e6qr_10", pr = "_field_4e6qr_16", gr = "_measure_4e6qr_31", br = "_display_4e6qr_44", yr = "_input_4e6qr_45", vr = "_fieldHasValue_4e6qr_70", wr = "_displayActive_4e6qr_74", kr = "_displayError_4e6qr_79", Er = "_inputInert_4e6qr_100", Nr = "_caret_4e6qr_104", xr = "_caretError_4e6qr_123", Sr = "_describedBy_4e6qr_144", A = {
  root: mr,
  keypad: hr,
  field: pr,
  measure: gr,
  display: br,
  input: yr,
  fieldHasValue: vr,
  displayActive: wr,
  displayError: kr,
  inputInert: Er,
  caret: Nr,
  caretError: xr,
  describedBy: Sr
};
function Cr(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ue = 2, $r = 2;
function Lr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const h = e.value.slice(t) || "0", _ = l.measureText(h);
    return c - _.actualBoundingBoxLeft - Ue - $r;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Ue;
}
function Xe(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Oa = ue(function({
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
  const _ = _r(), u = (i === "auto" ? _ : i) === "keypad", p = X(), y = C(null), g = C(null), N = C(null), [w, b] = j(!1), [S, P] = j(0), [F, G] = j(null), k = Jo(t), $ = or(t), R = !!r, W = we(
    (L) => {
      y.current = L, Xe(h, L), Xe(l, L);
    },
    [h, l]
  ), z = C(!1);
  M(() => {
    if (z.current) return;
    if (!a || u) {
      z.current = !0;
      return;
    }
    const L = window.setTimeout(() => {
      z.current = !0;
      const V = y.current;
      V?.focus({ preventScroll: !0 }), V && document.activeElement === V && b(!0);
    }, 0);
    return () => window.clearTimeout(L);
  }, [a, u]);
  const I = we(() => {
    const L = y.current;
    if (!L) return;
    const V = Lr(L);
    P((ne) => Math.abs(ne - V) < 0.5 ? ne : V);
  }, []);
  return M(() => {
    if (!w) return;
    const L = () => {
      document.activeElement === y.current && I();
    };
    return document.addEventListener("selectionchange", L), () => document.removeEventListener("selectionchange", L);
  }, [w, I]), de(() => {
    w && I();
  }, [w, k, F, I]), de(() => {
    const L = g.current, V = N.current;
    if (!L || !V) return;
    const ne = () => {
      const fe = getComputedStyle(L), vt = (parseFloat(fe.paddingLeft) || 0) + (parseFloat(fe.paddingRight) || 0), wt = L.clientWidth - vt, kt = Number(fe.getPropertyValue("--semantic-component-amount-font-size")) || Number(fe.getPropertyValue("--primitives-fontSize-4xl")), Fe = Cr(V.scrollWidth, wt, kt);
      G((Ae) => Ae === Fe ? Ae : Fe);
    };
    ne();
    const Te = new ResizeObserver(ne);
    return Te.observe(L), () => Te.disconnect();
  }, [k]), /* @__PURE__ */ E(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? it.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ E(
          "span",
          {
            className: [A.field, $ ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: N, className: A.measure, "aria-hidden": !0, children: k || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, $ ? A.displayActive : "", R ? A.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: $ ? k : "0"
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
                  onChange: (L) => n(Qo(L.target.value, k)),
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
}), jr = "_container_1w8ub_3", Br = "_headerRow_1w8ub_10", Mr = "_stepName_1w8ub_16", Rr = "_stepCount_1w8ub_25", Ir = "_progressBar_1w8ub_34", Dr = "_segment_1w8ub_40", Tr = "_active_1w8ub_47", Fr = "_error_1w8ub_51", Ar = "_confirmed_1w8ub_55", Z = {
  container: jr,
  headerRow: Br,
  stepName: Mr,
  stepCount: Rr,
  progressBar: Ir,
  segment: Dr,
  active: Tr,
  error: Fr,
  confirmed: Ar
};
function Hr({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: r = !1
}) {
  const i = o ?? e[t - 1] ?? "", a = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ E("div", { className: Z.container, children: [
    /* @__PURE__ */ E("div", { className: Z.headerRow, children: [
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
const Or = "_srOnly_1kuax_3", Wr = {
  srOnly: Or
}, qr = 220, Pr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, zr = "_shell_1blb6_3", Vr = "_shellSimple_1blb6_20", Zr = "_shellImmersive_1blb6_29", Ur = "_headerImmersive_1blb6_34", Xr = "_headerSideSlot_1blb6_42", Kr = "_back_1blb6_43", Yr = "_headerCenter_1blb6_44", Gr = "_close_1blb6_48", Qr = "_contentImmersive_1blb6_54", Jr = "_contentExit_1blb6_60", es = "_stepBodyEnter_1blb6_67", ts = "_actionRowEnter_1blb6_68", ns = "_headerExit_1blb6_74", os = "_header_1blb6_34", rs = "_headerSimple_1blb6_116", ss = "_headerTitle_1blb6_138", is = "_backIcon_1blb6_186", as = "_headerNoSteps_1blb6_232", ls = "_logoSlot_1blb6_236", cs = "_logo_1blb6_236", ds = "_stepsWrap_1blb6_247", us = "_content_1blb6_54", _s = "_contentSimple_1blb6_263", fs = "_stepShell_1blb6_282", ms = "_stepShellFollowup_1blb6_290", hs = "_stepShellExit_1blb6_294", x = {
  shell: zr,
  shellSimple: Vr,
  shellImmersive: Zr,
  headerImmersive: Ur,
  headerSideSlot: Xr,
  back: Kr,
  headerCenter: Yr,
  close: Gr,
  contentImmersive: Qr,
  contentExit: Jr,
  stepBodyEnter: es,
  actionRowEnter: ts,
  headerExit: ns,
  header: os,
  headerSimple: rs,
  headerTitle: ss,
  backIcon: is,
  headerNoSteps: as,
  logoSlot: ls,
  logo: cs,
  stepsWrap: ds,
  content: us,
  contentSimple: _s,
  stepShell: fs,
  stepShellFollowup: ms,
  stepShellExit: hs
}, Wa = x.actionRowEnter, qa = x.stepBodyEnter;
function ps({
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
  closeButtonRef: _,
  children: f
}) {
  const u = C(null), p = _ ?? u, y = a === "simple", g = l === "immersive", N = [
    x.header,
    (i || y) && x.headerNoSteps,
    y && x.headerSimple,
    g && x.headerImmersive,
    m && x.headerExit
  ].filter(Boolean).join(" "), w = [
    x.shell,
    y && x.shellSimple,
    g && x.shellImmersive
  ].filter(Boolean).join(" "), b = [
    x.content,
    y && x.contentSimple,
    g && x.contentImmersive,
    m && x.contentExit
  ].filter(Boolean).join(" "), S = /* @__PURE__ */ s(
    Ee,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? x.close : void 0,
      icon: /* @__PURE__ */ s(Ne, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: h
    }
  );
  return /* @__PURE__ */ E("div", { className: w, style: m ? Pr : void 0, children: [
    /* @__PURE__ */ s("header", { className: N, children: y ? /* @__PURE__ */ E(ce, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: x.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(Jn, { className: x.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: x.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: x.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? Wr.srOnly : x.headerTitle, children: o }),
      S
    ] }) : /* @__PURE__ */ E(ce, { children: [
      /* @__PURE__ */ s("div", { className: x.logoSlot, children: /* @__PURE__ */ s(Bn, { variant: "mark", tone: "auto", className: x.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: x.stepsWrap, children: /* @__PURE__ */ s(
        Hr,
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
    /* @__PURE__ */ s("div", { className: b, children: f })
  ] });
}
function gs() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function bs({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = C(t);
  o.current = t;
  const r = C(e), i = C(e), a = C("idle"), l = C(null), [c, d] = j(e), [m, h] = j(t), [_, f] = j("idle"), [u, p] = j(!1);
  function y(N) {
    r.current = N, i.current = N, a.current = "idle", d(N), h(o.current), f("idle");
  }
  de(() => {
    if (n || gs()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", f("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, qr)));
  }, [e, n]), de(() => {
    _ === "idle" && e === c && h(t);
  }, [t, _, e, c]), M(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const g = [
    x.stepShell,
    _ === "exit" ? x.stepShellExit : "",
    u && _ !== "exit" ? x.stepShellFollowup : ""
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
let le = 0, ye = null;
function ys() {
  if (le += 1, le > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ye = {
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
function vs() {
  if (le = Math.max(0, le - 1), le > 0 || ye === null) return;
  const { body: e, documentElement: t } = document, n = ye;
  ye = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function Be(e) {
  M(() => {
    if (e)
      return ys(), vs;
  }, [e]);
}
const ee = [];
let ke = !1;
function ut(e) {
  if (e.key !== "Escape") return;
  const t = ee[ee.length - 1];
  t && (e.preventDefault(), t());
}
function ws() {
  ke || (ke = !0, document.addEventListener("keydown", ut));
}
function ks() {
  ee.length === 0 && ke && (document.removeEventListener("keydown", ut), ke = !1);
}
function Me(e, t = !0) {
  const n = C(e);
  n.current = e, M(() => {
    if (!t) return;
    const o = () => n.current();
    return ee.push(o), ws(), () => {
      const r = ee.indexOf(o);
      r >= 0 && ee.splice(r, 1), ks();
    };
  }, [t]);
}
const Es = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Ns(e) {
  return Array.from(e.querySelectorAll(Es)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function Re(e, t = !0) {
  M(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = Ns(e.current);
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
let ve = 0;
const $e = /* @__PURE__ */ new Set();
function xs(e) {
  return $e.add(e), () => $e.delete(e);
}
function Ke() {
  return ve;
}
function Ye() {
  $e.forEach((e) => e());
}
function Pa() {
  return ve += 1, Ye(), () => {
    ve = Math.max(0, ve - 1), Ye();
  };
}
function Ie() {
  return Le(xs, Ke, Ke);
}
function De(e) {
  const t = C(null);
  M(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ss = "_overlay_1erf4_3", Cs = "_overlaySkipEnter_1erf4_25", $s = "_overlayExiting_1erf4_30", Ls = "_dialog_1erf4_43", me = {
  overlay: Ss,
  overlaySkipEnter: Cs,
  overlayExiting: $s,
  dialog: Ls
};
function js({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = C(null), l = Ie(), c = l === 0;
  Be(!0), De(!0), Me(n, !t), Re(a, c && !t), M(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    me.overlay,
    r && me.overlaySkipEnter,
    t && me.overlayExiting
  ].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: me.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const Bs = "_root_r2z1w_4", Ms = "_slot_r2z1w_11", Rs = "_rootStack_r2z1w_18", he = {
  root: Bs,
  slot: Ms,
  rootStack: Rs
};
function pe({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    nn,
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
function za({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [he.root, o === "stack" && he.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ E("footer", { className: r, children: [
    /* @__PURE__ */ s(pe, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(pe, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ E("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: he.slot, children: /* @__PURE__ */ s(pe, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: he.slot, children: /* @__PURE__ */ s(pe, { action: e, fallback: "primary" }) })
  ] });
}
const Is = "_stepColumn_1wf9x_4", Ds = "_stepColumnFill_1wf9x_13", Ge = {
  stepColumn: Is,
  stepColumnFill: Ds
};
function Va({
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
  fill: _ = !1,
  children: f
}) {
  if (!e && !l) return null;
  const u = [Ge.stepColumn, _ && Ge.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(js, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    ps,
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
      children: c !== void 0 ? /* @__PURE__ */ s(bs, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: f }) }) : /* @__PURE__ */ s("div", { className: u, children: f })
    }
  ) });
}
const Ts = "_scrim_1mg36_3", Fs = "_scrimExit_1mg36_13", As = "_panel_1mg36_17", Hs = "_panelExit_1mg36_34", Os = "_header_1mg36_38", Ws = "_title_1mg36_50", qs = "_body_1mg36_64", K = {
  scrim: Ts,
  scrimExit: Fs,
  panel: As,
  panelExit: Hs,
  header: Os,
  title: Ws,
  body: qs
}, Qe = 240;
function Ps() {
  return typeof window > "u" ? Qe : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Qe;
}
function Za({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = C(null), [m, h] = j(e), [_, f] = j(!1), u = Ie(), p = u === 0;
  if (Be(e || _), De(m), Me(t, m && !_), Re(d, m && p), M(() => {
    if (e) {
      h(!0), f(!1);
      return;
    }
    if (!m) return;
    const g = Ps();
    if (g === 0) {
      h(!1), f(!1);
      return;
    }
    f(!0);
    const N = window.setTimeout(() => {
      h(!1), f(!1);
    }, g);
    return () => window.clearTimeout(N);
  }, [e, m]), M(() => {
    !m || _ || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [m, _, e, p]), !m) return null;
  const y = [K.panel, r, _ && K.panelExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, _ && K.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ E(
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
              n ? /* @__PURE__ */ E("div", { className: [K.header, i].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: c, className: K.title, children: n }),
                /* @__PURE__ */ s(
                  Ee,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(Ne, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const zs = "_scrim_1uked_3", Vs = "_scrimExit_1uked_17", Zs = "_sheet_1uked_21", Us = "_sheetExit_1uked_42", Xs = "_handleRow_1uked_46", Ks = "_handle_1uked_46", Ys = "_header_1uked_60", Gs = "_title_1uked_70", Qs = "_body_1uked_84", U = {
  scrim: zs,
  scrimExit: Vs,
  sheet: Zs,
  sheetExit: Us,
  handleRow: Xs,
  handle: Ks,
  header: Ys,
  title: Gs,
  body: Qs
}, Je = 320;
function Js() {
  return typeof window > "u" ? Je : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Je;
}
function Ua({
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
  const m = X(), h = C(null), [_, f] = j(e), [u, p] = j(!1), y = C(n);
  y.current = n;
  const g = Ie(), N = g === 0;
  if (Be(e || u), De(_), Me(t, _ && !u), Re(h, _ && N), M(() => {
    if (e) {
      f(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = Js();
    if (b === 0) {
      f(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const S = window.setTimeout(() => {
      f(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout(S);
  }, [e, _]), M(() => {
    !_ || u || !e || !N || h.current?.focus({ preventScroll: !0 });
  }, [_, u, e, N]), !_) return null;
  const w = [U.sheet, a, u && U.sheetExit].filter(Boolean).join(" ");
  return je(
    /* @__PURE__ */ s(
      "div",
      {
        className: [U.scrim, u && U.scrimExit].filter(Boolean).join(" "),
        role: "presentation",
        onClick: t,
        children: /* @__PURE__ */ E(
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
              o ? /* @__PURE__ */ E("div", { className: [U.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: m, className: U.title, children: o }),
                i ? /* @__PURE__ */ s(
                  Ee,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(Ne, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const ei = "_surface_1iaqz_1", ti = "_pass_1iaqz_13", ni = "_hero_1iaqz_20", oi = "_featured_1iaqz_29", ri = "_subtle_1iaqz_34", si = "_item_1iaqz_39", ii = "_subtlePanel_1iaqz_44", ai = "_itemPanel_1iaqz_48", ie = {
  surface: ei,
  pass: ti,
  hero: ni,
  featured: oi,
  subtle: ri,
  item: si,
  subtlePanel: ii,
  itemPanel: ai
};
function _t({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    ie.surface,
    ie[e],
    a && e === "subtle" && ie.subtlePanel,
    a && e === "item" && ie.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: ie.pass, children: r }) });
}
const li = "_row_at4c5_4", ci = "_interactive_at4c5_24", di = "_copy_at4c5_28", ui = "_title_at4c5_36", _i = "_subtitle_at4c5_37", fi = "_trailing_at4c5_59", mi = "_wash_at4c5_65", hi = "_panel_at4c5_69", Y = {
  row: li,
  interactive: ci,
  copy: di,
  title: ui,
  subtitle: _i,
  trailing: fi,
  wash: mi,
  panel: hi
};
function Xa({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  surface: r = "wash",
  onClick: i,
  href: a,
  className: l
}) {
  const c = a != null || i != null, d = [Y.row, c && Y.interactive, Y[r], l].filter(Boolean).join(" ");
  return /* @__PURE__ */ E(
    _t,
    {
      as: a != null ? "a" : c ? "button" : "div",
      level: "subtle",
      surface: r,
      className: d,
      href: a,
      type: a == null && c ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ E("span", { className: Y.copy, children: [
          /* @__PURE__ */ s("span", { className: Y.title, children: t }),
          n != null ? /* @__PURE__ */ s("span", { className: Y.subtitle, children: n }) : null
        ] }),
        o != null ? /* @__PURE__ */ s("span", { className: Y.trailing, children: o }) : null
      ]
    }
  );
}
const pi = "_notice_1kjg4_1", gi = "_icon_1kjg4_13", bi = "_info_1kjg4_25", yi = "_warning_1kjg4_29", vi = "_error_1kjg4_33", wi = "_copy_1kjg4_37", ki = "_title_1kjg4_46", Ei = "_action_1kjg4_50", J = {
  notice: pi,
  icon: gi,
  info: bi,
  warning: yi,
  error: vi,
  copy: wi,
  title: ki,
  action: Ei
}, Ni = {
  info: _o,
  warning: co,
  error: ao
};
function Ka({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = Ni[e], a = e === "error", l = [J.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ E(
    _t,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [J.icon, J[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ E("span", { className: J.copy, children: [
          t ? /* @__PURE__ */ s(Ce, { as: "span", variant: "ui-body-sm", className: J.title, children: t }) : null,
          /* @__PURE__ */ s(Ce, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: J.action, children: o }) : null
      ]
    }
  );
}
function Ya({ address: e, className: t }) {
  const n = sr(e);
  return /* @__PURE__ */ s(Ce, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const xi = "_root_10lop_1", Si = "_group_10lop_15", et = {
  root: xi,
  group: Si
};
function Ga({ value: e, className: t }) {
  const n = [et.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: ir(e).map((o, r) => /* @__PURE__ */ s("span", { className: et.group, children: o }, r)) });
}
const Ci = "_copy_in4cf_1", $i = "_icon_in4cf_25", Li = "_copied_in4cf_30", ge = {
  copy: Ci,
  icon: $i,
  copied: Li
}, ji = 2e3;
function Qa({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = j(!1), a = C(null);
  M(() => () => {
    a.current && clearTimeout(a.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => i(!1), ji);
  }
  const c = [ge.copy, r && ge.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(oo, { className: ge.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(so, { className: ge.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const _e = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, Bi = _e["balance-roll-start"], Mi = _e["balance-roll"], ft = _e["balance-stagger"], tt = _e["balance-fold"], Ri = _e["balance-settle"];
function Ii() {
  return Bi;
}
function mt() {
  return Mi;
}
const Di = "_root_1ps7r_3", Ti = "_digitColumn_1ps7r_13", Fi = "_digitTrack_1ps7r_21", Ai = "_digitTrackRoll_1ps7r_28", Hi = "_digitHidden_1ps7r_37", Oi = "_digitVisible_1ps7r_41", Wi = "_digitCell_1ps7r_46", qi = "_separator_1ps7r_53", Pi = "_separatorVisible_1ps7r_61", zi = "_paddingFold_1ps7r_70", Vi = "_collapsed_1ps7r_75", H = {
  root: Di,
  digitColumn: Ti,
  digitTrack: Fi,
  digitTrackRoll: Ai,
  digitHidden: Hi,
  digitVisible: Oi,
  digitCell: Wi,
  separator: qi,
  separatorVisible: Pi,
  paddingFold: zi,
  collapsed: Vi
}, ht = 1;
function nt(e) {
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
function ot(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function rt(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function pt(e, t, n) {
  if (t !== "fromValue" || !n)
    return nt(e).map((u, p, y) => {
      const g = y.slice(0, p).filter((N) => N.type === "digit").length;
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
  const o = ot(n), r = ot(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const m = a > 0 ? `${rt(r.intDigits)}.${"0".repeat(a)}` : rt(r.intDigits), h = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let f = 0;
  return nt(m).map((u) => {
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
function Zi(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - tt + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${tt}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function gt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Ri;
}
function Ja(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = mt(),
  digitStaggerMs: r = ft
} = {}) {
  const i = pt(e, t, n).filter((a) => a.type === "digit");
  return gt(i.length, o, r);
}
function Ui(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + ht * 10 + n;
}
function Xi() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ki({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = Ui(e, t), m = o ? d : c, h = o && d !== c;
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
          children: Array.from({ length: (ht + 2) * 10 }, (_, f) => /* @__PURE__ */ s("span", { className: H.digitCell, children: f % 10 }, f))
        }
      )
    }
  );
}
function el({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = Ii(),
  rollDurationMs: l = mt(),
  digitStaggerMs: c = ft,
  onRollEnd: d
}) {
  const m = Xi(), h = n && !m, [_, f] = j(!h || o === "fromValue"), [u, p] = j(!1), y = st(
    () => pt(e, o, r),
    [e, o, r]
  );
  M(() => {
    if (!h) {
      f(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      f(!0), p(!1);
      let P = 0;
      const F = window.requestAnimationFrame(() => {
        P = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(P);
      };
    }
    f(!1), p(!1);
    const b = i === 0 ? a : 0, S = window.setTimeout(() => {
      f(!0), p(!0);
    }, b);
    return () => window.clearTimeout(S);
  }, [h, o, a, i, e, r]);
  const g = C(d);
  M(() => {
    g.current = d;
  });
  const N = y.filter((b) => b.type === "digit").length;
  M(() => {
    if (!h) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      gt(N, l, c)
    );
    return () => window.clearTimeout(b);
  }, [h, u, l, c, N]);
  const w = [H.root, t].filter(Boolean).join(" ");
  return h ? /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: y.map((b) => {
    const S = Zi(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      Ki,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: S
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, _ && H.separatorVisible, S?.className].filter(Boolean).join(" "),
        style: S?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: e });
}
const Yi = "_glyph_8bioo_1", Gi = {
  glyph: Yi
};
function tl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    Ee,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: Gi.glyph, children: n ? /* @__PURE__ */ s(po, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(mo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const bt = ue(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ae("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ae(xt, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return ae(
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
bt.displayName = "BaseIcon";
const Qi = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = ue(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? ae(
        bt,
        { fallback: a, ...l, ref: c },
        yt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function yt(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? yt(i) : void 0;
    return ae(o, c, d);
  });
}
const Ji = {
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
}, ea = Qi("TokenUSDC", Ji), ta = "_badge_qlmjk_1", na = "_md_qlmjk_10", oa = "_sm_qlmjk_15", ra = "_icon_qlmjk_20", be = {
  badge: ta,
  md: na,
  sm: oa,
  icon: ra
};
function nl({ size: e = "md", className: t }) {
  const n = [be.badge, e === "sm" ? be.sm : be.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(ea, { variant: "branded", className: be.icon }) });
}
const sa = "_tag_8jmbz_1", ia = "_dot_8jmbz_18", aa = "_active_8jmbz_25", la = "_warning_8jmbz_26", ca = "_error_8jmbz_27", da = "_neutral_8jmbz_28", ua = "_lavender_8jmbz_29", Se = {
  tag: sa,
  dot: ia,
  active: aa,
  warning: la,
  error: ca,
  neutral: da,
  lavender: ua
};
function ol({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ E("span", { className: [Se.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Se.dot, Se[t]].join(" ") }),
    e
  ] });
}
const _a = "_track_6g3ol_1", fa = "_trackWash_6g3ol_11", ma = "_trackPanel_6g3ol_15", ha = "_trackSm_6g3ol_19", pa = "_trackMd_6g3ol_24", ga = "_trackScroll_6g3ol_28", ba = "_scroller_6g3ol_34", ya = "_scrollerFadeEnd_6g3ol_45", va = "_scrollerFadeStart_6g3ol_46", wa = "_scrollerFadeBoth_6g3ol_47", ka = "_scrollRow_6g3ol_98", Ea = "_indicator_6g3ol_105", Na = "_indicatorScroll_6g3ol_117", xa = "_tab_6g3ol_133", Sa = "_tabScroll_6g3ol_153", Ca = "_tabSm_6g3ol_158", $a = "_tabMd_6g3ol_168", B = {
  track: _a,
  trackWash: fa,
  trackPanel: ma,
  trackSm: ha,
  trackMd: pa,
  trackScroll: ga,
  scroller: ba,
  scrollerFadeEnd: ya,
  scrollerFadeStart: va,
  scrollerFadeBoth: wa,
  scrollRow: ka,
  indicator: Ea,
  indicatorScroll: Na,
  tab: xa,
  tabScroll: Sa,
  tabSm: Ca,
  tabMd: $a
};
function rl({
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
  const d = C(null), m = C(null), h = C(null), _ = C([]), [f, u] = j({ left: 0, width: 0 }), [p, y] = j({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((k) => k.id === t)
  ), N = Math.max(e.length, 1), w = r === "scroll";
  de(() => {
    if (!w) return;
    function k() {
      const I = _.current[g];
      I && u({ left: I.offsetLeft, width: I.offsetWidth });
    }
    function $() {
      const I = m.current;
      if (!I) return;
      const L = I.scrollWidth - I.clientWidth;
      y({
        start: I.scrollLeft > 1,
        end: L - I.scrollLeft > 1
      });
    }
    k(), $();
    const R = h.current, W = m.current;
    if (!R || !W || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      k(), $();
    });
    return z.observe(R), z.observe(W), W.addEventListener("scroll", $, { passive: !0 }), () => {
      z.disconnect(), W.removeEventListener("scroll", $);
    };
  }, [w, e, g, o]), M(() => {
    const k = d.current, $ = _.current[g];
    !k || !$ || k.contains(document.activeElement) && ($.focus(), w && $.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [w, g]);
  function b(k) {
    const $ = e[k];
    $ && n($.id);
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
    B.track,
    i === "panel" ? B.trackPanel : B.trackWash,
    w ? B.trackScroll : o === "sm" ? B.trackSm : B.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", G = e.map((k, $) => {
    const R = k.id === t, W = F ? `${a}-${k.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          _.current[$] = z;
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
          B.tab,
          o === "sm" ? B.tabSm : B.tabMd,
          w && B.tabScroll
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
      style: { "--segment-count": N },
      children: w ? /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: [
            B.scroller,
            p.start && p.end && B.scrollerFadeBoth,
            p.start && !p.end && B.scrollerFadeStart,
            !p.start && p.end && B.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ E("div", { ref: h, className: B.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [B.indicator, B.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${f.left}px)`,
                  width: f.width
                },
                "aria-hidden": !0
              }
            ),
            G
          ] })
        }
      ) : /* @__PURE__ */ E(ce, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: B.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        G
      ] })
    }
  );
}
const sl = it.shake;
export {
  Ya as Address,
  Ga as AddressGroups,
  Oa as AmountInput,
  Bn as ArmadaLogo,
  Je as BOTTOM_SHEET_EXIT_MS,
  Ua as BottomSheet,
  nn as Button,
  Eo as ClearButton,
  Qa as CopyButton,
  za as FlowFooter,
  js as FlowModalOverlay,
  Va as FlowShell,
  Ee as IconButton,
  Xa as ListRow,
  ar as MOBILE_LAYOUT_MAX_WIDTH_PX,
  dt as MOBILE_LAYOUT_QUERY,
  ps as ModalShell,
  bs as ModalStepSwitch,
  Ka as Notice,
  Ta as NumericKeypad,
  el as RollingBalanceValue,
  Qe as SIDE_PANEL_EXIT_MS,
  rl as SegmentedControl,
  Za as SidePanel,
  at as Spinner,
  Hr as Steps,
  _t as Surface,
  ol as Tag,
  Ce as Text,
  Da as TextArea,
  Ia as TextField,
  tl as ThemeToggle,
  nl as TokenBadge,
  Ra as Tooltip,
  nr as applyKeypadBackspace,
  tr as applyKeypadDecimal,
  er as applyKeypadDigit,
  Fa as applyKeypadKey,
  Js as bottomSheetExitMs,
  Jo as formatAmountInputDisplay,
  Aa as formatHash,
  ir as groupAddress,
  or as hasActiveAmount,
  sl as incompleteCtaShakeClass,
  Wa as modalActionRowEnter,
  qa as modalStepBodyEnter,
  Pa as registerNestedDialog,
  Ja as rollSettleMs,
  Qo as sanitizeAmountEdit,
  te as sanitizeAmountInput,
  sr as shortAddress,
  Ps as sidePanelExitMs,
  rr as splitAddressForDisplay,
  _r as useAmountEntryMode,
  Be as useBodyScrollLock,
  Me as useEscapeKey,
  Re as useFocusTrap,
  ur as useMobileLayout,
  Ie as useNestedDialogCount,
  Ha as useNudgeShake,
  De as useRestoreFocus
};
