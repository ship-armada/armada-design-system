import { jsx as s, jsxs as x, Fragment as ue } from "react/jsx-runtime";
import * as v from "react";
import { useMemo as it, forwardRef as fe, useId as X, useSyncExternalStore as Se, useRef as S, useState as j, useEffect as B, isValidElement as $t, cloneElement as Lt, useCallback as Ne, useLayoutEffect as _e, createElement as ce, Fragment as jt } from "react";
import { useFloating as Bt, autoUpdate as It, offset as Mt, flip as Rt, shift as Dt } from "@floating-ui/react";
import { createPortal as Ce } from "react-dom";
const Tt = "_shake_1hdv3_2", at = {
  shake: Tt
}, Ft = "_spinner_1ijdj_3", At = "_ring_1ijdj_10", Ht = "_md_1ijdj_14", Ot = "_sm_1ijdj_24", Wt = "_lavender_1ijdj_34", qt = "_current_1ijdj_38", Pt = "_tick_1ijdj_42", zt = "_tickSweep_1ijdj_1", J = {
  spinner: Ft,
  ring: At,
  md: Ht,
  sm: Ot,
  lavender: Wt,
  current: qt,
  tick: Pt,
  tickSweep: zt,
  static: "_static_1ijdj_92"
}, Vt = { sm: 12, md: 24 };
function lt({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Vt[e], r = it(() => Array.from({ length: o }, (a, l) => l), [o]), i = [J.spinner, J[e], J[t], n === "static" ? J.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "span",
    {
      className: i,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ s("span", { className: J.ring, children: r.map((a) => /* @__PURE__ */ s("span", { className: J.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Zt = "_btn_sjdk7_4", Ut = "_sm_sjdk7_28", Xt = "_md_sjdk7_35", Kt = "_lg_sjdk7_42", Yt = "_leading_sjdk7_49", Gt = "_trailing_sjdk7_52", Qt = "_icon_sjdk7_56", Jt = "_primary_sjdk7_80", en = "_hero_sjdk7_85", tn = "_secondary_sjdk7_95", nn = "_panel_sjdk7_100", on = "_ghost_sjdk7_105", rn = "_loading_sjdk7_110", sn = "_notReady_sjdk7_115", an = "_disabled_sjdk7_120", O = {
  btn: Zt,
  sm: Ut,
  md: Xt,
  lg: Kt,
  leading: Yt,
  trailing: Gt,
  icon: Qt,
  primary: Jt,
  hero: en,
  secondary: tn,
  panel: nn,
  ghost: on,
  loading: rn,
  notReady: sn,
  disabled: an
};
function ln({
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
  href: f,
  target: m,
  rel: _,
  onClick: h,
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
  ].filter(Boolean).join(" "), w = (C) => {
    if (a || l) {
      C.preventDefault();
      return;
    }
    if (c) {
      C.preventDefault(), d?.();
      return;
    }
    h?.();
  }, b = /* @__PURE__ */ x(ue, { children: [
    r != null ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ s("span", { children: o }),
    y ? /* @__PURE__ */ s("span", { className: O.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ s(lt, { size: "sm", tone: "current" }) : i }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ s(
    "a",
    {
      className: N,
      href: l ? void 0 : f,
      target: m,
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
const cn = "_button_2bqdl_4", dn = "_circle_2bqdl_22", un = "_sm_2bqdl_36", _n = "_md_2bqdl_52", fn = "_lg_2bqdl_57", mn = "_icon_2bqdl_62", hn = "_label_2bqdl_87", pn = "_primary_2bqdl_91", gn = "_hero_2bqdl_96", bn = "_secondary_2bqdl_106", yn = "_panel_2bqdl_111", vn = "_ghost_2bqdl_116", wn = "_loading_2bqdl_121", kn = "_notReady_2bqdl_126", xn = "_disabled_2bqdl_131", q = {
  button: cn,
  circle: dn,
  sm: un,
  md: _n,
  lg: fn,
  icon: mn,
  label: hn,
  primary: pn,
  hero: gn,
  secondary: bn,
  panel: yn,
  ghost: vn,
  loading: wn,
  notReady: kn,
  disabled: xn
}, me = fe(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: r,
  label: i,
  "aria-label": a,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: f,
  onClick: m,
  type: _ = "button",
  className: h
}, u) {
  const p = d && !c, y = [
    q.button,
    q[t],
    q[n],
    o === "panel" && q.panel,
    l && q.loading,
    c && q.disabled,
    p && !l && q.notReady,
    h ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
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
          N.preventDefault(), f?.();
          return;
        }
        m?.();
      },
      disabled: c,
      "aria-label": a,
      "aria-disabled": p ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ s("span", { className: q.circle, children: /* @__PURE__ */ s("span", { className: q.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ s(lt, { size: "sm", tone: "current" }) : r }) }),
        i !== void 0 ? /* @__PURE__ */ s("span", { className: `${q.label} armada-text-ui-label-md`, children: i }) : null
      ]
    }
  );
});
function Nn(e) {
  return `armada-text-${e}`;
}
const En = "_root_14vmn_3", Sn = "_primary_14vmn_7", Cn = "_secondary_14vmn_11", $n = "_muted_14vmn_15", We = {
  root: En,
  primary: Sn,
  secondary: Cn,
  muted: $n
};
function Re({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...r
}) {
  const i = [Nn(e), We.root, We[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(t, { className: i, ...r });
}
const Ln = "_gem_11k5t_3", jn = "_deep_11k5t_10", Bn = "_current_11k5t_17", In = "_auto_11k5t_24", Mn = "_wordmark_11k5t_31", qe = {
  gem: Ln,
  deep: jn,
  current: Bn,
  auto: In,
  wordmark: Mn
}, Rn = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Dn = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Tn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: r = !1
}) {
  const i = `${X().replace(/:/g, "")}-sunrise`, a = `url(#${i})`, l = [qe[t], o].filter(Boolean).join(" ");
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
        Rn.map((d) => /* @__PURE__ */ s("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ s("path", { d: Dn, className: qe.wordmark }) : null,
        /* @__PURE__ */ s("defs", { children: /* @__PURE__ */ x("linearGradient", { id: i, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ s("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ s("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ s("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ct = "(hover: hover) and (pointer: fine)";
function Fn(e) {
  const t = window.matchMedia(ct);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function An() {
  return window.matchMedia(ct).matches;
}
function Hn() {
  return !0;
}
function On() {
  return Se(Fn, An, Hn);
}
const Wn = "_wrapper_g3fmr_4", qn = "_tooltip_g3fmr_10", Pn = "_enter_g3fmr_30", zn = "_centered_g3fmr_47", Vn = "_centeredText_g3fmr_58", Zn = "_rich_g3fmr_69", Un = "_title_g3fmr_77", Xn = "_description_g3fmr_85", Kn = "_bulletList_g3fmr_94", Yn = "_bulletItem_g3fmr_103", Gn = "_bulletDot_g3fmr_109", Qn = "_bulletText_g3fmr_118", Jn = "_action_g3fmr_126", eo = "_actionText_g3fmr_142", to = "_tail_g3fmr_154", D = {
  wrapper: Wn,
  tooltip: qn,
  enter: Pn,
  centered: zn,
  centeredText: Vn,
  rich: Zn,
  title: Un,
  description: Xn,
  bulletList: Kn,
  bulletItem: Yn,
  bulletDot: Gn,
  bulletText: Qn,
  action: Jn,
  actionText: eo,
  tail: to
}, Ie = 8;
function Za(e) {
  const t = X(), n = S(null), o = e.variant === "action", r = e.variant === "centered" && e.announce, i = e.open !== void 0, a = On(), [l, c] = j(!1), d = i ? !!e.open : l, f = () => c(!0), m = () => c(!1), { refs: _, floatingStyles: h, isPositioned: u, placement: p } = Bt({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Mt(Ie), Rt({ padding: Ie }), Dt({ padding: Ie })],
    whileElementsMounted: It
  });
  B(() => {
    if (i || a || !d) return;
    function w(b) {
      const C = n.current;
      C && (b.target instanceof Node && C.contains(b.target) || c(!1));
    }
    return document.addEventListener("pointerdown", w), () => document.removeEventListener("pointerdown", w);
  }, [i, a, d]);
  const [y, g = "center"] = p.split("-"), N = (w) => {
    w.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ x(
    "div",
    {
      className: [D.wrapper, e.className].filter(Boolean).join(" "),
      onMouseEnter: !i && a ? f : void 0,
      onMouseLeave: !i && a ? m : void 0,
      onClick: !i && !a ? () => c((w) => !w) : void 0,
      onFocus: !i && a && !o ? f : void 0,
      onBlur: !i && a && !o ? m : void 0,
      onFocusCapture: !i && a && o ? f : void 0,
      onBlurCapture: !i && a && o ? m : void 0,
      onKeyDown: o ? void 0 : N,
      ref: (w) => {
        n.current = w;
        const b = w?.querySelector("[data-tooltip-anchor]");
        _.setReference(b ?? w);
      },
      children: [
        no(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ x(
          "div",
          {
            id: t,
            ref: _.setFloating,
            style: { ...h, visibility: u ? "visible" : "hidden" },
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
              e.variant === "rich" && /* @__PURE__ */ x(ue, { children: [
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
function no(e, t) {
  if (!$t(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Lt(n, { "aria-describedby": o || void 0 });
}
function oo({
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
const ro = /* @__PURE__ */ v.forwardRef(oo);
function so({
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
const io = /* @__PURE__ */ v.forwardRef(so);
function ao({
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
const lo = /* @__PURE__ */ v.forwardRef(ao);
function co({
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
const uo = /* @__PURE__ */ v.forwardRef(co);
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
    d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
  }));
}
const fo = /* @__PURE__ */ v.forwardRef(_o);
function mo({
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
const ho = /* @__PURE__ */ v.forwardRef(mo);
function po({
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
const go = /* @__PURE__ */ v.forwardRef(po);
function bo({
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
const yo = /* @__PURE__ */ v.forwardRef(bo);
function vo({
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
const wo = /* @__PURE__ */ v.forwardRef(vo);
function ko({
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
const he = /* @__PURE__ */ v.forwardRef(ko), xo = "_clear_1qww1_3", No = "_hidden_1qww1_22", Eo = "_wash_1qww1_28", So = "_panel_1qww1_33", Co = "_icon_1qww1_48", se = {
  clear: xo,
  hidden: No,
  wash: Eo,
  panel: So,
  icon: Co
};
function $o({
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
        o?.(), i?.(d);
      },
      children: /* @__PURE__ */ s(he, { className: se.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const Lo = "_field_x0w5g_3", jo = "_input_x0w5g_28", Bo = "_slot_x0w5g_35", Io = "_label_x0w5g_36", Mo = "_labelled_x0w5g_42", Ro = "_sizeMd_x0w5g_46", Do = "_sizeLg_x0w5g_51", To = "_insetEnd_x0w5g_58", Fo = "_surfaceWash_x0w5g_70", Ao = "_surfacePanel_x0w5g_74", Ho = "_inputUi_x0w5g_115", Oo = "_inputMono_x0w5g_122", Wo = "_control_x0w5g_162", qo = "_floating_x0w5g_183", T = {
  field: Lo,
  input: jo,
  slot: Bo,
  label: Io,
  labelled: Mo,
  sizeMd: Ro,
  sizeLg: Do,
  insetEnd: To,
  surfaceWash: Fo,
  surfacePanel: Ao,
  inputUi: Ho,
  inputMono: Oo,
  control: Wo,
  floating: qo
}, Po = {
  wash: T.surfaceWash,
  panel: T.surfacePanel
}, Ua = fe(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: r,
  trailing: i,
  clearable: a = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  className: d,
  id: f,
  type: m = "text",
  value: _,
  defaultValue: h,
  label: u,
  onInput: p,
  disabled: y,
  "aria-label": g,
  ...N
}, w) {
  const b = X(), C = f ?? (u ? b : void 0), P = String(_ ?? "").length > 0, [F, Q] = j(
    () => String(h ?? "").length > 0
  ), k = _ !== void 0 ? P : F, $ = /* @__PURE__ */ s(
    "input",
    {
      ...N,
      ref: w,
      id: C,
      type: m,
      value: _,
      defaultValue: h,
      disabled: y,
      "aria-label": u ? void 0 : g,
      onInput: (M) => {
        _ === void 0 && Q(M.currentTarget.value.length > 0), p?.(M);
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
        Po[n],
        u ? T.labelled : "",
        u && k ? T.floating : "",
        a && !y || i ? T.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: r }) : null,
        u ? /* @__PURE__ */ x("span", { className: T.control, children: [
          $,
          /* @__PURE__ */ s("label", { className: T.label, htmlFor: C, children: u })
        ] }) : $,
        a && !y ? /* @__PURE__ */ s($o, { surface: n, label: l, hidden: !P, onClear: c }) : null,
        i ? /* @__PURE__ */ s("span", { className: T.slot, "aria-hidden": !0, children: i }) : null
      ]
    }
  );
}), zo = "_root_k3c5z_3", Vo = "_input_k3c5z_10", Zo = "_surfaceWash_k3c5z_27", Uo = "_surfacePanel_k3c5z_31", Xo = "_count_k3c5z_71", ie = {
  root: zo,
  input: Vo,
  surfaceWash: Zo,
  surfacePanel: Uo,
  count: Xo
};
function Xa({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: r,
  value: i,
  "aria-describedby": a,
  ...l
}) {
  const c = X(), d = o ?? c, f = X(), m = String(i ?? "").length, _ = t && r != null, h = [a, _ ? f : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ x("div", { className: [ie.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ s(
      "textarea",
      {
        ...l,
        id: d,
        value: i,
        maxLength: r,
        "aria-describedby": h,
        className: [ie.input, e === "panel" ? ie.surfacePanel : ie.surfaceWash].join(" ")
      }
    ),
    _ ? /* @__PURE__ */ x("p", { id: f, className: ie.count, children: [
      m,
      "/",
      r
    ] }) : null
  ] });
}
const Ko = "_root_dxxim_3", Yo = "_rootFullWidth_dxxim_13", Go = "_key_dxxim_17", Qo = "_keyBackspace_dxxim_54", Jo = "_backspaceIcon_dxxim_58", ae = {
  root: Ko,
  rootFullWidth: Yo,
  key: Go,
  keyBackspace: Qo,
  backspaceIcon: Jo
}, er = [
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
function Ka({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [ae.root, n && ae.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: o, role: "group", "aria-label": "Amount keypad", children: er.map((r) => {
    const i = r === "backspace";
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: [ae.key, i && ae.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(r),
        "aria-label": i ? "Delete" : r === "." ? "Decimal point" : r,
        children: i ? /* @__PURE__ */ s(io, { className: ae.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : r
      },
      r
    );
  }) });
}
function oe(e) {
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
function tr(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function nr(e, t) {
  const n = tr(e, t);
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
function or(e, t) {
  return oe(nr(e, t));
}
function rr(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function sr(e, t) {
  return /^\d$/.test(t) ? oe(`${e}${t}`) : oe(e);
}
function ir(e) {
  return e ? e.includes(".") ? oe(e) : oe(`${e}.`) : "0.";
}
function ar(e) {
  return e ? oe(e.slice(0, -1)) : "";
}
function Ya(e, t) {
  return t === "backspace" ? ar(e) : t === "." ? ir(e) : sr(e, t);
}
function lr(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const dt = "…", Pe = 8, ze = 4, Ve = 4, Ze = 4, Ue = 6, Xe = 6;
function cr(e) {
  const t = e.trim();
  if (t.startsWith("0zk"))
    return t.length <= Pe + ze + 3 ? null : { prefix: "", head: t.slice(0, Pe), tail: t.slice(-ze) };
  if (t.startsWith("0x")) {
    const n = t.slice(2);
    return n.length <= Ve + Ze ? null : { prefix: "0x", head: n.slice(0, Ve), tail: n.slice(-Ze) };
  }
  return null;
}
function dr(e) {
  const t = cr(e);
  return t ? `${t.prefix}${t.head}${dt}${t.tail}` : e;
}
function ur(e, t = 4) {
  const n = e.trim(), o = [];
  for (let r = 0; r < n.length; r += t) o.push(n.slice(r, r + t));
  return o;
}
function Ga(e) {
  const t = e.trim();
  return t.length <= Ue + Xe + 3 ? t : `${t.slice(0, Ue)}${dt}${t.slice(-Xe)}`;
}
const _r = 479, ut = `(max-width: ${_r}px)`;
function fr(e) {
  const t = window.matchMedia(ut);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function mr() {
  return window.matchMedia(ut).matches;
}
function hr() {
  return !1;
}
function pr() {
  return Se(fr, mr, hr);
}
function gr(e = typeof window > "u" ? "" : window.location.search) {
  const t = pr(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function br() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Qa() {
  const [e, t] = j(!1), n = Ne(() => {
    br() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = Ne((r) => {
    r.target === r.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const yr = "_root_4e6qr_3", vr = "_keypad_4e6qr_10", wr = "_field_4e6qr_16", kr = "_measure_4e6qr_31", xr = "_display_4e6qr_44", Nr = "_input_4e6qr_45", Er = "_fieldHasValue_4e6qr_70", Sr = "_displayActive_4e6qr_74", Cr = "_displayError_4e6qr_79", $r = "_inputInert_4e6qr_100", Lr = "_caret_4e6qr_104", jr = "_caretError_4e6qr_123", Br = "_describedBy_4e6qr_144", A = {
  root: yr,
  keypad: vr,
  field: wr,
  measure: kr,
  display: xr,
  input: Nr,
  fieldHasValue: Er,
  displayActive: Sr,
  displayError: Cr,
  inputInert: $r,
  caret: Lr,
  caretError: jr,
  describedBy: Br
};
function Ir(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const Ke = 2, Mr = 2;
function Rr(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), r = Number.parseFloat(o.fontSize), i = Number.isFinite(r) ? r * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -i;
  if (!n) {
    const m = e.value.slice(t) || "0", _ = l.measureText(m);
    return c - _.actualBoundingBoxLeft - Ke - Mr;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + Ke;
}
function Ye(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Ja = fe(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: r,
  mode: i = "auto",
  focusOnOpen: a = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: f
}, m) {
  const _ = gr(), u = (i === "auto" ? _ : i) === "keypad", p = X(), y = S(null), g = S(null), N = S(null), [w, b] = j(!1), [C, P] = j(0), [F, Q] = j(null), k = rr(t), $ = lr(t), M = !!r, W = Ne(
    (L) => {
      y.current = L, Ye(m, L), Ye(l, L);
    },
    [m, l]
  ), z = S(!1);
  B(() => {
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
  const R = Ne(() => {
    const L = y.current;
    if (!L) return;
    const V = Rr(L);
    P((re) => Math.abs(re - V) < 0.5 ? re : V);
  }, []);
  return B(() => {
    if (!w) return;
    const L = () => {
      document.activeElement === y.current && R();
    };
    return document.addEventListener("selectionchange", L), () => document.removeEventListener("selectionchange", L);
  }, [w, R]), _e(() => {
    w && R();
  }, [w, k, F, R]), _e(() => {
    const L = g.current, V = N.current;
    if (!L || !V) return;
    const re = () => {
      const ge = getComputedStyle(L), Et = (parseFloat(ge.paddingLeft) || 0) + (parseFloat(ge.paddingRight) || 0), St = L.clientWidth - Et, Ct = Number(ge.getPropertyValue("--semantic-component-amount-font-size")) || Number(ge.getPropertyValue("--primitives-fontSize-4xl")), He = Ir(V.scrollWidth, St, Ct);
      Q((Oe) => Oe === He ? Oe : He);
    };
    re();
    const Ae = new ResizeObserver(re);
    return Ae.observe(L), () => Ae.disconnect();
  }, [k]), /* @__PURE__ */ x(
    "div",
    {
      ref: g,
      className: [A.root, u ? A.keypad : "", c ? at.shake : "", f].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ x(
          "span",
          {
            className: [A.field, $ ? A.fieldHasValue : ""].filter(Boolean).join(" "),
            style: F === null ? void 0 : { "--amount-font-size": String(F) },
            children: [
              /* @__PURE__ */ s("span", { ref: N, className: A.measure, "aria-hidden": !0, children: k || "0" }),
              /* @__PURE__ */ s(
                "span",
                {
                  className: [A.display, $ ? A.displayActive : "", M ? A.displayError : ""].filter(Boolean).join(" "),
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
                  onChange: (L) => n(or(L.target.value, k)),
                  "aria-label": o,
                  "aria-invalid": M || void 0,
                  "aria-describedby": M ? p : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    b(!0), R();
                  },
                  onBlur: () => b(!1)
                }
              ),
              w && !u ? /* @__PURE__ */ s(
                "span",
                {
                  className: [A.caret, M ? A.caretError : ""].filter(Boolean).join(" "),
                  style: { left: C },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        M ? /* @__PURE__ */ s("span", { id: p, className: A.describedBy, children: r }) : null
      ]
    }
  );
}), Dr = "_container_1w8ub_3", Tr = "_headerRow_1w8ub_10", Fr = "_stepName_1w8ub_16", Ar = "_stepCount_1w8ub_25", Hr = "_progressBar_1w8ub_34", Or = "_segment_1w8ub_40", Wr = "_active_1w8ub_47", qr = "_error_1w8ub_51", Pr = "_confirmed_1w8ub_55", Z = {
  container: Dr,
  headerRow: Tr,
  stepName: Fr,
  stepCount: Ar,
  progressBar: Hr,
  segment: Or,
  active: Wr,
  error: qr,
  confirmed: Pr
};
function zr({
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
      const d = c < t, f = [
        Z.segment,
        n === "confirmed" && Z.confirmed,
        n === "error" && d && Z.error,
        n === "default" && d && Z.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ s("div", { className: f }, c);
    }) })
  ] });
}
const Vr = "_srOnly_1kuax_3", Zr = {
  srOnly: Vr
}, Ur = 220, Xr = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, Kr = "_shell_1blb6_3", Yr = "_shellSimple_1blb6_20", Gr = "_shellImmersive_1blb6_29", Qr = "_headerImmersive_1blb6_34", Jr = "_headerSideSlot_1blb6_42", es = "_back_1blb6_43", ts = "_headerCenter_1blb6_44", ns = "_close_1blb6_48", os = "_contentImmersive_1blb6_54", rs = "_contentExit_1blb6_60", ss = "_stepBodyEnter_1blb6_67", is = "_actionRowEnter_1blb6_68", as = "_headerExit_1blb6_74", ls = "_header_1blb6_34", cs = "_headerSimple_1blb6_116", ds = "_headerTitle_1blb6_138", us = "_backIcon_1blb6_186", _s = "_headerNoSteps_1blb6_232", fs = "_logoSlot_1blb6_236", ms = "_logo_1blb6_236", hs = "_stepsWrap_1blb6_247", ps = "_content_1blb6_54", gs = "_contentSimple_1blb6_263", bs = "_stepShell_1blb6_282", ys = "_stepShellFollowup_1blb6_290", vs = "_stepShellExit_1blb6_294", E = {
  shell: Kr,
  shellSimple: Yr,
  shellImmersive: Gr,
  headerImmersive: Qr,
  headerSideSlot: Jr,
  back: es,
  headerCenter: ts,
  close: ns,
  contentImmersive: os,
  contentExit: rs,
  stepBodyEnter: ss,
  actionRowEnter: is,
  headerExit: as,
  header: ls,
  headerSimple: cs,
  headerTitle: ds,
  backIcon: us,
  headerNoSteps: _s,
  logoSlot: fs,
  logo: ms,
  stepsWrap: hs,
  content: ps,
  contentSimple: gs,
  stepShell: bs,
  stepShellFollowup: ys,
  stepShellExit: vs
}, el = E.actionRowEnter, tl = E.stepBodyEnter;
function ws({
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
  exiting: f = !1,
  onClose: m,
  closeButtonRef: _,
  children: h
}) {
  const u = S(null), p = _ ?? u, y = a === "simple", g = l === "immersive", N = [
    E.header,
    (i || y) && E.headerNoSteps,
    y && E.headerSimple,
    g && E.headerImmersive,
    f && E.headerExit
  ].filter(Boolean).join(" "), w = [
    E.shell,
    y && E.shellSimple,
    g && E.shellImmersive
  ].filter(Boolean).join(" "), b = [
    E.content,
    y && E.contentSimple,
    g && E.contentImmersive,
    f && E.contentExit
  ].filter(Boolean).join(" "), C = /* @__PURE__ */ s(
    me,
    {
      ref: p,
      variant: g ? "secondary" : "ghost",
      size: "sm",
      className: g ? E.close : void 0,
      icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: m
    }
  );
  return /* @__PURE__ */ x("div", { className: w, style: f ? Xr : void 0, children: [
    /* @__PURE__ */ s("header", { className: N, children: y ? /* @__PURE__ */ x(ue, { children: [
      d ? /* @__PURE__ */ s("button", { type: "button", className: E.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ s(ro, { className: E.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ s("span", { className: E.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ s("div", { className: E.headerCenter, children: c }) : /* @__PURE__ */ s("h1", { className: g ? Zr.srOnly : E.headerTitle, children: o }),
      C
    ] }) : /* @__PURE__ */ x(ue, { children: [
      /* @__PURE__ */ s("div", { className: E.logoSlot, children: /* @__PURE__ */ s(Tn, { variant: "mark", tone: "auto", className: E.logo }) }),
      i ? null : /* @__PURE__ */ s("div", { className: E.stepsWrap, children: /* @__PURE__ */ s(
        zr,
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
    /* @__PURE__ */ s("div", { className: b, children: h })
  ] });
}
function ks() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function xs({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = S(t);
  o.current = t;
  const r = S(e), i = S(e), a = S("idle"), l = S(null), [c, d] = j(e), [f, m] = j(t), [_, h] = j("idle"), [u, p] = j(!1);
  function y(N) {
    r.current = N, i.current = N, a.current = "idle", d(N), m(o.current), h("idle");
  }
  _e(() => {
    if (n || ks()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== r.current && p(!0), y(e);
      return;
    }
    e !== r.current && (i.current = e, a.current !== "exit" && (a.current = "exit", h("exit"), l.current = window.setTimeout(() => {
      l.current = null, p(!0), y(i.current);
    }, Ur)));
  }, [e, n]), _e(() => {
    _ === "idle" && e === c && m(t);
  }, [t, _, e, c]), B(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const g = [
    E.stepShell,
    _ === "exit" ? E.stepShellExit : "",
    u && _ !== "exit" ? E.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "div",
    {
      className: g,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: f
    }
  );
}
let de = 0, xe = null;
function Ns() {
  if (de += 1, de > 1) return;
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
function Es() {
  if (de = Math.max(0, de - 1), de > 0 || xe === null) return;
  const { body: e, documentElement: t } = document, n = xe;
  xe = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function $e(e) {
  B(() => {
    if (e)
      return Ns(), Es;
  }, [e]);
}
const ne = [];
let Ee = !1;
function _t(e) {
  if (e.key !== "Escape") return;
  const t = ne[ne.length - 1];
  t && (e.preventDefault(), t());
}
function Ss() {
  Ee || (Ee = !0, document.addEventListener("keydown", _t));
}
function Cs() {
  ne.length === 0 && Ee && (document.removeEventListener("keydown", _t), Ee = !1);
}
function Le(e, t = !0) {
  const n = S(e);
  n.current = e, B(() => {
    if (!t) return;
    const o = () => n.current();
    return ne.push(o), Ss(), () => {
      const r = ne.indexOf(o);
      r >= 0 && ne.splice(r, 1), Cs();
    };
  }, [t]);
}
const $s = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Ls(e) {
  return Array.from(e.querySelectorAll($s)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function je(e, t = !0) {
  B(() => {
    if (!t || !e.current) return;
    function o(r) {
      if (r.key !== "Tab" || !e.current) return;
      const i = Ls(e.current);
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
const G = [];
let js = 0, Te = 0;
const De = /* @__PURE__ */ new Set();
function ft(e) {
  return De.add(e), () => De.delete(e);
}
function Ge() {
  return Te;
}
function mt() {
  De.forEach((e) => e());
}
function ht() {
  const e = ++js;
  return G.push(e), Te = G.length, mt(), e;
}
function pt(e) {
  const t = G.indexOf(e);
  t >= 0 && G.splice(t, 1), Te = G.length, mt();
}
function Bs() {
  return G[G.length - 1] ?? 0;
}
function nl() {
  const e = ht();
  return () => pt(e);
}
function Is(e) {
  const t = Se(ft, Bs, () => 0), [n, o] = j(0);
  return B(() => {
    if (!e) return;
    const r = ht();
    return o(r), () => {
      pt(r), o(0);
    };
  }, [e]), n !== 0 && n === t;
}
function Fe() {
  return Se(ft, Ge, Ge);
}
function Be(e) {
  const t = S(null);
  B(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Ms = "_overlay_1erf4_3", Rs = "_overlaySkipEnter_1erf4_25", Ds = "_overlayExiting_1erf4_30", Ts = "_dialog_1erf4_43", be = {
  overlay: Ms,
  overlaySkipEnter: Rs,
  overlayExiting: Ds,
  dialog: Ts
};
function Fs({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: r = !1,
  children: i
}) {
  const a = S(null), l = Fe(), c = l === 0;
  $e(!0), Be(!0), Le(n, !t), je(a, c && !t), B(() => {
    if (t || !c) return;
    (o?.current ?? a.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    be.overlay,
    r && be.overlaySkipEnter,
    t && be.overlayExiting
  ].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s("div", { className: d, children: /* @__PURE__ */ s(
      "div",
      {
        ref: a,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: be.dialog,
        tabIndex: -1,
        children: i
      }
    ) }),
    document.body
  );
}
const As = "_root_r2z1w_4", Hs = "_slot_r2z1w_11", Os = "_rootStack_r2z1w_18", ye = {
  root: As,
  slot: Hs,
  rootStack: Os
};
function ve({ action: e, fallback: t }) {
  return /* @__PURE__ */ s(
    ln,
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
function ol({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const r = [ye.root, o === "stack" && ye.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ x("footer", { className: r, children: [
    /* @__PURE__ */ s(ve, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ s(ve, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ x("footer", { className: r, children: [
    t ? /* @__PURE__ */ s("div", { className: ye.slot, children: /* @__PURE__ */ s(ve, { action: t, fallback: "secondary" }) }) : null,
    /* @__PURE__ */ s("div", { className: ye.slot, children: /* @__PURE__ */ s(ve, { action: e, fallback: "primary" }) })
  ] });
}
const Ws = "_stepColumn_1wf9x_4", qs = "_stepColumnFill_1wf9x_13", Qe = {
  stepColumn: Ws,
  stepColumnFill: qs
};
function rl({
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
  headerCenter: f,
  onBack: m,
  fill: _ = !1,
  children: h
}) {
  if (!e && !l) return null;
  const u = [Qe.stepColumn, _ && Qe.stepColumnFill].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(Fs, { label: n, exiting: l, onClose: t, children: /* @__PURE__ */ s(
    ws,
    {
      title: n,
      steps: o,
      currentStep: r,
      status: i,
      hideSteps: a,
      exiting: l,
      chrome: d,
      headerCenter: f,
      onBack: m,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ s(xs, { stepKey: c, skipExit: l, children: /* @__PURE__ */ s("div", { className: u, children: h }) }) : /* @__PURE__ */ s("div", { className: u, children: h })
    }
  ) });
}
const Ps = "_scrim_1mg36_3", zs = "_scrimExit_1mg36_13", Vs = "_panel_1mg36_17", Zs = "_panelExit_1mg36_34", Us = "_header_1mg36_38", Xs = "_title_1mg36_50", Ks = "_body_1mg36_64", K = {
  scrim: Ps,
  scrimExit: zs,
  panel: Vs,
  panelExit: Zs,
  header: Us,
  title: Xs,
  body: Ks
}, Je = 240;
function Ys() {
  return typeof window > "u" ? Je : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Je;
}
function sl({
  open: e,
  onClose: t,
  title: n,
  ariaLabel: o,
  panelClassName: r,
  headerClassName: i,
  bodyClassName: a,
  children: l
}) {
  const c = X(), d = S(null), [f, m] = j(e), [_, h] = j(!1), u = Fe(), p = u === 0;
  if ($e(e || _), Be(f), Le(t, f && !_), je(d, f && p), B(() => {
    if (e) {
      m(!0), h(!1);
      return;
    }
    if (!f) return;
    const g = Ys();
    if (g === 0) {
      m(!1), h(!1);
      return;
    }
    h(!0);
    const N = window.setTimeout(() => {
      m(!1), h(!1);
    }, g);
    return () => window.clearTimeout(N);
  }, [e, f]), B(() => {
    !f || _ || !e || !p || d.current?.focus({ preventScroll: !0 });
  }, [f, _, e, p]), !f) return null;
  const y = [K.panel, r, _ && K.panelExit].filter(Boolean).join(" ");
  return Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: [K.scrim, _ && K.scrimExit].filter(Boolean).join(" "),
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
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const Gs = "_scrim_1uked_3", Qs = "_scrimExit_1uked_17", Js = "_sheet_1uked_21", ei = "_sheetExit_1uked_42", ti = "_handleRow_1uked_46", ni = "_handle_1uked_46", oi = "_header_1uked_60", ri = "_title_1uked_70", si = "_body_1uked_84", U = {
  scrim: Gs,
  scrimExit: Qs,
  sheet: Js,
  sheetExit: ei,
  handleRow: ti,
  handle: ni,
  header: oi,
  title: ri,
  body: si
}, et = 320;
function ii() {
  return typeof window > "u" ? et : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : et;
}
function il({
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
  const f = X(), m = S(null), [_, h] = j(e), [u, p] = j(!1), y = S(n);
  y.current = n;
  const g = Fe(), N = g === 0;
  if ($e(e || u), Be(_), Le(t, _ && !u), je(m, _ && N), B(() => {
    if (e) {
      h(!0), p(!1);
      return;
    }
    if (!_) return;
    const b = ii();
    if (b === 0) {
      h(!1), p(!1), y.current?.();
      return;
    }
    p(!0);
    const C = window.setTimeout(() => {
      h(!1), p(!1), y.current?.();
    }, b);
    return () => window.clearTimeout(C);
  }, [e, _]), B(() => {
    !_ || u || !e || !N || m.current?.focus({ preventScroll: !0 });
  }, [_, u, e, N]), !_) return null;
  const w = [U.sheet, a, u && U.sheetExit].filter(Boolean).join(" ");
  return Ce(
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
            "aria-labelledby": o ? f : void 0,
            "aria-label": o ? void 0 : r,
            "aria-hidden": g > 0 ? !0 : void 0,
            className: w,
            tabIndex: -1,
            ref: m,
            onClick: (b) => b.stopPropagation(),
            children: [
              /* @__PURE__ */ s("div", { className: U.handleRow, "aria-hidden": !0, children: /* @__PURE__ */ s("span", { className: U.handle }) }),
              o ? /* @__PURE__ */ x("div", { className: [U.header, l].filter(Boolean).join(" "), children: [
                /* @__PURE__ */ s("h2", { id: f, className: U.title, children: o }),
                i ? /* @__PURE__ */ s(
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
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
const ai = "_surface_1iaqz_1", li = "_pass_1iaqz_13", ci = "_hero_1iaqz_20", di = "_featured_1iaqz_29", ui = "_subtle_1iaqz_34", _i = "_item_1iaqz_39", fi = "_subtlePanel_1iaqz_44", mi = "_itemPanel_1iaqz_48", le = {
  surface: ai,
  pass: li,
  hero: ci,
  featured: di,
  subtle: ui,
  item: _i,
  subtlePanel: fi,
  itemPanel: mi
};
function gt({
  level: e,
  surface: t = "wash",
  as: n = "div",
  className: o,
  children: r,
  ...i
}) {
  const a = t === "panel", l = [
    le.surface,
    le[e],
    a && e === "subtle" && le.subtlePanel,
    a && e === "item" && le.itemPanel,
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(n, { className: l, ...i, children: /* @__PURE__ */ s("span", { className: le.pass, children: r }) });
}
const hi = "_row_at4c5_4", pi = "_interactive_at4c5_24", gi = "_copy_at4c5_28", bi = "_title_at4c5_36", yi = "_subtitle_at4c5_37", vi = "_trailing_at4c5_59", wi = "_wash_at4c5_65", ki = "_panel_at4c5_69", Y = {
  row: hi,
  interactive: pi,
  copy: gi,
  title: bi,
  subtitle: yi,
  trailing: vi,
  wash: wi,
  panel: ki
};
function al({
  leading: e,
  title: t,
  subtitle: n,
  trailing: o,
  surface: r = "wash",
  onClick: i,
  href: a,
  id: l,
  style: c,
  "aria-label": d,
  className: f
}) {
  const m = a != null || i != null, _ = [Y.row, m && Y.interactive, Y[r], f].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    gt,
    {
      as: a != null ? "a" : m ? "button" : "div",
      level: "subtle",
      surface: r,
      id: l,
      style: c,
      className: _,
      href: a,
      "aria-label": d,
      type: a == null && m ? "button" : void 0,
      onClick: i,
      children: [
        e,
        /* @__PURE__ */ x("span", { className: Y.copy, children: [
          /* @__PURE__ */ s("span", { className: Y.title, children: t }),
          n != null ? /* @__PURE__ */ s("span", { className: Y.subtitle, children: n }) : null
        ] }),
        o != null ? /* @__PURE__ */ s("span", { className: Y.trailing, children: o }) : null
      ]
    }
  );
}
const xi = "_overlay_o6xi7_4", Ni = "_dialog_o6xi7_16", Ei = "_header_o6xi7_28", Si = "_title_o6xi7_37", Ci = "_body_o6xi7_48", $i = "_footer_o6xi7_56", ee = {
  overlay: xi,
  dialog: Ni,
  header: Ei,
  title: Si,
  body: Ci,
  footer: $i
};
function ll({
  open: e,
  onClose: t,
  title: n,
  dismissible: o = !0,
  children: r,
  footer: i
}) {
  const a = X(), l = S(null), c = Is(e);
  return $e(e), Be(e), Le(o ? t : () => {
  }, e && c), je(l, e && c), B(() => {
    !e || !c || l.current?.focus({ preventScroll: !0 });
  }, [e, c]), e ? Ce(
    /* @__PURE__ */ s(
      "div",
      {
        className: ee.overlay,
        role: "presentation",
        onClick: o ? t : void 0,
        children: /* @__PURE__ */ x(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": a,
            className: ee.dialog,
            tabIndex: -1,
            ref: l,
            onClick: (d) => d.stopPropagation(),
            children: [
              /* @__PURE__ */ x("div", { className: ee.header, children: [
                /* @__PURE__ */ s("h2", { id: a, className: ee.title, children: n }),
                o ? /* @__PURE__ */ s(
                  me,
                  {
                    variant: "ghost",
                    size: "sm",
                    icon: /* @__PURE__ */ s(he, { strokeWidth: 1.5, "aria-hidden": !0 }),
                    "aria-label": "Close",
                    onClick: t
                  }
                ) : null
              ] }),
              /* @__PURE__ */ s("div", { className: ee.body, children: r }),
              i != null ? /* @__PURE__ */ s("div", { className: ee.footer, children: i }) : null
            ]
          }
        )
      }
    ),
    document.body
  ) : null;
}
const Li = "_notice_1kjg4_1", ji = "_icon_1kjg4_13", Bi = "_info_1kjg4_25", Ii = "_warning_1kjg4_29", Mi = "_error_1kjg4_33", Ri = "_copy_1kjg4_37", Di = "_title_1kjg4_46", Ti = "_action_1kjg4_50", te = {
  notice: Li,
  icon: ji,
  info: Bi,
  warning: Ii,
  error: Mi,
  copy: Ri,
  title: Di,
  action: Ti
}, Fi = {
  info: go,
  warning: ho,
  error: fo
};
function cl({ tone: e, title: t, body: n, action: o, className: r }) {
  const i = Fi[e], a = e === "error", l = [te.notice, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ x(
    gt,
    {
      level: "featured",
      className: l,
      role: a ? "alert" : "status",
      ...a ? {} : { "aria-live": "polite" },
      children: [
        /* @__PURE__ */ s("span", { className: [te.icon, te[e]].join(" "), "aria-hidden": !0, children: /* @__PURE__ */ s(i, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ x("span", { className: te.copy, children: [
          t ? /* @__PURE__ */ s(Re, { as: "span", variant: "ui-body-sm", className: te.title, children: t }) : null,
          /* @__PURE__ */ s(Re, { as: "span", variant: "ui-body-sm", tone: t ? "secondary" : "primary", children: n })
        ] }),
        o ? /* @__PURE__ */ s("span", { className: te.action, children: o }) : null
      ]
    }
  );
}
function dl({ address: e, className: t }) {
  const n = dr(e);
  return /* @__PURE__ */ s(Re, { as: "span", variant: "mono-sm", className: t, title: n === e ? void 0 : e, children: n });
}
const Ai = "_root_10lop_1", Hi = "_group_10lop_15", tt = {
  root: Ai,
  group: Hi
};
function ul({ value: e, className: t }) {
  const n = [tt.root, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, children: ur(e).map((o, r) => /* @__PURE__ */ s("span", { className: tt.group, children: o }, r)) });
}
const Oi = "_copy_in4cf_1", Wi = "_icon_in4cf_25", qi = "_copied_in4cf_30", we = {
  copy: Oi,
  icon: Wi,
  copied: qi
}, Pi = 2e3;
function _l({ value: e, label: t = "Copy", copiedLabel: n = "Copied", className: o }) {
  const [r, i] = j(!1), a = S(null);
  B(() => () => {
    a.current && clearTimeout(a.current);
  }, []);
  async function l() {
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      return;
    }
    i(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => i(!1), Pi);
  }
  const c = [we.copy, r && we.copied, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("button", { type: "button", className: c, "aria-label": r ? n : t, onClick: () => {
    l();
  }, children: r ? /* @__PURE__ */ s(lo, { className: we.icon, strokeWidth: 1.75, "aria-hidden": !0 }) : /* @__PURE__ */ s(uo, { className: we.icon, strokeWidth: 1.75, "aria-hidden": !0 }) });
}
const pe = {
  "balance-roll-start": 220,
  "balance-roll": 1e3,
  "balance-stagger": 70,
  "balance-fold": 450,
  "balance-settle": 80
}, zi = pe["balance-roll-start"], Vi = pe["balance-roll"], bt = pe["balance-stagger"], nt = pe["balance-fold"], Zi = pe["balance-settle"];
function Ui() {
  return zi;
}
function yt() {
  return Vi;
}
const Xi = "_root_1ps7r_3", Ki = "_digitColumn_1ps7r_13", Yi = "_digitTrack_1ps7r_21", Gi = "_digitTrackRoll_1ps7r_28", Qi = "_digitHidden_1ps7r_37", Ji = "_digitVisible_1ps7r_41", ea = "_digitCell_1ps7r_46", ta = "_separator_1ps7r_53", na = "_separatorVisible_1ps7r_61", oa = "_paddingFold_1ps7r_70", ra = "_collapsed_1ps7r_75", H = {
  root: Xi,
  digitColumn: Ki,
  digitTrack: Yi,
  digitTrackRoll: Gi,
  digitHidden: Qi,
  digitVisible: Ji,
  digitCell: ea,
  separator: ta,
  separatorVisible: na,
  paddingFold: oa,
  collapsed: ra
}, vt = 1;
function ot(e) {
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
function rt(e) {
  const t = e.replace(/,/g, ""), n = t.indexOf("."), o = (n === -1 ? t : t.slice(0, n)) || "0", r = n === -1 ? "" : t.slice(n + 1);
  return {
    intDigits: o.split("").map((i) => Number(i)),
    fracDigits: r.split("").map((i) => Number(i))
  };
}
function st(e) {
  return e.join("").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function wt(e, t, n) {
  if (t !== "fromValue" || !n)
    return ot(e).map((u, p, y) => {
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
  const o = rt(n), r = rt(e), i = Math.max(o.intDigits.length, r.intDigits.length, 1), a = Math.max(o.fracDigits.length, r.fracDigits.length), l = { int: o.intDigits.length, frac: o.fracDigits.length }, c = { int: r.intDigits.length, frac: r.fracDigits.length }, d = (u, p) => u < i ? u >= i - p.int : u - i < p.frac;
  for (; o.intDigits.length < i; ) o.intDigits.unshift(0);
  for (; r.intDigits.length < i; ) r.intDigits.unshift(0);
  for (; o.fracDigits.length < a; ) o.fracDigits.push(0);
  for (; r.fracDigits.length < a; ) r.fracDigits.push(0);
  const f = a > 0 ? `${st(r.intDigits)}.${"0".repeat(a)}` : st(r.intDigits), m = [...o.intDigits, ...o.fracDigits], _ = [...r.intDigits, ...r.fracDigits];
  let h = 0;
  return ot(f).map((u) => {
    if (u.type === "separator") {
      const y = u.char === ".";
      return {
        type: "separator",
        char: u.char,
        key: u.key,
        digitIndex: h,
        inFrom: y ? l.frac > 0 : d(h - 1, l),
        inTo: y ? c.frac > 0 : d(h - 1, c)
      };
    }
    const p = {
      type: "digit",
      key: u.key,
      digitIndex: h,
      fromDigit: m[h] ?? 0,
      toDigit: _[h] ?? 0,
      inFrom: d(h, l),
      inTo: d(h, c)
    };
    return h += 1, p;
  });
}
function sa(e, t, n, o) {
  if (e.inFrom && e.inTo) return null;
  const r = t ? e.inTo : e.inFrom, i = t && !r, a = Math.max(0, n - nt + e.digitIndex * o);
  return {
    className: [H.paddingFold, !r && H.collapsed].filter(Boolean).join(" "),
    style: {
      transitionDuration: `${nt}ms`,
      transitionDelay: i ? `${a}ms` : void 0
    }
  };
}
function kt(e, t, n) {
  return t + Math.max(0, e - 1) * n + Zi;
}
function fl(e, {
  mode: t = "fromZero",
  fromValue: n,
  rollDurationMs: o = yt(),
  digitStaggerMs: r = bt
} = {}) {
  const i = wt(e, t, n).filter((a) => a.type === "digit");
  return kt(i.length, o, r);
}
function ia(e, t) {
  if (e === t) return e;
  const n = (t - e + 10) % 10;
  return e + vt * 10 + n;
}
function aa() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function la({
  fromDigit: e,
  toDigit: t,
  digitIndex: n,
  animating: o,
  visible: r,
  rollDurationMs: i,
  digitStaggerMs: a,
  fold: l
}) {
  const c = e, d = ia(e, t), f = o ? d : c, m = o && d !== c;
  return /* @__PURE__ */ s(
    "span",
    {
      className: [H.digitColumn, r ? H.digitVisible : H.digitHidden, l?.className].filter(Boolean).join(" "),
      style: l?.style,
      "aria-hidden": !0,
      children: /* @__PURE__ */ s(
        "span",
        {
          className: m ? `${H.digitTrack} ${H.digitTrackRoll}` : H.digitTrack,
          style: {
            "--digit-offset": f,
            transitionDuration: m ? `${i}ms` : void 0,
            transitionDelay: m ? `${n * a}ms` : void 0
          },
          children: Array.from({ length: (vt + 2) * 10 }, (_, h) => /* @__PURE__ */ s("span", { className: H.digitCell, children: h % 10 }, h))
        }
      )
    }
  );
}
function ml({
  value: e,
  className: t,
  enableRoll: n = !0,
  mode: o = "fromZero",
  fromValue: r,
  rollTrigger: i = 0,
  rollStartMs: a = Ui(),
  rollDurationMs: l = yt(),
  digitStaggerMs: c = bt,
  onRollEnd: d
}) {
  const f = aa(), m = n && !f, [_, h] = j(!m || o === "fromValue"), [u, p] = j(!1), y = it(
    () => wt(e, o, r),
    [e, o, r]
  );
  B(() => {
    if (!m) {
      h(!0), p(!1);
      return;
    }
    if (o === "fromValue") {
      h(!0), p(!1);
      let P = 0;
      const F = window.requestAnimationFrame(() => {
        P = window.requestAnimationFrame(() => p(!0));
      });
      return () => {
        window.cancelAnimationFrame(F), window.cancelAnimationFrame(P);
      };
    }
    h(!1), p(!1);
    const b = i === 0 ? a : 0, C = window.setTimeout(() => {
      h(!0), p(!0);
    }, b);
    return () => window.clearTimeout(C);
  }, [m, o, a, i, e, r]);
  const g = S(d);
  B(() => {
    g.current = d;
  });
  const N = y.filter((b) => b.type === "digit").length;
  B(() => {
    if (!m) {
      g.current?.();
      return;
    }
    if (!u) return;
    const b = window.setTimeout(
      () => g.current?.(),
      kt(N, l, c)
    );
    return () => window.clearTimeout(b);
  }, [m, u, l, c, N]);
  const w = [H.root, t].filter(Boolean).join(" ");
  return m ? /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: y.map((b) => {
    const C = sa(b, u, l, c);
    return b.type === "digit" ? /* @__PURE__ */ s(
      la,
      {
        fromDigit: b.fromDigit,
        toDigit: b.toDigit,
        digitIndex: b.digitIndex,
        animating: u,
        visible: _,
        rollDurationMs: l,
        digitStaggerMs: c,
        fold: C
      },
      b.key
    ) : /* @__PURE__ */ s(
      "span",
      {
        className: [H.separator, _ && H.separatorVisible, C?.className].filter(Boolean).join(" "),
        style: C?.style,
        "aria-hidden": !0,
        children: b.char
      },
      b.key
    );
  }) }) : /* @__PURE__ */ s("span", { className: w, "aria-label": e, children: e });
}
const ca = "_glyph_8bioo_1", da = {
  glyph: ca
};
function hl({ theme: e, onToggle: t }) {
  const n = e === "dark";
  return /* @__PURE__ */ s(
    me,
    {
      variant: "secondary",
      size: "sm",
      icon: /* @__PURE__ */ s("span", { className: da.glyph, children: n ? /* @__PURE__ */ s(wo, { strokeWidth: 1.5 }) : /* @__PURE__ */ s(yo, { strokeWidth: 1.5 }) }),
      "aria-label": n ? "Switch to light theme" : "Switch to dark theme",
      onClick: t
    }
  );
}
const xt = fe(
  ({ size: e = 24, children: t, fallback: n, ...o }, r) => {
    if (!t && n)
      return typeof n == "string" ? ce("img", {
        ref: r,
        src: n,
        width: e,
        height: e
      }) : ce(jt, null, n);
    const i = o.className ? `web3icons ${o.className}` : "web3icons";
    return ce(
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
xt.displayName = "BaseIcon";
const ua = (e, t) => {
  const n = Object.keys(t), o = n[0];
  if (!o)
    throw new Error(`Icon "${e}" must have at least one variant`);
  const r = fe(
    ({ variant: i = o, fallback: a, ...l }, c) => {
      const d = t[i];
      return d ? ce(
        xt,
        { fallback: a, ...l, ref: c },
        Nt(d)
      ) : (console.warn(
        `Icon "${e}" does not have variant "${i}". Available variants: ${n.join(", ")}`
      ), null);
    }
  );
  return r.displayName = e, r;
};
function Nt(e) {
  return e.map((t, n) => {
    const [o, r, i] = t, { style: a, ...l } = r || {}, c = {
      key: n,
      ...l,
      ...a && { style: a }
    }, d = i ? Nt(i) : void 0;
    return ce(o, c, d);
  });
}
const _a = {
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
}, fa = ua("TokenUSDC", _a), ma = "_badge_qlmjk_1", ha = "_md_qlmjk_10", pa = "_sm_qlmjk_15", ga = "_icon_qlmjk_20", ke = {
  badge: ma,
  md: ha,
  sm: pa,
  icon: ga
};
function pl({ size: e = "md", className: t }) {
  const n = [ke.badge, e === "sm" ? ke.sm : ke.md, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ s("div", { className: n, "aria-hidden": !0, children: /* @__PURE__ */ s(fa, { variant: "branded", className: ke.icon }) });
}
const ba = "_tag_8jmbz_1", ya = "_dot_8jmbz_18", va = "_active_8jmbz_25", wa = "_warning_8jmbz_26", ka = "_error_8jmbz_27", xa = "_neutral_8jmbz_28", Na = "_lavender_8jmbz_29", Me = {
  tag: ba,
  dot: ya,
  active: va,
  warning: wa,
  error: ka,
  neutral: xa,
  lavender: Na
};
function gl({ label: e, dot: t, className: n }) {
  return /* @__PURE__ */ x("span", { className: [Me.tag, n].filter(Boolean).join(" "), children: [
    t && /* @__PURE__ */ s("span", { className: [Me.dot, Me[t]].join(" ") }),
    e
  ] });
}
const Ea = "_track_6g3ol_1", Sa = "_trackWash_6g3ol_11", Ca = "_trackPanel_6g3ol_15", $a = "_trackSm_6g3ol_19", La = "_trackMd_6g3ol_24", ja = "_trackScroll_6g3ol_28", Ba = "_scroller_6g3ol_34", Ia = "_scrollerFadeEnd_6g3ol_45", Ma = "_scrollerFadeStart_6g3ol_46", Ra = "_scrollerFadeBoth_6g3ol_47", Da = "_scrollRow_6g3ol_98", Ta = "_indicator_6g3ol_105", Fa = "_indicatorScroll_6g3ol_117", Aa = "_tab_6g3ol_133", Ha = "_tabScroll_6g3ol_153", Oa = "_tabSm_6g3ol_158", Wa = "_tabMd_6g3ol_168", I = {
  track: Ea,
  trackWash: Sa,
  trackPanel: Ca,
  trackSm: $a,
  trackMd: La,
  trackScroll: ja,
  scroller: Ba,
  scrollerFadeEnd: Ia,
  scrollerFadeStart: Ma,
  scrollerFadeBoth: Ra,
  scrollRow: Da,
  indicator: Ta,
  indicatorScroll: Fa,
  tab: Aa,
  tabScroll: Ha,
  tabSm: Oa,
  tabMd: Wa
};
function bl({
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
  const d = S(null), f = S(null), m = S(null), _ = S([]), [h, u] = j({ left: 0, width: 0 }), [p, y] = j({ start: !1, end: !1 }), g = Math.max(
    0,
    e.findIndex((k) => k.id === t)
  ), N = Math.max(e.length, 1), w = r === "scroll";
  _e(() => {
    if (!w) return;
    function k() {
      const R = _.current[g];
      R && u({ left: R.offsetLeft, width: R.offsetWidth });
    }
    function $() {
      const R = f.current;
      if (!R) return;
      const L = R.scrollWidth - R.clientWidth;
      y({
        start: R.scrollLeft > 1,
        end: L - R.scrollLeft > 1
      });
    }
    k(), $();
    const M = m.current, W = f.current;
    if (!M || !W || typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => {
      k(), $();
    });
    return z.observe(M), z.observe(W), W.addEventListener("scroll", $, { passive: !0 }), () => {
      z.disconnect(), W.removeEventListener("scroll", $);
    };
  }, [w, e, g, o]), B(() => {
    const k = d.current, $ = _.current[g];
    !k || !$ || k.contains(document.activeElement) && ($.focus(), w && $.scrollIntoView({ inline: "nearest", block: "nearest" }));
  }, [w, g]);
  function b(k) {
    const $ = e[k];
    $ && n($.id);
  }
  function C(k) {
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
    I.track,
    i === "panel" ? I.trackPanel : I.trackWash,
    w ? I.trackScroll : o === "sm" ? I.trackSm : I.trackMd,
    c
  ].filter(Boolean).join(" "), F = a != null && a !== "", Q = e.map((k, $) => {
    const M = k.id === t, W = F ? `${a}-${k.id}` : void 0;
    return /* @__PURE__ */ s(
      "button",
      {
        ref: (z) => {
          _.current[$] = z;
        },
        type: "button",
        role: F ? "tab" : "radio",
        id: W ? `${W}-tab` : void 0,
        "data-selected": M ? "true" : void 0,
        "aria-selected": F ? M : void 0,
        "aria-checked": F ? void 0 : M,
        "aria-controls": W,
        tabIndex: M ? 0 : -1,
        className: [
          I.tab,
          o === "sm" ? I.tabSm : I.tabMd,
          w && I.tabScroll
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
      onKeyDown: C,
      style: { "--segment-count": N },
      children: w ? /* @__PURE__ */ s(
        "div",
        {
          ref: f,
          className: [
            I.scroller,
            p.start && p.end && I.scrollerFadeBoth,
            p.start && !p.end && I.scrollerFadeStart,
            !p.start && p.end && I.scrollerFadeEnd
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ x("div", { ref: m, className: I.scrollRow, children: [
            /* @__PURE__ */ s(
              "span",
              {
                className: [I.indicator, I.indicatorScroll].join(" "),
                style: {
                  transform: `translateX(${h.left}px)`,
                  width: h.width
                },
                "aria-hidden": !0
              }
            ),
            Q
          ] })
        }
      ) : /* @__PURE__ */ x(ue, { children: [
        /* @__PURE__ */ s(
          "span",
          {
            className: I.indicator,
            style: { transform: `translateX(${g * 100}%)` },
            "aria-hidden": !0
          }
        ),
        Q
      ] })
    }
  );
}
const yl = at.shake;
export {
  dl as Address,
  ul as AddressGroups,
  Ja as AmountInput,
  Tn as ArmadaLogo,
  et as BOTTOM_SHEET_EXIT_MS,
  il as BottomSheet,
  ln as Button,
  $o as ClearButton,
  _l as CopyButton,
  ll as Dialog,
  ol as FlowFooter,
  Fs as FlowModalOverlay,
  rl as FlowShell,
  me as IconButton,
  al as ListRow,
  _r as MOBILE_LAYOUT_MAX_WIDTH_PX,
  ut as MOBILE_LAYOUT_QUERY,
  ws as ModalShell,
  xs as ModalStepSwitch,
  cl as Notice,
  Ka as NumericKeypad,
  ml as RollingBalanceValue,
  Je as SIDE_PANEL_EXIT_MS,
  bl as SegmentedControl,
  sl as SidePanel,
  lt as Spinner,
  zr as Steps,
  gt as Surface,
  gl as Tag,
  Re as Text,
  Xa as TextArea,
  Ua as TextField,
  hl as ThemeToggle,
  pl as TokenBadge,
  Za as Tooltip,
  ar as applyKeypadBackspace,
  ir as applyKeypadDecimal,
  sr as applyKeypadDigit,
  Ya as applyKeypadKey,
  ii as bottomSheetExitMs,
  rr as formatAmountInputDisplay,
  Ga as formatHash,
  ur as groupAddress,
  lr as hasActiveAmount,
  yl as incompleteCtaShakeClass,
  el as modalActionRowEnter,
  tl as modalStepBodyEnter,
  nl as registerNestedDialog,
  fl as rollSettleMs,
  or as sanitizeAmountEdit,
  oe as sanitizeAmountInput,
  dr as shortAddress,
  Ys as sidePanelExitMs,
  cr as splitAddressForDisplay,
  gr as useAmountEntryMode,
  $e as useBodyScrollLock,
  Le as useEscapeKey,
  je as useFocusTrap,
  pr as useMobileLayout,
  Fe as useNestedDialogCount,
  Qa as useNudgeShake,
  Is as useRegisterNestedDialog,
  Be as useRestoreFocus
};
