import { jsx as r, jsxs as g, Fragment as re } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as Me, forwardRef as _e, useId as W, useSyncExternalStore as me, useRef as L, useState as M, useEffect as T, isValidElement as Re, cloneElement as He, useCallback as se, useLayoutEffect as ae } from "react";
import { useFloating as Te, autoUpdate as Ae, offset as Fe, flip as qe, shift as De } from "@floating-ui/react";
import { createPortal as Oe } from "react-dom";
const We = "_shake_1hdv3_2", xe = {
  shake: We
}, ze = "_spinner_1ijdj_3", Pe = "_ring_1ijdj_10", Ve = "_md_1ijdj_14", Ue = "_sm_1ijdj_24", Ze = "_lavender_1ijdj_34", Ke = "_current_1ijdj_38", Xe = "_tick_1ijdj_42", Ye = "_tickSweep_1ijdj_1", D = {
  spinner: ze,
  ring: Pe,
  md: Ve,
  sm: Ue,
  lavender: Ze,
  current: Ke,
  tick: Xe,
  tickSweep: Ye,
  static: "_static_1ijdj_92"
}, Ge = { sm: 12, md: 24 };
function Se({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ge[e], s = Me(() => Array.from({ length: o }, (i, l) => l), [o]), a = [D.spinner, D[e], D[t], n === "static" ? D.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: a,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: D.ring, children: s.map((i) => /* @__PURE__ */ r("span", { className: D.tick, style: { "--i": i } }, i)) })
    }
  );
}
const Qe = "_btn_1gxj9_4", Je = "_sm_1gxj9_28", et = "_md_1gxj9_35", tt = "_lg_1gxj9_42", nt = "_leading_1gxj9_49", ot = "_trailing_1gxj9_52", rt = "_icon_1gxj9_56", st = "_primary_1gxj9_80", at = "_hero_1gxj9_85", it = "_secondary_1gxj9_95", lt = "_panel_1gxj9_100", ct = "_ghost_1gxj9_105", dt = "_loading_1gxj9_110", ut = "_notReady_1gxj9_115", _t = "_disabled_1gxj9_120", j = {
  btn: Qe,
  sm: Je,
  md: et,
  lg: tt,
  leading: nt,
  trailing: ot,
  icon: rt,
  primary: st,
  hero: at,
  secondary: it,
  panel: lt,
  ghost: ct,
  loading: dt,
  notReady: ut,
  disabled: _t
};
function mt({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: a,
  loading: i = !1,
  disabled: l = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: m,
  target: y,
  rel: f,
  onClick: k,
  type: u = "button",
  className: S
}) {
  const h = a != null || i, v = c && !l, b = [
    j.btn,
    j[e],
    j[t],
    n === "panel" && j.panel,
    s != null && j.leading,
    h && j.trailing,
    i && j.loading,
    l && j.disabled,
    v && !i && j.notReady,
    S ?? ""
  ].filter(Boolean).join(" "), p = (C) => {
    if (i || l) {
      C.preventDefault();
      return;
    }
    if (c) {
      C.preventDefault(), d?.();
      return;
    }
    k?.();
  }, x = /* @__PURE__ */ g(re, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    h ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(Se, { size: "sm", tone: "current" }) : a }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: b,
      href: l ? void 0 : m,
      target: y,
      rel: f,
      "aria-disabled": l || v ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: p,
      children: x
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: u,
      className: b,
      disabled: l,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: p,
      children: x
    }
  );
}
const ft = "_button_2bqdl_4", pt = "_circle_2bqdl_22", ht = "_sm_2bqdl_36", yt = "_md_2bqdl_52", gt = "_lg_2bqdl_57", vt = "_icon_2bqdl_62", bt = "_label_2bqdl_87", wt = "_primary_2bqdl_91", kt = "_hero_2bqdl_96", xt = "_secondary_2bqdl_106", St = "_panel_2bqdl_111", Et = "_ghost_2bqdl_116", Nt = "_loading_2bqdl_121", Lt = "_notReady_2bqdl_126", Ct = "_disabled_2bqdl_131", I = {
  button: ft,
  circle: pt,
  sm: ht,
  md: yt,
  lg: gt,
  icon: vt,
  label: bt,
  primary: wt,
  hero: kt,
  secondary: xt,
  panel: St,
  ghost: Et,
  loading: Nt,
  notReady: Lt,
  disabled: Ct
}, $t = _e(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: a,
  "aria-label": i,
  loading: l = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: m,
  onClick: y,
  type: f = "button",
  className: k
}, u) {
  const S = d && !c, h = [
    I.button,
    I[t],
    I[n],
    o === "panel" && I.panel,
    l && I.loading,
    c && I.disabled,
    S && !l && I.notReady,
    k ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: u,
      type: f,
      className: h,
      onClick: (b) => {
        if (l || c) {
          b.preventDefault();
          return;
        }
        if (d) {
          b.preventDefault(), m?.();
          return;
        }
        y?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": S ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: I.circle, children: /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ r(Se, { size: "sm", tone: "current" }) : s }) }),
        a !== void 0 ? /* @__PURE__ */ r("span", { className: `${I.label} armada-text-ui-label-md`, children: a }) : null
      ]
    }
  );
});
function Bt(e) {
  return `armada-text-${e}`;
}
const jt = "_root_14vmn_3", It = "_primary_14vmn_7", Mt = "_secondary_14vmn_11", Rt = "_muted_14vmn_15", ye = {
  root: jt,
  primary: It,
  secondary: Mt,
  muted: Rt
};
function Tr({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const a = [Bt(e), ye.root, ye[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: a, ...s });
}
const Ht = "_gem_11k5t_3", Tt = "_deep_11k5t_10", At = "_current_11k5t_17", Ft = "_auto_11k5t_24", qt = "_wordmark_11k5t_31", ge = {
  gem: Ht,
  deep: Tt,
  current: At,
  auto: Ft,
  wordmark: qt
}, Dt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ot = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Wt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const a = `${W().replace(/:/g, "")}-sunrise`, i = `url(#${a})`, l = [ge[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "svg",
    {
      className: l,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Dt.map((d) => /* @__PURE__ */ r("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Ot, className: ge.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ g("linearGradient", { id: a, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Ee = "(hover: hover) and (pointer: fine)";
function zt(e) {
  const t = window.matchMedia(Ee);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Pt() {
  return window.matchMedia(Ee).matches;
}
function Vt() {
  return !0;
}
function Ut() {
  return me(zt, Pt, Vt);
}
const Zt = "_wrapper_g3fmr_4", Kt = "_tooltip_g3fmr_10", Xt = "_enter_g3fmr_30", Yt = "_centered_g3fmr_47", Gt = "_centeredText_g3fmr_58", Qt = "_rich_g3fmr_69", Jt = "_title_g3fmr_77", en = "_description_g3fmr_85", tn = "_bulletList_g3fmr_94", nn = "_bulletItem_g3fmr_103", on = "_bulletDot_g3fmr_109", rn = "_bulletText_g3fmr_118", sn = "_action_g3fmr_126", an = "_actionText_g3fmr_142", ln = "_tail_g3fmr_154", E = {
  wrapper: Zt,
  tooltip: Kt,
  enter: Xt,
  centered: Yt,
  centeredText: Gt,
  rich: Qt,
  title: Jt,
  description: en,
  bulletList: tn,
  bulletItem: nn,
  bulletDot: on,
  bulletText: rn,
  action: sn,
  actionText: an,
  tail: ln
}, de = 8;
function Ar(e) {
  const t = W(), n = L(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, a = e.open !== void 0, i = Ut(), [l, c] = M(!1), d = a ? !!e.open : l, m = () => c(!0), y = () => c(!1), { refs: f, floatingStyles: k, isPositioned: u, placement: S } = Te({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Fe(de), qe({ padding: de }), De({ padding: de })],
    whileElementsMounted: Ae
  });
  T(() => {
    if (a || i || !d) return;
    function p(x) {
      const C = n.current;
      C && (x.target instanceof Node && C.contains(x.target) || c(!1));
    }
    return document.addEventListener("pointerdown", p), () => document.removeEventListener("pointerdown", p);
  }, [a, i, d]);
  const [h, v = "center"] = S.split("-"), b = (p) => {
    p.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: E.wrapper,
      onMouseEnter: !a && i ? m : void 0,
      onMouseLeave: !a && i ? y : void 0,
      onClick: !a && !i ? () => c((p) => !p) : void 0,
      onFocus: !a && i && !o ? m : void 0,
      onBlur: !a && i && !o ? y : void 0,
      onFocusCapture: !a && i && o ? m : void 0,
      onBlurCapture: !a && i && o ? y : void 0,
      onKeyDown: o ? void 0 : b,
      ref: (p) => {
        n.current = p;
        const x = p?.querySelector("[data-tooltip-anchor]");
        f.setReference(x ?? p);
      },
      children: [
        cn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ g(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ...k, visibility: u ? "visible" : "hidden" },
            className: [
              E.tooltip,
              E.tail,
              u && E.enter,
              e.variant === "centered" && E.centered,
              e.variant === "rich" && E.rich,
              e.variant === "action" && E.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": h,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: E.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: E.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ g(re, { children: [
                /* @__PURE__ */ r("p", { className: E.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: E.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: E.bulletList, children: e.bullets.map((p, x) => /* @__PURE__ */ g("li", { className: E.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: E.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: E.bulletText, children: p })
                ] }, x)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function cn(e, t) {
  if (!Re(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return He(n, { "aria-describedby": o || void 0 });
}
function dn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
  }));
}
const un = /* @__PURE__ */ B.forwardRef(dn);
function _n({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const mn = /* @__PURE__ */ B.forwardRef(_n);
function fn({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Ne = /* @__PURE__ */ B.forwardRef(fn), pn = "_clear_1qww1_3", hn = "_hidden_1qww1_22", yn = "_wash_1qww1_28", gn = "_panel_1qww1_33", vn = "_icon_1qww1_48", Z = {
  clear: pn,
  hidden: hn,
  wash: yn,
  panel: gn,
  icon: vn
};
function bn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: a,
  className: i,
  disabled: l,
  ...c
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...c,
      type: "button",
      className: [
        Z.clear,
        e === "panel" ? Z.panel : Z.wash,
        n ? Z.hidden : "",
        i
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || l,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), a?.(d);
      },
      children: /* @__PURE__ */ r(Ne, { className: Z.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const wn = "_field_x0w5g_3", kn = "_input_x0w5g_28", xn = "_slot_x0w5g_35", Sn = "_label_x0w5g_36", En = "_labelled_x0w5g_42", Nn = "_sizeMd_x0w5g_46", Ln = "_sizeLg_x0w5g_51", Cn = "_insetEnd_x0w5g_58", $n = "_surfaceWash_x0w5g_70", Bn = "_surfacePanel_x0w5g_74", jn = "_inputUi_x0w5g_115", In = "_inputMono_x0w5g_122", Mn = "_control_x0w5g_162", Rn = "_floating_x0w5g_183", N = {
  field: wn,
  input: kn,
  slot: xn,
  label: Sn,
  labelled: En,
  sizeMd: Nn,
  sizeLg: Ln,
  insetEnd: Cn,
  surfaceWash: $n,
  surfacePanel: Bn,
  inputUi: jn,
  inputMono: In,
  control: Mn,
  floating: Rn
}, Hn = {
  wash: N.surfaceWash,
  panel: N.surfacePanel
}, Fr = _e(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: a,
  clearable: i = !1,
  clearAriaLabel: l = "Clear",
  onClear: c,
  className: d,
  id: m,
  type: y = "text",
  value: f,
  defaultValue: k,
  label: u,
  onInput: S,
  disabled: h,
  "aria-label": v,
  ...b
}, p) {
  const x = W(), C = m ?? (u ? x : void 0), G = String(f ?? "").length > 0, [P, le] = M(
    () => String(k ?? "").length > 0
  ), A = f !== void 0 ? G : P, q = /* @__PURE__ */ r(
    "input",
    {
      ...b,
      ref: p,
      id: C,
      type: y,
      value: f,
      defaultValue: k,
      disabled: h,
      "aria-label": u ? void 0 : v,
      onInput: (F) => {
        f === void 0 && le(F.currentTarget.value.length > 0), S?.(F);
      },
      className: [N.input, o === "mono" ? N.inputMono : N.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ g(
    "span",
    {
      className: [
        N.field,
        t === "lg" ? N.sizeLg : N.sizeMd,
        Hn[n],
        u ? N.labelled : "",
        u && A ? N.floating : "",
        i && !h || a ? N.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: N.slot, "aria-hidden": !0, children: s }) : null,
        u ? /* @__PURE__ */ g("span", { className: N.control, children: [
          q,
          /* @__PURE__ */ r("label", { className: N.label, htmlFor: C, children: u })
        ] }) : q,
        i && !h ? /* @__PURE__ */ r(bn, { surface: n, label: l, hidden: !G, onClear: c }) : null,
        a ? /* @__PURE__ */ r("span", { className: N.slot, "aria-hidden": !0, children: a }) : null
      ]
    }
  );
}), Tn = "_root_k3c5z_3", An = "_input_k3c5z_10", Fn = "_surfaceWash_k3c5z_27", qn = "_surfacePanel_k3c5z_31", Dn = "_count_k3c5z_71", K = {
  root: Tn,
  input: An,
  surfaceWash: Fn,
  surfacePanel: qn,
  count: Dn
};
function qr({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: a,
  "aria-describedby": i,
  ...l
}) {
  const c = W(), d = o ?? c, m = W(), y = String(a ?? "").length, f = t && s != null, k = [i, f ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ g("div", { className: [K.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...l,
        id: d,
        value: a,
        maxLength: s,
        "aria-describedby": k,
        className: [K.input, e === "panel" ? K.surfacePanel : K.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ g("p", { id: m, className: K.count, children: [
      y,
      "/",
      s
    ] }) : null
  ] });
}
const On = "_root_dxxim_3", Wn = "_rootFullWidth_dxxim_13", zn = "_key_dxxim_17", Pn = "_keyBackspace_dxxim_54", Vn = "_backspaceIcon_dxxim_58", X = {
  root: On,
  rootFullWidth: Wn,
  key: zn,
  keyBackspace: Pn,
  backspaceIcon: Vn
}, Un = [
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
function Dr({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [X.root, n && X.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Un.map((s) => {
    const a = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [X.key, a && X.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": a ? "Delete" : s === "." ? "Decimal point" : s,
        children: a ? /* @__PURE__ */ r(mn, { className: X.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function z(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const a of t) {
    if (a >= "0" && a <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += a;
      continue;
    }
    a === "." && !o && (o = !0, n += a);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Zn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Kn(e, t) {
  const n = Zn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const a = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return a === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Xn(e, t) {
  return z(Kn(e, t));
}
function Yn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Gn(e, t) {
  return /^\d$/.test(t) ? z(`${e}${t}`) : z(e);
}
function Qn(e) {
  return e ? e.includes(".") ? z(e) : z(`${e}.`) : "0.";
}
function Jn(e) {
  return e ? z(e.slice(0, -1)) : "";
}
function Or(e, t) {
  return t === "backspace" ? Jn(e) : t === "." ? Qn(e) : Gn(e, t);
}
function eo(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const to = 479, Le = `(max-width: ${to}px)`;
function no(e) {
  const t = window.matchMedia(Le);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function oo() {
  return window.matchMedia(Le).matches;
}
function ro() {
  return !1;
}
function so() {
  return me(no, oo, ro);
}
function ao(e = typeof window > "u" ? "" : window.location.search) {
  const t = so(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function io() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Wr() {
  const [e, t] = M(!1), n = se(() => {
    io() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = se((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const lo = "_root_4e6qr_3", co = "_keypad_4e6qr_10", uo = "_field_4e6qr_16", _o = "_measure_4e6qr_31", mo = "_display_4e6qr_44", fo = "_input_4e6qr_45", po = "_fieldHasValue_4e6qr_70", ho = "_displayActive_4e6qr_74", yo = "_displayError_4e6qr_79", go = "_inputInert_4e6qr_100", vo = "_caret_4e6qr_104", bo = "_caretError_4e6qr_123", wo = "_describedBy_4e6qr_144", $ = {
  root: lo,
  keypad: co,
  field: uo,
  measure: _o,
  display: mo,
  input: fo,
  fieldHasValue: po,
  displayActive: ho,
  displayError: yo,
  inputInert: go,
  caret: vo,
  caretError: bo,
  describedBy: wo
};
function ko(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const ve = 2, xo = 2;
function So(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), a = Number.isFinite(s) ? s * 0.05 : 0, l = document.createElement("canvas").getContext("2d");
  if (!l) return n ? 0 : -4;
  l.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -a;
  if (!n) {
    const y = e.value.slice(t) || "0", f = l.measureText(y);
    return c - f.actualBoundingBoxLeft - ve - xo;
  }
  const d = l.measureText(n);
  return c + d.actualBoundingBoxRight + ve;
}
function be(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const zr = _e(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: a = "auto",
  focusOnOpen: i = !0,
  inputRef: l,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: m
}, y) {
  const f = ao(), u = (a === "auto" ? f : a) === "keypad", S = W(), h = L(null), v = L(null), b = L(null), [p, x] = M(!1), [C, G] = M(0), [P, le] = M(null), A = Yn(t), q = eo(t), F = !!s, $e = se(
    (w) => {
      h.current = w, be(y, w), be(l, w);
    },
    [y, l]
  ), ce = L(!1);
  T(() => {
    if (ce.current) return;
    if (!i || u) {
      ce.current = !0;
      return;
    }
    const w = window.setTimeout(() => {
      ce.current = !0;
      const R = h.current;
      R?.focus({ preventScroll: !0 }), R && document.activeElement === R && x(!0);
    }, 0);
    return () => window.clearTimeout(w);
  }, [i, u]);
  const V = se(() => {
    const w = h.current;
    if (!w) return;
    const R = So(w);
    G((U) => Math.abs(U - R) < 0.5 ? U : R);
  }, []);
  return T(() => {
    if (!p) return;
    const w = () => {
      document.activeElement === h.current && V();
    };
    return document.addEventListener("selectionchange", w), () => document.removeEventListener("selectionchange", w);
  }, [p, V]), ae(() => {
    p && V();
  }, [p, A, P, V]), ae(() => {
    const w = v.current, R = b.current;
    if (!w || !R) return;
    const U = () => {
      const Q = getComputedStyle(w), Be = (parseFloat(Q.paddingLeft) || 0) + (parseFloat(Q.paddingRight) || 0), je = w.clientWidth - Be, Ie = Number(Q.getPropertyValue("--semantic-component-amount-font-size")) || Number(Q.getPropertyValue("--primitives-fontSize-4xl")), pe = ko(R.scrollWidth, je, Ie);
      le((he) => he === pe ? he : pe);
    };
    U();
    const fe = new ResizeObserver(U);
    return fe.observe(w), () => fe.disconnect();
  }, [A]), /* @__PURE__ */ g(
    "div",
    {
      ref: v,
      className: [$.root, u ? $.keypad : "", c ? xe.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ g(
          "span",
          {
            className: [$.field, q ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: P === null ? void 0 : { "--amount-font-size": String(P) },
            children: [
              /* @__PURE__ */ r("span", { ref: b, className: $.measure, "aria-hidden": !0, children: A || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [$.display, q ? $.displayActive : "", F ? $.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: q ? A : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: $e,
                  type: "text",
                  inputMode: u ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, u ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (w) => n(Xn(w.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": F || void 0,
                  "aria-describedby": F ? S : void 0,
                  readOnly: u,
                  tabIndex: u ? -1 : void 0,
                  onFocus: () => {
                    x(!0), V();
                  },
                  onBlur: () => x(!1)
                }
              ),
              p && !u ? /* @__PURE__ */ r(
                "span",
                {
                  className: [$.caret, F ? $.caretError : ""].filter(Boolean).join(" "),
                  style: { left: C },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        F ? /* @__PURE__ */ r("span", { id: S, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), Eo = "_container_1w8ub_3", No = "_headerRow_1w8ub_10", Lo = "_stepName_1w8ub_16", Co = "_stepCount_1w8ub_25", $o = "_progressBar_1w8ub_34", Bo = "_segment_1w8ub_40", jo = "_active_1w8ub_47", Io = "_error_1w8ub_51", Mo = "_confirmed_1w8ub_55", H = {
  container: Eo,
  headerRow: No,
  stepName: Lo,
  stepCount: Co,
  progressBar: $o,
  segment: Bo,
  active: jo,
  error: Io,
  confirmed: Mo
};
function Ro({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const a = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ g("div", { className: H.container, children: [
    /* @__PURE__ */ g("div", { className: H.headerRow, children: [
      /* @__PURE__ */ r("span", { className: H.stepName, children: a }),
      s ? null : /* @__PURE__ */ r("span", { className: H.stepCount, children: i })
    ] }),
    /* @__PURE__ */ r("div", { className: H.progressBar, children: e.map((l, c) => {
      const d = c < t, m = [
        H.segment,
        n === "confirmed" && H.confirmed,
        n === "error" && d && H.error,
        n === "default" && d && H.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: m }, c);
    }) })
  ] });
}
const Ho = "_srOnly_1kuax_3", To = {
  srOnly: Ho
}, Ao = 220, Fo = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, qo = "_shell_1esmv_3", Do = "_shellSimple_1esmv_20", Oo = "_shellImmersive_1esmv_29", Wo = "_headerImmersive_1esmv_34", zo = "_headerSideSlot_1esmv_42", Po = "_back_1esmv_43", Vo = "_headerCenter_1esmv_44", Uo = "_close_1esmv_48", Zo = "_contentImmersive_1esmv_54", Ko = "_contentExit_1esmv_60", Xo = "_stepBodyEnter_1esmv_67", Yo = "_actionRowEnter_1esmv_68", Go = "_headerExit_1esmv_74", Qo = "_header_1esmv_34", Jo = "_headerSimple_1esmv_116", er = "_headerTitle_1esmv_138", tr = "_backIcon_1esmv_186", nr = "_headerNoSteps_1esmv_232", or = "_logoSlot_1esmv_236", rr = "_logo_1esmv_236", sr = "_stepsWrap_1esmv_247", ar = "_content_1esmv_54", ir = "_contentSimple_1esmv_263", lr = "_stepShell_1esmv_282", cr = "_stepShellFollowup_1esmv_290", dr = "_stepShellExit_1esmv_294", _ = {
  shell: qo,
  shellSimple: Do,
  shellImmersive: Oo,
  headerImmersive: Wo,
  headerSideSlot: zo,
  back: Po,
  headerCenter: Vo,
  close: Uo,
  contentImmersive: Zo,
  contentExit: Ko,
  stepBodyEnter: Xo,
  actionRowEnter: Yo,
  headerExit: Go,
  header: Qo,
  headerSimple: Jo,
  headerTitle: er,
  backIcon: tr,
  headerNoSteps: nr,
  logoSlot: or,
  logo: rr,
  stepsWrap: sr,
  content: ar,
  contentSimple: ir,
  stepShell: lr,
  stepShellFollowup: cr,
  stepShellExit: dr
}, Pr = _.actionRowEnter, Vr = _.stepBodyEnter;
function Ur({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: a = !1,
  chrome: i = "default",
  surface: l = "default",
  headerCenter: c,
  onBack: d,
  exiting: m = !1,
  onClose: y,
  closeButtonRef: f,
  children: k
}) {
  const u = L(null), S = f ?? u, h = i === "simple", v = l === "immersive", b = [
    _.header,
    (a || h) && _.headerNoSteps,
    h && _.headerSimple,
    v && _.headerImmersive,
    m && _.headerExit
  ].filter(Boolean).join(" "), p = [
    _.shell,
    h && _.shellSimple,
    v && _.shellImmersive
  ].filter(Boolean).join(" "), x = [
    _.content,
    h && _.contentSimple,
    v && _.contentImmersive,
    m && _.contentExit
  ].filter(Boolean).join(" "), C = /* @__PURE__ */ r(
    $t,
    {
      ref: S,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? _.close : void 0,
      icon: /* @__PURE__ */ r(Ne, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: y
    }
  );
  return /* @__PURE__ */ g("div", { className: p, style: m ? Fo : void 0, children: [
    /* @__PURE__ */ r("header", { className: b, children: h ? /* @__PURE__ */ g(re, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: _.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(un, { className: _.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: _.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: _.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: v ? To.srOnly : _.headerTitle, children: o }),
      C
    ] }) : /* @__PURE__ */ g(re, { children: [
      /* @__PURE__ */ r("div", { className: _.logoSlot, children: /* @__PURE__ */ r(Wt, { variant: "mark", tone: "auto", className: _.logo }) }),
      a ? null : /* @__PURE__ */ r("div", { className: _.stepsWrap, children: /* @__PURE__ */ r(
        Ro,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      C
    ] }) }),
    /* @__PURE__ */ r("div", { className: x, children: k })
  ] });
}
function ur() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Zr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = L(t);
  o.current = t;
  const s = L(e), a = L(e), i = L("idle"), l = L(null), [c, d] = M(e), [m, y] = M(t), [f, k] = M("idle"), [u, S] = M(!1);
  function h(b) {
    s.current = b, a.current = b, i.current = "idle", d(b), y(o.current), k("idle");
  }
  ae(() => {
    if (n || ur()) {
      l.current != null && (window.clearTimeout(l.current), l.current = null), e !== s.current && S(!0), h(e);
      return;
    }
    e !== s.current && (a.current = e, i.current !== "exit" && (i.current = "exit", k("exit"), l.current = window.setTimeout(() => {
      l.current = null, S(!0), h(a.current);
    }, Ao)));
  }, [e, n]), ae(() => {
    f === "idle" && e === c && y(t);
  }, [t, f, e, c]), T(
    () => () => {
      l.current != null && window.clearTimeout(l.current);
    },
    []
  );
  const v = [
    _.stepShell,
    f === "exit" ? _.stepShellExit : "",
    u && f !== "exit" ? _.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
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
let Y = 0, ne = null;
function _r() {
  if (Y += 1, Y > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ne = {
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
function mr() {
  if (Y = Math.max(0, Y - 1), Y > 0 || ne === null) return;
  const { body: e, documentElement: t } = document, n = ne;
  ne = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function fr(e) {
  T(() => {
    if (e)
      return _r(), mr;
  }, [e]);
}
const O = [];
let ie = !1;
function Ce(e) {
  if (e.key !== "Escape") return;
  const t = O[O.length - 1];
  t && (e.preventDefault(), t());
}
function pr() {
  ie || (ie = !0, document.addEventListener("keydown", Ce));
}
function hr() {
  O.length === 0 && ie && (document.removeEventListener("keydown", Ce), ie = !1);
}
function yr(e, t = !0) {
  const n = L(e);
  n.current = e, T(() => {
    if (!t) return;
    const o = () => n.current();
    return O.push(o), pr(), () => {
      const s = O.indexOf(o);
      s >= 0 && O.splice(s, 1), hr();
    };
  }, [t]);
}
const gr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function vr(e) {
  return Array.from(e.querySelectorAll(gr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function br(e, t = !0) {
  T(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const a = vr(e.current);
      if (a.length === 0) {
        s.preventDefault();
        return;
      }
      const i = a[0], l = a[a.length - 1], c = document.activeElement;
      if (s.shiftKey) {
        (c === i || !e.current.contains(c)) && (s.preventDefault(), l?.focus());
        return;
      }
      c === l && (s.preventDefault(), i?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let oe = 0;
const ue = /* @__PURE__ */ new Set();
function wr(e) {
  return ue.add(e), () => ue.delete(e);
}
function we() {
  return oe;
}
function ke() {
  ue.forEach((e) => e());
}
function Kr() {
  return oe += 1, ke(), () => {
    oe = Math.max(0, oe - 1), ke();
  };
}
function kr() {
  return me(wr, we, we);
}
function xr(e) {
  const t = L(null);
  T(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Sr = "_overlay_1mqtf_3", Er = "_overlaySkipEnter_1mqtf_25", Nr = "_overlayExiting_1mqtf_30", Lr = "_dialog_1mqtf_43", J = {
  overlay: Sr,
  overlaySkipEnter: Er,
  overlayExiting: Nr,
  dialog: Lr
};
function Xr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: a
}) {
  const i = L(null), l = kr(), c = l === 0;
  fr(!0), xr(!0), yr(n, !t), br(i, c && !t), T(() => {
    if (t || !c) return;
    (o?.current ?? i.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    J.overlay,
    s && J.overlaySkipEnter,
    t && J.overlayExiting
  ].filter(Boolean).join(" ");
  return Oe(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": l > 0 ? !0 : void 0,
        className: J.dialog,
        tabIndex: -1,
        children: a
      }
    ) }),
    document.body
  );
}
const Cr = "_root_yyo7x_4", $r = "_left_yyo7x_14", Br = "_right_yyo7x_15", jr = "_rootStack_yyo7x_25", ee = {
  root: Cr,
  left: $r,
  right: Br,
  rootStack: jr
};
function te({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    mt,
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
function Yr({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ee.root, o === "stack" && ee.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ g("footer", { className: s, children: [
    /* @__PURE__ */ r(te, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(te, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ g("footer", { className: s, children: [
    /* @__PURE__ */ r("div", { className: ee.left, children: t ? /* @__PURE__ */ r(te, { action: t, fallback: "secondary" }) : null }),
    /* @__PURE__ */ r("div", { className: ee.right, children: /* @__PURE__ */ r(te, { action: e, fallback: "primary" }) })
  ] });
}
const Gr = xe.shake;
export {
  zr as AmountInput,
  Wt as ArmadaLogo,
  mt as Button,
  bn as ClearButton,
  Yr as FlowFooter,
  Xr as FlowModalOverlay,
  $t as IconButton,
  to as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Le as MOBILE_LAYOUT_QUERY,
  Ur as ModalShell,
  Zr as ModalStepSwitch,
  Dr as NumericKeypad,
  Se as Spinner,
  Ro as Steps,
  Tr as Text,
  qr as TextArea,
  Fr as TextField,
  Ar as Tooltip,
  Jn as applyKeypadBackspace,
  Qn as applyKeypadDecimal,
  Gn as applyKeypadDigit,
  Or as applyKeypadKey,
  Yn as formatAmountInputDisplay,
  eo as hasActiveAmount,
  Gr as incompleteCtaShakeClass,
  Pr as modalActionRowEnter,
  Vr as modalStepBodyEnter,
  Kr as registerNestedDialog,
  Xn as sanitizeAmountEdit,
  z as sanitizeAmountInput,
  ao as useAmountEntryMode,
  fr as useBodyScrollLock,
  yr as useEscapeKey,
  br as useFocusTrap,
  so as useMobileLayout,
  kr as useNestedDialogCount,
  Wr as useNudgeShake,
  xr as useRestoreFocus
};
