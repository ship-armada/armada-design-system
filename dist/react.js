import { jsx as i, jsxs as y, Fragment as ne } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as Ie, forwardRef as de, useId as W, useSyncExternalStore as ue, useRef as N, useState as j, useEffect as T, isValidElement as Me, cloneElement as je, useCallback as oe, useLayoutEffect as re } from "react";
import { useFloating as He, autoUpdate as Re, offset as Te, flip as Ae, shift as Fe } from "@floating-ui/react";
import { createPortal as qe } from "react-dom";
const De = "_shake_1hdv3_2", we = {
  shake: De
}, Oe = "_spinner_1ijdj_3", We = "_ring_1ijdj_10", ze = "_md_1ijdj_14", Pe = "_sm_1ijdj_24", Ve = "_lavender_1ijdj_34", Ue = "_current_1ijdj_38", Ze = "_tick_1ijdj_42", Ke = "_tickSweep_1ijdj_1", D = {
  spinner: Oe,
  ring: We,
  md: ze,
  sm: Pe,
  lavender: Ve,
  current: Ue,
  tick: Ze,
  tickSweep: Ke,
  static: "_static_1ijdj_92"
}, Xe = { sm: 12, md: 24 };
function xe({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Xe[e], s = Ie(() => Array.from({ length: o }, (a, c) => c), [o]), r = [D.spinner, D[e], D[t], n === "static" ? D.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "span",
    {
      className: r,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ i("span", { className: D.ring, children: s.map((a) => /* @__PURE__ */ i("span", { className: D.tick, style: { "--i": a } }, a)) })
    }
  );
}
const Ye = "_btn_1gxj9_4", Ge = "_sm_1gxj9_28", Qe = "_md_1gxj9_35", Je = "_lg_1gxj9_42", et = "_leading_1gxj9_49", tt = "_trailing_1gxj9_52", nt = "_icon_1gxj9_56", ot = "_primary_1gxj9_80", rt = "_hero_1gxj9_85", st = "_secondary_1gxj9_95", it = "_panel_1gxj9_100", at = "_ghost_1gxj9_105", ct = "_loading_1gxj9_110", lt = "_notReady_1gxj9_115", dt = "_disabled_1gxj9_120", I = {
  btn: Ye,
  sm: Ge,
  md: Qe,
  lg: Je,
  leading: et,
  trailing: tt,
  icon: nt,
  primary: ot,
  hero: rt,
  secondary: st,
  panel: it,
  ghost: at,
  loading: ct,
  notReady: lt,
  disabled: dt
};
function $r({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: r,
  loading: a = !1,
  disabled: c = !1,
  notReady: l = !1,
  onNotReadyClick: d,
  href: u,
  target: g,
  rel: f,
  onClick: x,
  type: _ = "button",
  className: E
}) {
  const h = r != null || a, v = l && !c, b = [
    I.btn,
    I[e],
    I[t],
    n === "panel" && I.panel,
    s != null && I.leading,
    h && I.trailing,
    a && I.loading,
    c && I.disabled,
    v && !a && I.notReady,
    E ?? ""
  ].filter(Boolean).join(" "), p = (C) => {
    if (a || c) {
      C.preventDefault();
      return;
    }
    if (l) {
      C.preventDefault(), d?.();
      return;
    }
    x?.();
  }, k = /* @__PURE__ */ y(ne, { children: [
    s != null ? /* @__PURE__ */ i("span", { className: I.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ i("span", { children: o }),
    h ? /* @__PURE__ */ i("span", { className: I.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ i(xe, { size: "sm", tone: "current" }) : r }) : null
  ] });
  return u !== void 0 ? /* @__PURE__ */ i(
    "a",
    {
      className: b,
      href: c ? void 0 : u,
      target: g,
      rel: f,
      "aria-disabled": c || v ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: c ? -1 : void 0,
      onClick: p,
      children: k
    }
  ) : /* @__PURE__ */ i(
    "button",
    {
      type: _,
      className: b,
      disabled: c,
      "aria-disabled": v ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: p,
      children: k
    }
  );
}
const ut = "_button_2bqdl_4", _t = "_circle_2bqdl_22", mt = "_sm_2bqdl_36", ft = "_md_2bqdl_52", pt = "_lg_2bqdl_57", ht = "_icon_2bqdl_62", gt = "_label_2bqdl_87", vt = "_primary_2bqdl_91", yt = "_hero_2bqdl_96", bt = "_secondary_2bqdl_106", wt = "_panel_2bqdl_111", xt = "_ghost_2bqdl_116", kt = "_loading_2bqdl_121", Et = "_notReady_2bqdl_126", St = "_disabled_2bqdl_131", M = {
  button: ut,
  circle: _t,
  sm: mt,
  md: ft,
  lg: pt,
  icon: ht,
  label: gt,
  primary: vt,
  hero: yt,
  secondary: bt,
  panel: wt,
  ghost: xt,
  loading: kt,
  notReady: Et,
  disabled: St
}, Lt = de(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: r,
  "aria-label": a,
  loading: c = !1,
  disabled: l = !1,
  notReady: d = !1,
  onNotReadyClick: u,
  onClick: g,
  type: f = "button",
  className: x
}, _) {
  const E = d && !l, h = [
    M.button,
    M[t],
    M[n],
    o === "panel" && M.panel,
    c && M.loading,
    l && M.disabled,
    E && !c && M.notReady,
    x ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ y(
    "button",
    {
      ref: _,
      type: f,
      className: h,
      onClick: (b) => {
        if (c || l) {
          b.preventDefault();
          return;
        }
        if (d) {
          b.preventDefault(), u?.();
          return;
        }
        g?.();
      },
      disabled: l,
      "aria-label": a,
      "aria-disabled": E ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      children: [
        /* @__PURE__ */ i("span", { className: M.circle, children: /* @__PURE__ */ i("span", { className: M.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ i(xe, { size: "sm", tone: "current" }) : s }) }),
        r !== void 0 ? /* @__PURE__ */ i("span", { className: `${M.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
});
function Nt(e) {
  return `armada-text-${e}`;
}
const Ct = "_root_14vmn_3", $t = "_primary_14vmn_7", Bt = "_secondary_14vmn_11", It = "_muted_14vmn_15", pe = {
  root: Ct,
  primary: $t,
  secondary: Bt,
  muted: It
};
function Br({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const r = [Nt(e), pe.root, pe[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(t, { className: r, ...s });
}
const Mt = "_gem_11k5t_3", jt = "_deep_11k5t_10", Ht = "_current_11k5t_17", Rt = "_auto_11k5t_24", Tt = "_wordmark_11k5t_31", he = {
  gem: Mt,
  deep: jt,
  current: Ht,
  auto: Rt,
  wordmark: Tt
}, At = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ft = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function qt({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: s = !1
}) {
  const r = `${W().replace(/:/g, "")}-sunrise`, a = `url(#${r})`, c = [he[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ y(
    "svg",
    {
      className: c,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...s ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        At.map((d) => /* @__PURE__ */ i("path", { d, fill: a }, d)),
        e === "full" ? /* @__PURE__ */ i("path", { d: Ft, className: he.wordmark }) : null,
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ y("linearGradient", { id: r, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ i("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ i("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ i("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const ke = "(hover: hover) and (pointer: fine)";
function Dt(e) {
  const t = window.matchMedia(ke);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Ot() {
  return window.matchMedia(ke).matches;
}
function Wt() {
  return !0;
}
function zt() {
  return ue(Dt, Ot, Wt);
}
const Pt = "_wrapper_g3fmr_4", Vt = "_tooltip_g3fmr_10", Ut = "_enter_g3fmr_30", Zt = "_centered_g3fmr_47", Kt = "_centeredText_g3fmr_58", Xt = "_rich_g3fmr_69", Yt = "_title_g3fmr_77", Gt = "_description_g3fmr_85", Qt = "_bulletList_g3fmr_94", Jt = "_bulletItem_g3fmr_103", en = "_bulletDot_g3fmr_109", tn = "_bulletText_g3fmr_118", nn = "_action_g3fmr_126", on = "_actionText_g3fmr_142", rn = "_tail_g3fmr_154", S = {
  wrapper: Pt,
  tooltip: Vt,
  enter: Ut,
  centered: Zt,
  centeredText: Kt,
  rich: Xt,
  title: Yt,
  description: Gt,
  bulletList: Qt,
  bulletItem: Jt,
  bulletDot: en,
  bulletText: tn,
  action: nn,
  actionText: on,
  tail: rn
}, ce = 8;
function Ir(e) {
  const t = W(), n = N(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, r = e.open !== void 0, a = zt(), [c, l] = j(!1), d = r ? !!e.open : c, u = () => l(!0), g = () => l(!1), { refs: f, floatingStyles: x, isPositioned: _, placement: E } = He({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [Te(ce), Ae({ padding: ce }), Fe({ padding: ce })],
    whileElementsMounted: Re
  });
  T(() => {
    if (r || a || !d) return;
    function p(k) {
      const C = n.current;
      C && (k.target instanceof Node && C.contains(k.target) || l(!1));
    }
    return document.addEventListener("pointerdown", p), () => document.removeEventListener("pointerdown", p);
  }, [r, a, d]);
  const [h, v = "center"] = E.split("-"), b = (p) => {
    p.key === "Escape" && (l(!1), n.current?.focus());
  };
  return /* @__PURE__ */ y(
    "div",
    {
      className: S.wrapper,
      onMouseEnter: !r && a ? u : void 0,
      onMouseLeave: !r && a ? g : void 0,
      onClick: !r && !a ? () => l((p) => !p) : void 0,
      onFocus: !r && a && !o ? u : void 0,
      onBlur: !r && a && !o ? g : void 0,
      onFocusCapture: !r && a && o ? u : void 0,
      onBlurCapture: !r && a && o ? g : void 0,
      onKeyDown: o ? void 0 : b,
      ref: (p) => {
        n.current = p;
        const k = p?.querySelector("[data-tooltip-anchor]");
        f.setReference(k ?? p);
      },
      children: [
        sn(e.children, d && !o ? t : void 0),
        d && /* @__PURE__ */ y(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ...x, visibility: _ ? "visible" : "hidden" },
            className: [
              S.tooltip,
              S.tail,
              _ && S.enter,
              e.variant === "centered" && S.centered,
              e.variant === "rich" && S.rich,
              e.variant === "action" && S.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": h,
            "data-align": v,
            children: [
              e.variant === "centered" && /* @__PURE__ */ i("p", { className: S.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ i("p", { className: S.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ y(ne, { children: [
                /* @__PURE__ */ i("p", { className: S.title, children: e.title }),
                e.description && /* @__PURE__ */ i("p", { className: S.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ i("ul", { className: S.bulletList, children: e.bullets.map((p, k) => /* @__PURE__ */ y("li", { className: S.bulletItem, children: [
                  /* @__PURE__ */ i("span", { className: S.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ i("span", { className: S.bulletText, children: p })
                ] }, k)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function sn(e, t) {
  if (!Me(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return je(n, { "aria-describedby": o || void 0 });
}
function an({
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
const cn = /* @__PURE__ */ B.forwardRef(an);
function ln({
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
const dn = /* @__PURE__ */ B.forwardRef(ln);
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
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Ee = /* @__PURE__ */ B.forwardRef(un), _n = "_clear_1qww1_3", mn = "_hidden_1qww1_22", fn = "_wash_1qww1_28", pn = "_panel_1qww1_33", hn = "_icon_1qww1_48", Z = {
  clear: _n,
  hidden: mn,
  wash: fn,
  panel: pn,
  icon: hn
};
function gn({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: s,
  onClick: r,
  className: a,
  disabled: c,
  ...l
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      ...l,
      type: "button",
      className: [
        Z.clear,
        e === "panel" ? Z.panel : Z.wash,
        n ? Z.hidden : "",
        a
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || c,
      onMouseDown: (d) => {
        d.preventDefault(), s?.(d);
      },
      onClick: (d) => {
        o?.(), r?.(d);
      },
      children: /* @__PURE__ */ i(Ee, { className: Z.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const vn = "_field_x0w5g_3", yn = "_input_x0w5g_28", bn = "_slot_x0w5g_35", wn = "_label_x0w5g_36", xn = "_labelled_x0w5g_42", kn = "_sizeMd_x0w5g_46", En = "_sizeLg_x0w5g_51", Sn = "_insetEnd_x0w5g_58", Ln = "_surfaceWash_x0w5g_70", Nn = "_surfacePanel_x0w5g_74", Cn = "_inputUi_x0w5g_115", $n = "_inputMono_x0w5g_122", Bn = "_control_x0w5g_162", In = "_floating_x0w5g_183", L = {
  field: vn,
  input: yn,
  slot: bn,
  label: wn,
  labelled: xn,
  sizeMd: kn,
  sizeLg: En,
  insetEnd: Sn,
  surfaceWash: Ln,
  surfacePanel: Nn,
  inputUi: Cn,
  inputMono: $n,
  control: Bn,
  floating: In
}, Mn = {
  wash: L.surfaceWash,
  panel: L.surfacePanel
}, Mr = de(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: r,
  clearable: a = !1,
  clearAriaLabel: c = "Clear",
  onClear: l,
  className: d,
  id: u,
  type: g = "text",
  value: f,
  defaultValue: x,
  label: _,
  onInput: E,
  disabled: h,
  "aria-label": v,
  ...b
}, p) {
  const k = W(), C = u ?? (_ ? k : void 0), G = String(f ?? "").length > 0, [P, ie] = j(
    () => String(x ?? "").length > 0
  ), A = f !== void 0 ? G : P, q = /* @__PURE__ */ i(
    "input",
    {
      ...b,
      ref: p,
      id: C,
      type: g,
      value: f,
      defaultValue: x,
      disabled: h,
      "aria-label": _ ? void 0 : v,
      onInput: (F) => {
        f === void 0 && ie(F.currentTarget.value.length > 0), E?.(F);
      },
      className: [L.input, o === "mono" ? L.inputMono : L.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ y(
    "span",
    {
      className: [
        L.field,
        t === "lg" ? L.sizeLg : L.sizeMd,
        Mn[n],
        _ ? L.labelled : "",
        _ && A ? L.floating : "",
        a && !h || r ? L.insetEnd : "",
        d
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ i("span", { className: L.slot, "aria-hidden": !0, children: s }) : null,
        _ ? /* @__PURE__ */ y("span", { className: L.control, children: [
          q,
          /* @__PURE__ */ i("label", { className: L.label, htmlFor: C, children: _ })
        ] }) : q,
        a && !h ? /* @__PURE__ */ i(gn, { surface: n, label: c, hidden: !G, onClear: l }) : null,
        r ? /* @__PURE__ */ i("span", { className: L.slot, "aria-hidden": !0, children: r }) : null
      ]
    }
  );
}), jn = "_root_k3c5z_3", Hn = "_input_k3c5z_10", Rn = "_surfaceWash_k3c5z_27", Tn = "_surfacePanel_k3c5z_31", An = "_count_k3c5z_71", K = {
  root: jn,
  input: Hn,
  surfaceWash: Rn,
  surfacePanel: Tn,
  count: An
};
function jr({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: r,
  "aria-describedby": a,
  ...c
}) {
  const l = W(), d = o ?? l, u = W(), g = String(r ?? "").length, f = t && s != null, x = [a, f ? u : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ y("div", { className: [K.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i(
      "textarea",
      {
        ...c,
        id: d,
        value: r,
        maxLength: s,
        "aria-describedby": x,
        className: [K.input, e === "panel" ? K.surfacePanel : K.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ y("p", { id: u, className: K.count, children: [
      g,
      "/",
      s
    ] }) : null
  ] });
}
const Fn = "_root_dxxim_3", qn = "_rootFullWidth_dxxim_13", Dn = "_key_dxxim_17", On = "_keyBackspace_dxxim_54", Wn = "_backspaceIcon_dxxim_58", X = {
  root: Fn,
  rootFullWidth: qn,
  key: Dn,
  keyBackspace: On,
  backspaceIcon: Wn
}, zn = [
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
function Hr({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [X.root, n && X.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: o, role: "group", "aria-label": "Amount keypad", children: zn.map((s) => {
    const r = s === "backspace";
    return /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: [X.key, r && X.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": r ? "Delete" : s === "." ? "Decimal point" : s,
        children: r ? /* @__PURE__ */ i(dn, { className: X.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function z(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, s = 0;
  for (const r of t) {
    if (r >= "0" && r <= "9") {
      if (o) {
        if (s >= 6) continue;
        s += 1;
      }
      n += r;
      continue;
    }
    r === "." && !o && (o = !0, n += r);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function Pn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Vn(e, t) {
  const n = Pn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const s = e.lastIndexOf(".");
  if (s !== -1)
    return o < s ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const r = e.split(",").length - 1, a = e.slice(o + 1).replace(/\D/g, "").length;
  return r === 1 && a !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Un(e, t) {
  return z(Vn(e, t));
}
function Zn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Kn(e, t) {
  return /^\d$/.test(t) ? z(`${e}${t}`) : z(e);
}
function Xn(e) {
  return e ? e.includes(".") ? z(e) : z(`${e}.`) : "0.";
}
function Yn(e) {
  return e ? z(e.slice(0, -1)) : "";
}
function Rr(e, t) {
  return t === "backspace" ? Yn(e) : t === "." ? Xn(e) : Kn(e, t);
}
function Gn(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const Qn = 479, Se = `(max-width: ${Qn}px)`;
function Jn(e) {
  const t = window.matchMedia(Se);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function eo() {
  return window.matchMedia(Se).matches;
}
function to() {
  return !1;
}
function no() {
  return ue(Jn, eo, to);
}
function oo(e = typeof window > "u" ? "" : window.location.search) {
  const t = no(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function ro() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Tr() {
  const [e, t] = j(!1), n = oe(() => {
    ro() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = oe((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const so = "_root_4e6qr_3", io = "_keypad_4e6qr_10", ao = "_field_4e6qr_16", co = "_measure_4e6qr_31", lo = "_display_4e6qr_44", uo = "_input_4e6qr_45", _o = "_fieldHasValue_4e6qr_70", mo = "_displayActive_4e6qr_74", fo = "_displayError_4e6qr_79", po = "_inputInert_4e6qr_100", ho = "_caret_4e6qr_104", go = "_caretError_4e6qr_123", vo = "_describedBy_4e6qr_144", $ = {
  root: so,
  keypad: io,
  field: ao,
  measure: co,
  display: lo,
  input: uo,
  fieldHasValue: _o,
  displayActive: mo,
  displayError: fo,
  inputInert: po,
  caret: ho,
  caretError: go,
  describedBy: vo
};
function yo(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const ge = 2, bo = 2;
function wo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), r = Number.isFinite(s) ? s * 0.05 : 0, c = document.createElement("canvas").getContext("2d");
  if (!c) return n ? 0 : -4;
  c.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const l = -r;
  if (!n) {
    const g = e.value.slice(t) || "0", f = c.measureText(g);
    return l - f.actualBoundingBoxLeft - ge - bo;
  }
  const d = c.measureText(n);
  return l + d.actualBoundingBoxRight + ge;
}
function ve(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const Ar = de(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: r = "auto",
  focusOnOpen: a = !0,
  inputRef: c,
  shaking: l = !1,
  onShakeAnimationEnd: d,
  className: u
}, g) {
  const f = oo(), _ = (r === "auto" ? f : r) === "keypad", E = W(), h = N(null), v = N(null), b = N(null), [p, k] = j(!1), [C, G] = j(0), [P, ie] = j(null), A = Zn(t), q = Gn(t), F = !!s, Ne = oe(
    (w) => {
      h.current = w, ve(g, w), ve(c, w);
    },
    [g, c]
  ), ae = N(!1);
  T(() => {
    if (ae.current) return;
    if (!a || _) {
      ae.current = !0;
      return;
    }
    const w = window.setTimeout(() => {
      ae.current = !0;
      const H = h.current;
      H?.focus({ preventScroll: !0 }), H && document.activeElement === H && k(!0);
    }, 0);
    return () => window.clearTimeout(w);
  }, [a, _]);
  const V = oe(() => {
    const w = h.current;
    if (!w) return;
    const H = wo(w);
    G((U) => Math.abs(U - H) < 0.5 ? U : H);
  }, []);
  return T(() => {
    if (!p) return;
    const w = () => {
      document.activeElement === h.current && V();
    };
    return document.addEventListener("selectionchange", w), () => document.removeEventListener("selectionchange", w);
  }, [p, V]), re(() => {
    p && V();
  }, [p, A, P, V]), re(() => {
    const w = v.current, H = b.current;
    if (!w || !H) return;
    const U = () => {
      const Q = getComputedStyle(w), Ce = (parseFloat(Q.paddingLeft) || 0) + (parseFloat(Q.paddingRight) || 0), $e = w.clientWidth - Ce, Be = Number(Q.getPropertyValue("--semantic-component-amount-font-size")) || Number(Q.getPropertyValue("--primitives-fontSize-4xl")), me = yo(H.scrollWidth, $e, Be);
      ie((fe) => fe === me ? fe : me);
    };
    U();
    const _e = new ResizeObserver(U);
    return _e.observe(w), () => _e.disconnect();
  }, [A]), /* @__PURE__ */ y(
    "div",
    {
      ref: v,
      className: [$.root, _ ? $.keypad : "", l ? we.shake : "", u].filter(Boolean).join(" "),
      onAnimationEnd: d,
      children: [
        /* @__PURE__ */ y(
          "span",
          {
            className: [$.field, q ? $.fieldHasValue : ""].filter(Boolean).join(" "),
            style: P === null ? void 0 : { "--amount-font-size": String(P) },
            children: [
              /* @__PURE__ */ i("span", { ref: b, className: $.measure, "aria-hidden": !0, children: A || "0" }),
              /* @__PURE__ */ i(
                "span",
                {
                  className: [$.display, q ? $.displayActive : "", F ? $.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: q ? A : "0"
                }
              ),
              /* @__PURE__ */ i(
                "input",
                {
                  ref: Ne,
                  type: "text",
                  inputMode: _ ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [$.input, _ ? $.inputInert : ""].filter(Boolean).join(" "),
                  value: A,
                  onChange: (w) => n(Un(w.target.value, A)),
                  "aria-label": o,
                  "aria-invalid": F || void 0,
                  "aria-describedby": F ? E : void 0,
                  readOnly: _,
                  tabIndex: _ ? -1 : void 0,
                  onFocus: () => {
                    k(!0), V();
                  },
                  onBlur: () => k(!1)
                }
              ),
              p && !_ ? /* @__PURE__ */ i(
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
        F ? /* @__PURE__ */ i("span", { id: E, className: $.describedBy, children: s }) : null
      ]
    }
  );
}), xo = "_container_xcv1g_3", ko = "_headerRow_xcv1g_10", Eo = "_stepName_xcv1g_16", So = "_stepCount_xcv1g_25", Lo = "_progressBar_xcv1g_34", No = "_segment_xcv1g_40", Co = "_active_xcv1g_47", $o = "_error_xcv1g_51", Bo = "_confirmed_xcv1g_55", R = {
  container: xo,
  headerRow: ko,
  stepName: Eo,
  stepCount: So,
  progressBar: Lo,
  segment: No,
  active: Co,
  error: $o,
  confirmed: Bo
};
function Io({
  steps: e,
  currentStep: t,
  status: n = "default",
  flowLabel: o,
  hideStepCount: s = !1
}) {
  const r = o ? o.toUpperCase() : n === "confirmed" ? "CONFIRMATION" : e[t - 1]?.toUpperCase() ?? "", a = n === "confirmed" ? `STEP ${e.length} OF ${e.length}` : `STEP ${t} OF ${e.length}`;
  return /* @__PURE__ */ y("div", { className: R.container, children: [
    /* @__PURE__ */ y("div", { className: R.headerRow, children: [
      /* @__PURE__ */ i("span", { className: R.stepName, children: r }),
      s ? null : /* @__PURE__ */ i("span", { className: R.stepCount, children: a })
    ] }),
    /* @__PURE__ */ i("div", { className: R.progressBar, children: e.map((c, l) => {
      const d = l < t, u = [
        R.segment,
        n === "confirmed" && R.confirmed,
        n === "error" && d && R.error,
        n === "default" && d && R.active
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ i("div", { className: u }, l);
    }) })
  ] });
}
const Mo = "_srOnly_1kuax_3", jo = {
  srOnly: Mo
}, Ho = 220, Ro = {
  "--modal-content-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-ms": "var(--semantic-motion-duration-modal-exit)",
  "--modal-header-exit-delay": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-ms": "var(--semantic-motion-duration-modal-exit-delay)",
  "--modal-overlay-exit-delay": "calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))",
  "--modal-exit-easing": "var(--semantic-motion-ease-out)"
}, To = "_shell_1esmv_3", Ao = "_shellSimple_1esmv_20", Fo = "_shellImmersive_1esmv_29", qo = "_headerImmersive_1esmv_34", Do = "_headerSideSlot_1esmv_42", Oo = "_back_1esmv_43", Wo = "_headerCenter_1esmv_44", zo = "_close_1esmv_48", Po = "_contentImmersive_1esmv_54", Vo = "_contentExit_1esmv_60", Uo = "_stepBodyEnter_1esmv_67", Zo = "_actionRowEnter_1esmv_68", Ko = "_headerExit_1esmv_74", Xo = "_header_1esmv_34", Yo = "_headerSimple_1esmv_116", Go = "_headerTitle_1esmv_138", Qo = "_backIcon_1esmv_186", Jo = "_headerNoSteps_1esmv_232", er = "_logoSlot_1esmv_236", tr = "_logo_1esmv_236", nr = "_stepsWrap_1esmv_247", or = "_content_1esmv_54", rr = "_contentSimple_1esmv_263", sr = "_stepShell_1esmv_282", ir = "_stepShellFollowup_1esmv_290", ar = "_stepShellExit_1esmv_294", m = {
  shell: To,
  shellSimple: Ao,
  shellImmersive: Fo,
  headerImmersive: qo,
  headerSideSlot: Do,
  back: Oo,
  headerCenter: Wo,
  close: zo,
  contentImmersive: Po,
  contentExit: Vo,
  stepBodyEnter: Uo,
  actionRowEnter: Zo,
  headerExit: Ko,
  header: Xo,
  headerSimple: Yo,
  headerTitle: Go,
  backIcon: Qo,
  headerNoSteps: Jo,
  logoSlot: er,
  logo: tr,
  stepsWrap: nr,
  content: or,
  contentSimple: rr,
  stepShell: sr,
  stepShellFollowup: ir,
  stepShellExit: ar
}, Fr = m.actionRowEnter, qr = m.stepBodyEnter;
function Dr({
  steps: e,
  currentStep: t,
  status: n = "default",
  title: o,
  hideStepCount: s = !1,
  hideSteps: r = !1,
  chrome: a = "default",
  surface: c = "default",
  headerCenter: l,
  onBack: d,
  exiting: u = !1,
  onClose: g,
  closeButtonRef: f,
  children: x
}) {
  const _ = N(null), E = f ?? _, h = a === "simple", v = c === "immersive", b = [
    m.header,
    (r || h) && m.headerNoSteps,
    h && m.headerSimple,
    v && m.headerImmersive,
    u && m.headerExit
  ].filter(Boolean).join(" "), p = [
    m.shell,
    h && m.shellSimple,
    v && m.shellImmersive
  ].filter(Boolean).join(" "), k = [
    m.content,
    h && m.contentSimple,
    v && m.contentImmersive,
    u && m.contentExit
  ].filter(Boolean).join(" "), C = /* @__PURE__ */ i(
    Lt,
    {
      ref: E,
      variant: v ? "secondary" : "ghost",
      size: "sm",
      className: v ? m.close : void 0,
      icon: /* @__PURE__ */ i(Ee, { strokeWidth: 1.5, "aria-hidden": !0 }),
      "aria-label": "Close",
      onClick: g
    }
  );
  return /* @__PURE__ */ y("div", { className: p, style: u ? Ro : void 0, children: [
    /* @__PURE__ */ i("header", { className: b, children: h ? /* @__PURE__ */ y(ne, { children: [
      d ? /* @__PURE__ */ i("button", { type: "button", className: m.back, onClick: d, "aria-label": "Back", children: /* @__PURE__ */ i(cn, { className: m.backIcon, strokeWidth: 1.5, "aria-hidden": !0 }) }) : /* @__PURE__ */ i("span", { className: m.headerSideSlot, "aria-hidden": !0 }),
      l ? /* @__PURE__ */ i("div", { className: m.headerCenter, children: l }) : /* @__PURE__ */ i("h1", { className: v ? jo.srOnly : m.headerTitle, children: o }),
      C
    ] }) : /* @__PURE__ */ y(ne, { children: [
      /* @__PURE__ */ i("div", { className: m.logoSlot, children: /* @__PURE__ */ i(qt, { variant: "mark", tone: "auto", className: m.logo }) }),
      r ? null : /* @__PURE__ */ i("div", { className: m.stepsWrap, children: /* @__PURE__ */ i(
        Io,
        {
          steps: e,
          currentStep: t,
          status: n,
          flowLabel: n === "confirmed" ? void 0 : o,
          hideStepCount: s
        }
      ) }),
      C
    ] }) }),
    /* @__PURE__ */ i("div", { className: k, children: x })
  ] });
}
function cr() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Or({ stepKey: e, children: t, skipExit: n = !1 }) {
  const o = N(t);
  o.current = t;
  const s = N(e), r = N(e), a = N("idle"), c = N(null), [l, d] = j(e), [u, g] = j(t), [f, x] = j("idle"), [_, E] = j(!1);
  function h(b) {
    s.current = b, r.current = b, a.current = "idle", d(b), g(o.current), x("idle");
  }
  re(() => {
    if (n || cr()) {
      c.current != null && (window.clearTimeout(c.current), c.current = null), e !== s.current && E(!0), h(e);
      return;
    }
    e !== s.current && (r.current = e, a.current !== "exit" && (a.current = "exit", x("exit"), c.current = window.setTimeout(() => {
      c.current = null, E(!0), h(r.current);
    }, Ho)));
  }, [e, n]), re(() => {
    f === "idle" && e === l && g(t);
  }, [t, f, e, l]), T(
    () => () => {
      c.current != null && window.clearTimeout(c.current);
    },
    []
  );
  const v = [
    m.stepShell,
    f === "exit" ? m.stepShellExit : "",
    _ && f !== "exit" ? m.stepShellFollowup : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "div",
    {
      className: v,
      style: {
        "--modal-step-exit-ms": "var(--semantic-motion-duration-modal-step-exit)"
      },
      children: u
    }
  );
}
let Y = 0, ee = null;
function lr() {
  if (Y += 1, Y > 1) return;
  const { body: e, documentElement: t } = document, n = window.scrollY;
  ee = {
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
function dr() {
  if (Y = Math.max(0, Y - 1), Y > 0 || ee === null) return;
  const { body: e, documentElement: t } = document, n = ee;
  ee = null, e.style.overflow = n.bodyOverflow, e.style.position = n.bodyPosition, e.style.top = n.bodyTop, e.style.left = n.bodyLeft, e.style.right = n.bodyRight, e.style.width = n.bodyWidth, t.style.overflow = n.htmlOverflow, window.scrollTo(0, n.scrollY);
}
function ur(e) {
  T(() => {
    if (e)
      return lr(), dr;
  }, [e]);
}
const O = [];
let se = !1;
function Le(e) {
  if (e.key !== "Escape") return;
  const t = O[O.length - 1];
  t && (e.preventDefault(), t());
}
function _r() {
  se || (se = !0, document.addEventListener("keydown", Le));
}
function mr() {
  O.length === 0 && se && (document.removeEventListener("keydown", Le), se = !1);
}
function fr(e, t = !0) {
  const n = N(e);
  n.current = e, T(() => {
    if (!t) return;
    const o = () => n.current();
    return O.push(o), _r(), () => {
      const s = O.indexOf(o);
      s >= 0 && O.splice(s, 1), mr();
    };
  }, [t]);
}
const pr = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function hr(e) {
  return Array.from(e.querySelectorAll(pr)).filter(
    (t) => !t.hasAttribute("disabled") && t.tabIndex !== -1
  );
}
function gr(e, t = !0) {
  T(() => {
    if (!t || !e.current) return;
    function o(s) {
      if (s.key !== "Tab" || !e.current) return;
      const r = hr(e.current);
      if (r.length === 0) {
        s.preventDefault();
        return;
      }
      const a = r[0], c = r[r.length - 1], l = document.activeElement;
      if (s.shiftKey) {
        (l === a || !e.current.contains(l)) && (s.preventDefault(), c?.focus());
        return;
      }
      l === c && (s.preventDefault(), a?.focus());
    }
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, e]);
}
let te = 0;
const le = /* @__PURE__ */ new Set();
function vr(e) {
  return le.add(e), () => le.delete(e);
}
function ye() {
  return te;
}
function be() {
  le.forEach((e) => e());
}
function Wr() {
  return te += 1, be(), () => {
    te = Math.max(0, te - 1), be();
  };
}
function yr() {
  return ue(vr, ye, ye);
}
function br(e) {
  const t = N(null);
  T(() => {
    if (e)
      return t.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, () => {
        const n = t.current;
        !n || !document.contains(n) || n.focus({ preventScroll: !0 });
      };
  }, [e]);
}
const wr = "_overlay_rq9zr_3", xr = "_overlaySkipEnter_rq9zr_24", kr = "_overlayExiting_rq9zr_29", Er = "_dialog_rq9zr_34", J = {
  overlay: wr,
  overlaySkipEnter: xr,
  overlayExiting: kr,
  dialog: Er
};
function zr({
  label: e,
  exiting: t = !1,
  onClose: n,
  initialFocusRef: o,
  skipEnter: s = !1,
  style: r,
  children: a
}) {
  const c = N(null), l = yr(), d = l === 0;
  ur(!0), br(!0), fr(n, !t), gr(c, d && !t), T(() => {
    if (t || !d) return;
    (o?.current ?? c.current)?.focus({ preventScroll: !0 });
  }, [t, d, o]);
  const u = [
    J.overlay,
    s && J.overlaySkipEnter,
    t && J.overlayExiting
  ].filter(Boolean).join(" ");
  return qe(
    /* @__PURE__ */ i("div", { className: u, style: r, children: /* @__PURE__ */ i(
      "div",
      {
        ref: c,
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
const Pr = we.shake;
export {
  Ar as AmountInput,
  qt as ArmadaLogo,
  $r as Button,
  gn as ClearButton,
  zr as FlowModalOverlay,
  Lt as IconButton,
  Qn as MOBILE_LAYOUT_MAX_WIDTH_PX,
  Se as MOBILE_LAYOUT_QUERY,
  Dr as ModalShell,
  Or as ModalStepSwitch,
  Hr as NumericKeypad,
  xe as Spinner,
  Io as Steps,
  Br as Text,
  jr as TextArea,
  Mr as TextField,
  Ir as Tooltip,
  Yn as applyKeypadBackspace,
  Xn as applyKeypadDecimal,
  Kn as applyKeypadDigit,
  Rr as applyKeypadKey,
  Zn as formatAmountInputDisplay,
  Gn as hasActiveAmount,
  Pr as incompleteCtaShakeClass,
  Fr as modalActionRowEnter,
  qr as modalStepBodyEnter,
  Wr as registerNestedDialog,
  Un as sanitizeAmountEdit,
  z as sanitizeAmountInput,
  oo as useAmountEntryMode,
  ur as useBodyScrollLock,
  fr as useEscapeKey,
  gr as useFocusTrap,
  no as useMobileLayout,
  yr as useNestedDialogCount,
  Tr as useNudgeShake,
  br as useRestoreFocus
};
