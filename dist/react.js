import { jsx as r, jsxs as g, Fragment as se } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as Re, forwardRef as me, useId as W, useSyncExternalStore as fe, useRef as N, useState as M, useEffect as F, isValidElement as He, cloneElement as Fe, useCallback as le, useLayoutEffect as ie } from "react";
import { useFloating as Te, autoUpdate as Ae, offset as De, flip as qe, shift as Oe } from "@floating-ui/react";
import { createPortal as We } from "react-dom";
const Pe = "_shake_1hdv3_2", Se = {
  shake: Pe
}, ze = "_spinner_1ijdj_3", Ve = "_ring_1ijdj_10", Ue = "_md_1ijdj_14", Ze = "_sm_1ijdj_24", Xe = "_lavender_1ijdj_34", Ke = "_current_1ijdj_38", Ye = "_tick_1ijdj_42", Ge = "_tickSweep_1ijdj_1", q = {
  spinner: ze,
  ring: Ve,
  md: Ue,
  sm: Ze,
  lavender: Xe,
  current: Ke,
  tick: Ye,
  tickSweep: Ge,
  static: "_static_1ijdj_92"
}, Qe = { sm: 12, md: 24 };
function Ce({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Qe[e], s = Re(() => Array.from({ length: o }, (i, a) => a), [o]), l = [q.spinner, q[e], q[t], n === "static" ? q.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: l,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: q.ring, children: s.map((i) => /* @__PURE__ */ r("span", { className: q.tick, style: { "--i": i } }, i)) })
    }
  );
}
const Je = "_btn_1gxj9_4", et = "_sm_1gxj9_28", tt = "_md_1gxj9_35", nt = "_lg_1gxj9_42", ot = "_leading_1gxj9_49", rt = "_trailing_1gxj9_52", st = "_icon_1gxj9_56", lt = "_primary_1gxj9_80", it = "_hero_1gxj9_85", at = "_secondary_1gxj9_95", ct = "_panel_1gxj9_100", dt = "_ghost_1gxj9_105", ut = "_loading_1gxj9_110", _t = "_notReady_1gxj9_115", mt = "_disabled_1gxj9_120", j = {
  btn: Je,
  sm: et,
  md: tt,
  lg: nt,
  leading: ot,
  trailing: rt,
  icon: st,
  primary: lt,
  hero: it,
  secondary: at,
  panel: ct,
  ghost: dt,
  loading: ut,
  notReady: _t,
  disabled: mt
};
function ft({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: l,
  loading: i = !1,
  disabled: a = !1,
  notReady: c = !1,
  onNotReadyClick: d,
  href: _,
  target: y,
  rel: u,
  onClick: v,
  type: m = "button",
  className: S
}) {
  const h = l != null || i, b = c && !a, w = [
    j.btn,
    j[e],
    j[t],
    n === "panel" && j.panel,
    s != null && j.leading,
    h && j.trailing,
    i && j.loading,
    a && j.disabled,
    b && !i && j.notReady,
    S ?? ""
  ].filter(Boolean).join(" "), p = (L) => {
    if (i || a) {
      L.preventDefault();
      return;
    }
    if (c) {
      L.preventDefault(), d?.();
      return;
    }
    v?.();
  }, x = /* @__PURE__ */ g(se, { children: [
    s != null ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    h ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(Ce, { size: "sm", tone: "current" }) : l }) : null
  ] });
  return _ !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: w,
      href: a ? void 0 : _,
      target: y,
      rel: u,
      "aria-disabled": a || b ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: p,
      children: x
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: m,
      className: w,
      disabled: a,
      "aria-disabled": b ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: p,
      children: x
    }
  );
}
const pt = "_button_2bqdl_4", ht = "_circle_2bqdl_22", yt = "_sm_2bqdl_36", gt = "_md_2bqdl_52", vt = "_lg_2bqdl_57", bt = "_icon_2bqdl_62", wt = "_label_2bqdl_87", kt = "_primary_2bqdl_91", xt = "_hero_2bqdl_96", St = "_secondary_2bqdl_106", Ct = "_panel_2bqdl_111", Et = "_ghost_2bqdl_116", Nt = "_loading_2bqdl_121", Lt = "_notReady_2bqdl_126", $t = "_disabled_2bqdl_131", I = {
  button: pt,
  circle: ht,
  sm: yt,
  md: gt,
  lg: vt,
  icon: bt,
  label: wt,
  primary: kt,
  hero: xt,
  secondary: St,
  panel: Ct,
  ghost: Et,
  loading: Nt,
  notReady: Lt,
  disabled: $t
}, Bt = me(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: l,
  "aria-label": i,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: _,
  onClick: y,
  type: u = "button",
  className: v
}, m) {
  const S = d && !c, h = [
    I.button,
    I[t],
    I[n],
    o === "panel" && I.panel,
    a && I.loading,
    c && I.disabled,
    S && !a && I.notReady,
    v ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: m,
      type: u,
      className: h,
      onClick: (w) => {
        if (a || c) {
          w.preventDefault();
          return;
        }
        if (d) {
          w.preventDefault(), _?.();
          return;
        }
        y?.();
      },
      disabled: c,
      "aria-label": i,
      "aria-disabled": S ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: I.circle, children: /* @__PURE__ */ r("span", { className: I.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ r(Ce, { size: "sm", tone: "current" }) : s }) }),
        l !== void 0 ? /* @__PURE__ */ r("span", { className: `${I.label} armada-text-ui-label-md`, children: l }) : null
      ]
    }
  );
});
function jt(e) {
  return `armada-text-${e}`;
}
const It = "_root_14vmn_3", Mt = "_primary_14vmn_7", Rt = "_secondary_14vmn_11", Ht = "_muted_14vmn_15", ge = {
  root: It,
  primary: Mt,
  secondary: Rt,
  muted: Ht
};
function Pr({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const l = [jt(e), ge.root, ge[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: l, ...s });
}
const Ft = "_gem_11k5t_3", Tt = "_deep_11k5t_10", At = "_current_11k5t_17", Dt = "_auto_11k5t_24", qt = "_wordmark_11k5t_31", ve = {
  gem: Ft,
  deep: Tt,
  current: At,
  auto: Dt,
  wordmark: qt
}, Ot = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Wt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Pt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const l = `${W().replace(/:/g, "")}-sunrise`, i = `url(#${l})`, a = [ve[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "svg",
    {
      className: a,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Ot.map((d) => /* @__PURE__ */ r("path", { d, fill: i }, d)),
        e === "full" ? /* @__PURE__ */ r("path", { d: Wt, className: ve.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ g("linearGradient", { id: l, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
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
function Vt() {
  return window.matchMedia(Ee).matches;
}
function Ut() {
  return !0;
}
function Zt() {
  return fe(zt, Vt, Ut);
}
const Xt = "_wrapper_g3fmr_4", Kt = "_tooltip_g3fmr_10", Yt = "_enter_g3fmr_30", Gt = "_centered_g3fmr_47", Qt = "_centeredText_g3fmr_58", Jt = "_rich_g3fmr_69", en = "_title_g3fmr_77", tn = "_description_g3fmr_85", nn = "_bulletList_g3fmr_94", on = "_bulletItem_g3fmr_103", rn = "_bulletDot_g3fmr_109", sn = "_bulletText_g3fmr_118", ln = "_action_g3fmr_126", an = "_actionText_g3fmr_142", cn = "_tail_g3fmr_154", C = {
  wrapper: Xt,
  tooltip: Kt,
  enter: Yt,
  centered: Gt,
  centeredText: Qt,
  rich: Jt,
  title: en,
  description: tn,
  bulletList: nn,
  bulletItem: on,
  bulletDot: rn,
  bulletText: sn,
  action: ln,
  actionText: an,
  tail: cn
}, ue = 8;
function zr(e) {
  const t = W(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, l = e.open !== void 0, i = Zt(), [a, c] = M(!1), d = l ? !!e.open : a, _ = () => c(!0), y = () => c(!1), { refs: u, floatingStyles: v, isPositioned: m, placement: S } = Te({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [De(ue), qe({ padding: ue }), Oe({ padding: ue })],
    whileElementsMounted: Ae
  });
  F(() => {
    if (l || i || !d) return;
    function p(x) {
      const L = n.current;
      L && (x.target instanceof Node && L.contains(x.target) || c(!1));
    }
    return document.addEventListener("pointerdown", p), () => document.removeEventListener("pointerdown", p);
  }, [l, i, d]);
  const [h, b = "center"] = S.split("-"), w = (p) => {
    p.key === "Escape" && (c(!1), n.current?.focus());
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: C.wrapper,
      onMouseEnter: !l && i ? _ : void 0,
      onMouseLeave: !l && i ? y : void 0,
      onClick: !l && !i ? () => c((p) => !p) : void 0,
      onFocus: !l && i && !o ? _ : void 0,
      onBlur: !l && i && !o ? y : void 0,
      onFocusCapture: !l && i && o ? _ : void 0,
      onBlurCapture: !l && i && o ? y : void 0,
      onKeyDown: o ? void 0 : w,
      ref: (p) => {
        n.current = p;
        const x = p?.querySelector("[data-tooltip-anchor]");
        u.setReference(x ?? p);
      },
      children: [
        dn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ g(
          "div",
          {
            id: t,
            ref: u.setFloating,
            style: { ...v, visibility: m ? "visible" : "hidden" },
            className: [
              C.tooltip,
              C.tail,
              m && C.enter,
              e.variant === "centered" && C.centered,
              e.variant === "rich" && C.rich,
              e.variant === "action" && C.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": h,
            "data-align": b,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: C.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: C.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ g(se, { children: [
                /* @__PURE__ */ r("p", { className: C.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: C.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: C.bulletList, children: e.bullets.map((p, x) => /* @__PURE__ */ g("li", { className: C.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: C.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: C.bulletText, children: p })
                ] }, x)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function dn(e, t) {
  if (!He(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return Fe(n, { "aria-describedby": o || void 0 });
}
function un({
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
const _n = /* @__PURE__ */ B.forwardRef(un);
function mn({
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
const fn = /* @__PURE__ */ B.forwardRef(mn);
function pn({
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
const Ne = /* @__PURE__ */ B.forwardRef(pn), hn = "_clear_1qww1_3", yn = "_hidden_1qww1_22", gn = "_wash_1qww1_28", vn = "_panel_1qww1_33", bn = "_icon_1qww1_48", Z = {
  clear: hn,
  hidden: yn,
  wash: gn,
  panel: vn,
  icon: bn
};
function wn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: l,
  className: i,
  disabled: a,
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
      disabled: n || a,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), l?.(d);
      },
      children: /* @__PURE__ */ r(Ne, { className: Z.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const kn = "_field_x0w5g_3", xn = "_input_x0w5g_28", Sn = "_slot_x0w5g_35", Cn = "_label_x0w5g_36", En = "_labelled_x0w5g_42", Nn = "_sizeMd_x0w5g_46", Ln = "_sizeLg_x0w5g_51", $n = "_insetEnd_x0w5g_58", Bn = "_surfaceWash_x0w5g_70", jn = "_surfacePanel_x0w5g_74", In = "_inputUi_x0w5g_115", Mn = "_inputMono_x0w5g_122", Rn = "_control_x0w5g_162", Hn = "_floating_x0w5g_183", E = {
  field: kn,
  input: xn,
  slot: Sn,
  label: Cn,
  labelled: En,
  sizeMd: Nn,
  sizeLg: Ln,
  insetEnd: $n,
  surfaceWash: Bn,
  surfacePanel: jn,
  inputUi: In,
  inputMono: Mn,
  control: Rn,
  floating: Hn
}, Fn = {
  wash: E.surfaceWash,
  panel: E.surfacePanel
}, Vr = me(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: l,
  clearable: i = !1,
  clearAriaLabel: a = "Clear",
  onClear: c,
  className: d,
  id: _,
  type: y = "text",
  value: u,
  defaultValue: v,
  label: m,
  onInput: S,
  disabled: h,
  "aria-label": b,
  ...w
}, p) {
  const x = W(), L = _ ?? (m ? x : void 0), G = String(u ?? "").length > 0, [z, ce] = M(
    () => String(v ?? "").length > 0
  ), T = u !== void 0 ? G : z, D = /* @__PURE__ */ r(
    "input",
    {
      ...w,
      ref: p,
      id: L,
      type: y,
      value: u,
      defaultValue: v,
      disabled: h,
      "aria-label": m ? void 0 : b,
      onInput: (A) => {
        u === void 0 && ce(A.currentTarget.value.length > 0), S?.(A);
      },
      className: [E.input, o === "mono" ? E.inputMono : E.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ g(
    "span",
    {
      className: [
        E.field,
        t === "lg" ? E.sizeLg : E.sizeMd,
        Fn[n],
        m ? E.labelled : "",
        m && T ? E.floating : "",
        i && !h || l ? E.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ r("span", { className: E.slot, "aria-hidden": !0, children: s }) : null,
        m ? /* @__PURE__ */ g("span", { className: E.control, children: [
          D,
          /* @__PURE__ */ r("label", { className: E.label, htmlFor: L, children: m })
        ] }) : D,
        i && !h ? /* @__PURE__ */ r(wn, { surface: n, label: a, hidden: !G, onClear: c }) : null,
        l ? /* @__PURE__ */ r("span", { className: E.slot, "aria-hidden": !0, children: l }) : null
      ]
    }
  );
}), Tn = "_root_k3c5z_3", An = "_input_k3c5z_10", Dn = "_surfaceWash_k3c5z_27", qn = "_surfacePanel_k3c5z_31", On = "_count_k3c5z_71", X = {
  root: Tn,
  input: An,
  surfaceWash: Dn,
  surfacePanel: qn,
  count: On
};
function Ur({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: l,
  "aria-describedby": i,
  ...a
}) {
  const c = W(), d = o ?? c, _ = W(), y = String(l ?? "").length, u = t && s != null, v = [i, u ? _ : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ g("div", { className: [X.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...a,
        id: d,
        value: l,
        maxLength: s,
        "aria-describedby": v,
        className: [X.input, e === "panel" ? X.surfacePanel : X.surfaceWash].join(" ")
      }
    ),
    u ? /* @__PURE__ */ g("p", { id: _, className: X.count, children: [
      y,
      "/",
      s
    ] }) : null
  ] });
}
const Wn = "_root_dxxim_3", Pn = "_rootFullWidth_dxxim_13", zn = "_key_dxxim_17", Vn = "_keyBackspace_dxxim_54", Un = "_backspaceIcon_dxxim_58", K = {
  root: Wn,
  rootFullWidth: Pn,
  key: zn,
  keyBackspace: Vn,
  backspaceIcon: Un
}, Zn = [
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
function Zr({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [K.root, n && K.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: Zn.map((s) => {
    const l = s === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [K.key, l && K.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": l ? "Delete" : s === "." ? "Decimal point" : s,
        children: l ? /* @__PURE__ */ r(fn, { className: K.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function P(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const l of t) {
    if (l >= "0" && l <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += l;
      continue;
    }
    l === "." && !o && (o = !0, n += l);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Xn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Kn(e, t) {
  const n = Xn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const l = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return l === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Yn(e, t) {
  return P(Kn(e, t));
}
function Gn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Qn(e, t) {
  return /^\d$/.test(t) ? P(`${e}${t}`) : P(e);
}
function Jn(e) {
  return e ? e.includes(".") ? P(e) : P(`${e}.`) : "0.";
}
function eo(e) {
  return e ? P(e.slice(0, -1)) : "";
}
function Xr(e, t) {
  return t === "backspace" ? eo(e) : t === "." ? Jn(e) : Qn(e, t);
}
function to(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const no = 479, Le = `(max-width: ${no}px)`;
function oo(e) {
  const t = window.matchMedia(Le);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function ro() {
  return window.matchMedia(Le).matches;
}
function so() {
  return !1;
}
function lo() {
  return fe(oo, ro, so);
}
function io(e = typeof window > "u" ? "" : window.location.search) {
  const t = lo(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function ao() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Kr() {
  const [e, t] = M(!1), n = le(() => {
    ao() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = le((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const co = "_root_4e6qr_3", uo = "_keypad_4e6qr_10", _o = "_field_4e6qr_16", mo = "_measure_4e6qr_31", fo = "_display_4e6qr_44", po = "_input_4e6qr_45", ho = "_fieldHasValue_4e6qr_70", yo = "_displayActive_4e6qr_74", go = "_displayError_4e6qr_79", vo = "_inputInert_4e6qr_100", bo = "_caret_4e6qr_104", wo = "_caretError_4e6qr_123", ko = "_describedBy_4e6qr_144", $ = {
  root: co,
  keypad: uo,
  field: _o,
  measure: mo,
  display: fo,
  input: po,
  fieldHasValue: ho,
  displayActive: yo,
  displayError: go,
  inputInert: vo,
  caret: bo,
  caretError: wo,
  describedBy: ko
};
function xo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const be = 2, So = 2;
function Co(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), l = Number.isFinite(s) ? s * 0.05 : 0, a = document.createElement("canvas").getContext("2d");
  if (!a) return n ? 0 : -4;
  a.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const c = -l;
  if (!n) {
    const y = e.value.slice(t) || "0", u = a.measureText(y);
    return c - u.actualBoundingBoxLeft - be - So;
  }
  const d = a.measureText(n);
  return c + d.actualBoundingBoxRight + be;
}
function we(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Yr = me(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: l = "auto",
  focusOnOpen: i = !0,
  inputRef: a,
  shaking: c = !1,
  onShakeAnimationEnd: d,
  className: _
}, y) {
  const u = io(), m = (l === "auto" ? u : l) === "keypad", S = W(), h = N(null), b = N(null), w = N(null), [p, x] = M(!1), [L, G] = M(0), [z, ce] = M(null), T = Gn(t), D = to(t), A = !!s, Be = le(
    (k) => {
      h.current = k, we(y, k), we(a, k);
    },
    [y, a]
  ), de = N(!1);
  F(() => {
    if (de.current) return;
    if (!i || m) {
      de.current = !0;
      return;
    }
    const k = window.setTimeout(() => {
      de.current = !0;
      const R = h.current;
      R?.focus({ preventScroll: !0 }), R && document.activeElement === R && x(!0);
    }, 0);
    return () => window.clearTimeout(k);
  }, [i, m]);
  const V = le(() => {
    const k = h.current;
    if (!k) return;
    const R = Co(k);
    G((U) => Math.abs(U - R) < 0.5 ? U : R);
  }, []);
  return F(() => {
    if (!p) return;
    const k = () => {
      document.activeElement === h.current && V();
    };
    return document.addEventListener("selectionchange", k), () => document.removeEventListener("selectionchange", k);
  }, [p, V]), ie(() => {
    p && V();
  }, [p, T, z, V]), ie(() => {
    const k = b.current, R = w.current;
    if (!k || !R) return;
    const U = () => {
      const Q = getComputedStyle(k), je = (parseFloat(Q.paddingLeft) || 0) + (parseFloat(Q.paddingRight) || 0), Ie = k.clientWidth - je, Me = Number(Q.getPropertyValue("--semantic-component-amount-font-size")) || Number(Q.getPropertyValue("--primitives-fontSize-4xl")), he = xo(R.scrollWidth, Ie, Me);
      ce((ye) => ye === he ? ye : he);
    };
    U();
    const pe = new ResizeObserver(U);
    return pe.observe(k), () => pe.disconnect();
  }, [T]), /* @__PURE__ */ g(
    "div",
    {
      ref: b,
      className: [$.root, m ? $.keypad : "", c ? Se.shake : "", _].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ g(
          "span",
          {
            className: [$.field, D ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: z === null ? void 0 : { "--amount-font-size": String(z) },
            children: [
              /* @__PURE__ */ r("span", { ref: w, className: $.measure, "aria-hidden": !0, children: T || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [$.display, D ? $.displayActive : "", A ? $.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: D ? T : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: Be,
                  type: "text",
                  inputMode: m ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, m ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: T,
                  onChange: (k) => n(Yn(k.target.value, T)),
                  "aria-label": o,
                  "aria-invalid": A || void 0,
                  "aria-describedby": A ? S : void 0,
                  readOnly: m,
                  tabIndex: m ? -1 : void 0,
                  onFocus: () => {
                    x(!0), V();
                  },
                  onBlur: () => x(!1)
                }
              ),
              p && !m ? /* @__PURE__ */ r(
                "span",
                {
                  className: [$.caret, A ? $.caretError : ""].filter(Boolean).join(" "),
                  style: { left: L },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        A ? /* @__PURE__ */ r("span", { id: S, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), Eo = "_container_1w8ub_3", No = "_headerRow_1w8ub_10", Lo = "_stepName_1w8ub_16", $o = "_stepCount_1w8ub_25", Bo = "_progressBar_1w8ub_34", jo = "_segment_1w8ub_40", Io = "_active_1w8ub_47", Mo = "_error_1w8ub_51", Ro = "_confirmed_1w8ub_55", H = {
  container: Eo,
  headerRow: No,
  stepName: Lo,
  stepCount: $o,
  progressBar: Bo,
  segment: jo,
  active: Io,
  error: Mo,
  confirmed: Ro
};
function Ho({
  steps: e,
  currentStep: t,
  status: n = "default",
  label: o,
  hideStepCount: s = !1
}) {
  const l = o ?? e[t - 1] ?? "", i = n === "confirmed" ? `Step ${e.length} of ${e.length}` : `Step ${t} of ${e.length}`;
  return /* @__PURE__ */ g("div", { className: H.container, children: [
    /* @__PURE__ */ g("div", { className: H.headerRow, children: [
      /* @__PURE__ */ r("span", { className: H.stepName, children: l }),
      s ? null : /* @__PURE__ */ r("span", { className: H.stepCount, children: i })
    ] }),
    /* @__PURE__ */ r("div", { className: H.progressBar, children: e.map((a, c) => {
      const d = c < t, _ = [
        H.segment,
        n === "confirmed" && H.confirmed,
        n === "error" && d && H.error,
        n === "default" && d && H.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ r("div", { className: _ }, c);
    }) })
  ] });
}
const Fo = "_srOnly_1kuax_3", To = {
  srOnly: Fo
}, Ao = 220, Do = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, qo = "_shell_1esmv_3", Oo = "_shellSimple_1esmv_20", Wo = "_shellImmersive_1esmv_29", Po = "_headerImmersive_1esmv_34", zo = "_headerSideSlot_1esmv_42", Vo = "_back_1esmv_43", Uo = "_headerCenter_1esmv_44", Zo = "_close_1esmv_48", Xo = "_contentImmersive_1esmv_54", Ko = "_contentExit_1esmv_60", Yo = "_stepBodyEnter_1esmv_67", Go = "_actionRowEnter_1esmv_68", Qo = "_headerExit_1esmv_74", Jo = "_header_1esmv_34", er = "_headerSimple_1esmv_116", tr = "_headerTitle_1esmv_138", nr = "_backIcon_1esmv_186", or = "_headerNoSteps_1esmv_232", rr = "_logoSlot_1esmv_236", sr = "_logo_1esmv_236", lr = "_stepsWrap_1esmv_247", ir = "_content_1esmv_54", ar = "_contentSimple_1esmv_263", cr = "_stepShell_1esmv_282", dr = "_stepShellFollowup_1esmv_290", ur = "_stepShellExit_1esmv_294", f = {
  shell: qo,
  shellSimple: Oo,
  shellImmersive: Wo,
  headerImmersive: Po,
  headerSideSlot: zo,
  back: Vo,
  headerCenter: Uo,
  close: Zo,
  contentImmersive: Xo,
  contentExit: Ko,
  stepBodyEnter: Yo,
  actionRowEnter: Go,
  headerExit: Qo,
  header: Jo,
  headerSimple: er,
  headerTitle: tr,
  backIcon: nr,
  headerNoSteps: or,
  logoSlot: rr,
  logo: sr,
  stepsWrap: lr,
  content: ir,
  contentSimple: ar,
  stepShell: cr,
  stepShellFollowup: dr,
  stepShellExit: ur
}, Gr = f.actionRowEnter, Qr = f.stepBodyEnter;
function _r({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: l = !1,
  chrome: i = "default",
  surface: a = "default",
  headerCenter: c,
  onBack: d,
  exiting: _ = !1,
  onClose: y,
  closeButtonRef: u,
  children: v
}) {
  const m = N(null), S = u ?? m, h = i === "simple", b = a === "immersive", w = [
    f.header,
    (l || h) && f.headerNoSteps,
    h && f.headerSimple,
    b && f.headerImmersive,
    _ && f.headerExit
  ].filter(Boolean).join(" "), p = [
    f.shell,
    h && f.shellSimple,
    b && f.shellImmersive
  ].filter(Boolean).join(" "), x = [
    f.content,
    h && f.contentSimple,
    b && f.contentImmersive,
    _ && f.contentExit
  ].filter(Boolean).join(" "), L = /* @__PURE__ */ r(
    Bt,
    {
      ref: S,
      variant: b ? "secondary" : "ghost",
      size: "sm",
      className: b ? f.close : void 0,
      icon: /* @__PURE__ */ r(Ne, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: y
    }
  );
  return /* @__PURE__ */ g("div", { className: p, style: _ ? Do : void 0, children: [
    /* @__PURE__ */ r("header", { className: w, children: h ? /* @__PURE__ */ g(se, { children: [
      d ? /* @__PURE__ */ r("button", { type: "button", className: f.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ r(_n, { className: f.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ r("span", { className: f.headerSideSlot, "aria-hidden": !0 }),
      c ? /* @__PURE__ */ r("div", { className: f.headerCenter, children: c }) : /* @__PURE__ */ r("h1", { className: b ? To.srOnly : f.headerTitle, children: o }),
      L
    ] }) : /* @__PURE__ */ g(se, { children: [
      /* @__PURE__ */ r("div", { className: f.logoSlot, children: /* @__PURE__ */ r(Pt, { variant: "mark", tone: "auto", className: f.logo }) }),
      l ? null : /* @__PURE__ */ r("div", { className: f.stepsWrap, children: /* @__PURE__ */ r(
        Ho,
        {
          steps: e,
          currentStep: t,
          status: n,
          label: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      L
    ] }) }),
    /* @__PURE__ */ r("div", { className: x, children: v })
  ] });
}
function mr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function fr({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), l = N(e), i = N("idle"), a = N(null), [c, d] = M(e), [_, y] = M(t), [u, v] = M("idle"), [m, S] = M(!1);
  function h(w) {
    s.current = w, l.current = w, i.current = "idle", d(w), y(o.current), v("idle");
  }
  ie(() => {
    if (n || mr()) {
      a.current != null && (window.clearTimeout(a.current), a.current = null), e !== s.current && S(!0), h(e);
      return;
    }
    e !== s.current && (l.current = e, i.current !== "exit" && (i.current = "exit", v("exit"), a.current = window.setTimeout(() => {
      a.current = null, S(!0), h(l.current);
    }, Ao)));
  }, [e, n]), ie(() => {
    u === "idle" && e === c && y(t);
  }, [t, u, e, c]), F(
    () => () => {
      a.current != null && window.clearTimeout(a.current);
    },
    []
  );
  const b = [
    f.stepShell,
    u === "exit" ? f.stepShellExit : "",
    m && u !== "exit" ? f.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "div",
    {
      className: b,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: _
    }
  );
}
let Y = 0, oe = null;
function pr() {
  if (Y += 1, Y > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  oe = {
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
function hr() {
  if (Y = Math.max(0, Y - 1), Y > 0 || oe === null) return;
  const { body: e, documentElement: t } = document, n = oe;
  oe = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function yr(e) {
  F(() => {
    if (e)
      return pr(), hr;
  }, [e]);
}
const O = [];
let ae = !1;
function $e(e) {
  if (e.key !== "Escape") return;
  const t = O[O.length - 1];
  t && (e.preventDefault(), t());
}
function gr() {
  ae || (ae = !0, document.addEventListener("keydown", $e));
}
function vr() {
  O.length === 0 && ae && (document.removeEventListener("keydown", $e), ae = !1);
}
function br(e, t = !0) {
  const n = N(e);
  n.current = e, F(() => {
    if (!t) return;
    const o = () => n.current();
    return O.push(o), gr(), () => {
      const s = O.indexOf(o);
      s >= 0 && O.splice(s, 1), vr();
    };
  }, [t]);
}
const wr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function kr(e) {
  return Array.from(e.querySelectorAll(wr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function xr(e, t = !0) {
  F(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const l = kr(e.current);
      if (l.length === 0) {
        s.preventDefault();
        return;
      }
      const i = l[0], a = l[l.length - 1], c = document.activeElement;
      if (s.shiftKey) {
        (c === i || !e.current.contains(c)) && (s.preventDefault(), a?.focus());
        return;
      }
      c === a && (s.preventDefault(), i?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let re = 0;
const _e = /* @__PURE__ */ new Set();
function Sr(e) {
  return _e.add(e), () => _e.delete(e);
}
function ke() {
  return re;
}
function xe() {
  _e.forEach((e) => e());
}
function Jr() {
  return re += 1, xe(), () => {
    re = Math.max(0, re - 1), xe();
  };
}
function Cr() {
  return fe(Sr, ke, ke);
}
function Er(e) {
  const t = N(null);
  F(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const Nr = "_overlay_1mqtf_3", Lr = "_overlaySkipEnter_1mqtf_25", $r = "_overlayExiting_1mqtf_30", Br = "_dialog_1mqtf_43", J = {
  overlay: Nr,
  overlaySkipEnter: Lr,
  overlayExiting: $r,
  dialog: Br
};
function jr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  children: l
}) {
  const i = N(null), a = Cr(), c = a === 0;
  yr(!0), Er(!0), br(n, !t), xr(i, c && !t), F(() => {
    if (t || !c) return;
    (o?.current ?? i.current)?.focus({ preventScroll: !0 });
  }, [t, c, o]);
  const d = [
    J.overlay,
    s && J.overlaySkipEnter,
    t && J.overlayExiting
  ].filter(Boolean).join(" ");
  return We(
    /* @__PURE__ */ r("div", { className: d, children: /* @__PURE__ */ r(
      "div",
      {
        ref: i,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        "aria-hidden": a > 0 ? !0 : void 0,
        className: J.dialog,
        tabIndex: -1,
        children: l
      }
    ) }),
    document.body
  );
}
const Ir = "_root_yyo7x_4", Mr = "_left_yyo7x_14", Rr = "_right_yyo7x_15", Hr = "_rootStack_yyo7x_25", ee = {
  root: Ir,
  left: Mr,
  right: Rr,
  rootStack: Hr
};
function te({ action: e, fallback: t }) {
  return /* @__PURE__ */ r(
    ft,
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
function es({ primary: e, secondary: t, className: n, layout: o = "row" }) {
  const s = [ee.root, o === "stack" && ee.rootStack, n].filter(Boolean).join(" ");
  return o === "stack" ? /* @__PURE__ */ g("footer", { className: s, children: [
    /* @__PURE__ */ r(te, { action: e, fallback: "primary" }),
    t ? /* @__PURE__ */ r(te, { action: t, fallback: "secondary" }) : null
  ] }) : /* @__PURE__ */ g("footer", { className: s, children: [
    /* @__PURE__ */ r("div", { className: ee.left, children: t ? /* @__PURE__ */ r(te, { action: t, fallback: "secondary" }) : null }),
    /* @__PURE__ */ r("div", { className: ee.right, children: /* @__PURE__ */ r(te, { action: e, fallback: "primary" }) })
  ] });
}
const Fr = "_stepColumn_1ge1e_4", Tr = "_stepColumnFill_1ge1e_13", ne = {
  stepColumn: Fr,
  stepColumnFill: Tr
}, Ar = ["Amount", "Review", "Confirm"];
function ts({
  open: e,
  onClose: t,
  flowLabel: n = "Deposit",
  steps: o = Ar,
  currentStep: s,
  status: l = "default",
  hideSteps: i = !1,
  exiting: a = !1,
  stepKey: c,
  chrome: d = "default",
  headerCenter: _,
  onBack: y,
  fill: u = !1,
  children: v
}) {
  return !e && !a ? null : /* @__PURE__ */ r(jr, { label: n, exiting: a, onClose: t, children: /* @__PURE__ */ r(
    _r,
    {
      steps: o,
      currentStep: s,
      status: l,
      hideSteps: i,
      exiting: a,
      flowLabel: n,
      chrome: d,
      headerCenter: _,
      onBack: y,
      onClose: t,
      children: c !== void 0 ? /* @__PURE__ */ r(fr, { stepKey: c, skipExit: a, children: /* @__PURE__ */ r("div", { className: [ne.stepColumn, u && ne.stepColumnFill].filter(Boolean).join(" "), children: v }) }) : /* @__PURE__ */ r("div", { className: [ne.stepColumn, u && ne.stepColumnFill].filter(Boolean).join(" "), children: v })
    }
  ) });
}
const ns = Se.shake;
export {
  Yr as AmountInput,
  Pt as ArmadaLogo,
  ft as Button,
  wn as ClearButton,
  es as FlowFooter,
  jr as FlowModalOverlay,
  ts as FlowShell,
  Bt as IconButton,
  no as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Le as MOBILE_LAYOUT_QUERY,
  _r as ModalShell,
  fr as ModalStepSwitch,
  Zr as NumericKeypad,
  Ce as Spinner,
  Ho as Steps,
  Pr as Text,
  Ur as TextArea,
  Vr as TextField,
  zr as Tooltip,
  eo as applyKeypadBackspace,
  Jn as applyKeypadDecimal,
  Qn as applyKeypadDigit,
  Xr as applyKeypadKey,
  Gn as formatAmountInputDisplay,
  to as hasActiveAmount,
  ns as incompleteCtaShakeClass,
  Gr as modalActionRowEnter,
  Qr as modalStepBodyEnter,
  Jr as registerNestedDialog,
  Yn as sanitizeAmountEdit,
  P as sanitizeAmountInput,
  io as useAmountEntryMode,
  yr as useBodyScrollLock,
  br as useEscapeKey,
  xr as useFocusTrap,
  lo as useMobileLayout,
  Cr as useNestedDialogCount,
  Kr as useNudgeShake,
  Er as useRestoreFocus
};
