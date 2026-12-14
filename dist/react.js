import { jsx as r, jsxs as k, Fragment as ce } from "react/jsx-runtime";
import * as S from "react";
import { useMemo as be, forwardRef as G, useId as R, useSyncExternalStore as le, useRef as O, useState as F, useEffect as Q, isValidElement as ye, cloneElement as ve, useCallback as U, useLayoutEffect as oe } from "react";
import { useFloating as ke, autoUpdate as Le, offset as we, flip as xe, shift as Ce } from "@floating-ui/react";
const $e = "_shake_oet1w_3", de = {
  shake: $e
}, je = "_spinner_1ijdj_3", Ne = "_ring_1ijdj_10", He = "_md_1ijdj_14", Me = "_sm_1ijdj_24", Be = "_lavender_1ijdj_34", Ee = "_current_1ijdj_38", Se = "_tick_1ijdj_42", Ie = "_tickSweep_1ijdj_1", A = {
  spinner: je,
  ring: Ne,
  md: He,
  sm: Me,
  lavender: Be,
  current: Ee,
  tick: Se,
  tickSweep: Ie,
  static: "_static_1ijdj_92"
}, Ae = { sm: 12, md: 24 };
function ue({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ae[e], a = be(() => Array.from({ length: o }, (i, c) => c), [o]), s = [A.spinner, A[e], A[t], n === "static" ? A.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ r("span", { className: A.ring, children: a.map((i) => /* @__PURE__ */ r("span", { className: A.tick, style: { "--i": i } }, i)) })
    }
  );
}
const Fe = "_btn_1gxj9_4", Re = "_sm_1gxj9_28", Te = "_md_1gxj9_35", De = "_lg_1gxj9_42", qe = "_leading_1gxj9_49", We = "_trailing_1gxj9_52", Ve = "_icon_1gxj9_56", ze = "_primary_1gxj9_80", Pe = "_hero_1gxj9_85", Oe = "_secondary_1gxj9_95", Ze = "_panel_1gxj9_100", Ue = "_ghost_1gxj9_105", Ke = "_loading_1gxj9_110", Xe = "_notReady_1gxj9_115", Ye = "_disabled_1gxj9_120", j = {
  btn: Fe,
  sm: Re,
  md: Te,
  lg: De,
  leading: qe,
  trailing: We,
  icon: Ve,
  primary: ze,
  hero: Pe,
  secondary: Oe,
  panel: Ze,
  ghost: Ue,
  loading: Ke,
  notReady: Xe,
  disabled: Ye
};
function io({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: a,
  trailingIcon: s,
  loading: i = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: l,
  href: m,
  target: h,
  rel: f,
  onClick: w,
  type: _ = "button",
  className: C
}) {
  const g = s != null || i, $ = d && !c, x = [
    j.btn,
    j[e],
    j[t],
    n === "panel" && j.panel,
    a != null && j.leading,
    g && j.trailing,
    i && j.loading,
    c && j.disabled,
    $ && !i && j.notReady,
    C ?? ""
  ].filter(Boolean).join(" "), u = (N) => {
    if (i || c) {
      N.preventDefault();
      return;
    }
    if (d) {
      N.preventDefault(), l?.();
      return;
    }
    w?.();
  }, b = /* @__PURE__ */ k(ce, { children: [
    a != null ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: a }) : null,
    /* @__PURE__ */ r("span", { children: o }),
    g ? /* @__PURE__ */ r("span", { className: j.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ r(ue, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return m !== void 0 ? /* @__PURE__ */ r(
    "a",
    {
      className: x,
      href: c ? void 0 : m,
      target: h,
      rel: f,
      "aria-disabled": c || $ ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      tabIndex: c ? -1 : void 0,
      onClick: u,
      children: b
    }
  ) : /* @__PURE__ */ r(
    "button",
    {
      type: _,
      className: x,
      disabled: c,
      "aria-disabled": $ ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      onClick: u,
      children: b
    }
  );
}
const Qe = "_button_2bqdl_4", Ge = "_circle_2bqdl_22", Je = "_sm_2bqdl_36", et = "_md_2bqdl_52", tt = "_lg_2bqdl_57", nt = "_icon_2bqdl_62", ot = "_label_2bqdl_87", st = "_primary_2bqdl_91", at = "_hero_2bqdl_96", rt = "_secondary_2bqdl_106", it = "_panel_2bqdl_111", ct = "_ghost_2bqdl_116", lt = "_loading_2bqdl_121", dt = "_notReady_2bqdl_126", ut = "_disabled_2bqdl_131", H = {
  button: Qe,
  circle: Ge,
  sm: Je,
  md: et,
  lg: tt,
  icon: nt,
  label: ot,
  primary: st,
  hero: at,
  secondary: rt,
  panel: it,
  ghost: ct,
  loading: lt,
  notReady: dt,
  disabled: ut
}, co = G(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: a,
  label: s,
  "aria-label": i,
  loading: c = !1,
  disabled: d = !1,
  notReady: l = !1,
  onNotReadyClick: m,
  onClick: h,
  type: f = "button",
  className: w
}, _) {
  const C = l && !d, g = [
    H.button,
    H[t],
    H[n],
    o === "panel" && H.panel,
    c && H.loading,
    d && H.disabled,
    C && !c && H.notReady,
    w ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "button",
    {
      ref: _,
      type: f,
      className: g,
      onClick: (x) => {
        if (c || d) {
          x.preventDefault();
          return;
        }
        if (l) {
          x.preventDefault(), m?.();
          return;
        }
        h?.();
      },
      disabled: d,
      "aria-label": i,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      children: [
        /* @__PURE__ */ r("span", { className: H.circle, children: /* @__PURE__ */ r("span", { className: H.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ r(ue, { size: "sm", tone: "current" }) : a }) }),
        s !== void 0 ? /* @__PURE__ */ r("span", { className: `${H.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function _t(e) {
  return `armada-text-${e}`;
}
const ft = "_root_14vmn_3", pt = "_primary_14vmn_7", mt = "_secondary_14vmn_11", ht = "_muted_14vmn_15", se = {
  root: ft,
  primary: pt,
  secondary: mt,
  muted: ht
};
function lo({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...a
}) {
  const s = [_t(e), se.root, se[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ r(t, { className: s, ...a });
}
const gt = "_gem_11k5t_3", bt = "_deep_11k5t_10", yt = "_current_11k5t_17", vt = "_auto_11k5t_24", kt = "_wordmark_11k5t_31", ae = {
  gem: gt,
  deep: bt,
  current: yt,
  auto: vt,
  wordmark: kt
}, Lt = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], wt = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function uo({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: a = !1
}) {
  const s = `${R().replace(/:/g, "")}-sunrise`, i = `url(#${s})`, c = [ae[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
    "svg",
    {
      className: c,
      width: e === "mark" ? n : 132,
      height: e === "mark" ? n : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...a ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Lt.map((l) => /* @__PURE__ */ r("path", { d: l, fill: i }, l)),
        e === "full" ? /* @__PURE__ */ r("path", { d: wt, className: ae.wordmark }) : null,
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ k("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ r("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ r("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ r("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const _e = "(hover: hover) and (pointer: fine)";
function xt(e) {
  const t = window.matchMedia(_e);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Ct() {
  return window.matchMedia(_e).matches;
}
function $t() {
  return !0;
}
function jt() {
  return le(xt, Ct, $t);
}
const Nt = "_wrapper_g3fmr_4", Ht = "_tooltip_g3fmr_10", Mt = "_enter_g3fmr_30", Bt = "_centered_g3fmr_47", Et = "_centeredText_g3fmr_58", St = "_rich_g3fmr_69", It = "_title_g3fmr_77", At = "_description_g3fmr_85", Ft = "_bulletList_g3fmr_94", Rt = "_bulletItem_g3fmr_103", Tt = "_bulletDot_g3fmr_109", Dt = "_bulletText_g3fmr_118", qt = "_action_g3fmr_126", Wt = "_actionText_g3fmr_142", Vt = "_tail_g3fmr_154", y = {
  wrapper: Nt,
  tooltip: Ht,
  enter: Mt,
  centered: Bt,
  centeredText: Et,
  rich: St,
  title: It,
  description: At,
  bulletList: Ft,
  bulletItem: Rt,
  bulletDot: Tt,
  bulletText: Dt,
  action: qt,
  actionText: Wt,
  tail: Vt
}, Y = 8;
function _o(e) {
  const t = R(), n = O(null), o = e.variant === "action", a = e.variant === "centered" && e.announce, s = e.open !== void 0, i = jt(), [c, d] = F(!1), l = s ? !!e.open : c, m = () => d(!0), h = () => d(!1), { refs: f, floatingStyles: w, isPositioned: _, placement: C } = ke({
    open: l,
    placement: "top",
    strategy: "absolute",
    middleware: [we(Y), xe({ padding: Y }), Ce({ padding: Y })],
    whileElementsMounted: Le
  });
  Q(() => {
    if (s || i || !l) return;
    function u(b) {
      const N = n.current;
      N && (b.target instanceof Node && N.contains(b.target) || d(!1));
    }
    return document.addEventListener("pointerdown", u), () => document.removeEventListener("pointerdown", u);
  }, [s, i, l]);
  const [g, $ = "center"] = C.split("-"), x = (u) => {
    u.key === "Escape" && (d(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: y.wrapper,
      onMouseEnter: !s && i ? m : void 0,
      onMouseLeave: !s && i ? h : void 0,
      onClick: !s && !i ? () => d((u) => !u) : void 0,
      onFocus: !s && i && !o ? m : void 0,
      onBlur: !s && i && !o ? h : void 0,
      onFocusCapture: !s && i && o ? m : void 0,
      onBlurCapture: !s && i && o ? h : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (u) => {
        n.current = u;
        const b = u?.querySelector("[data-tooltip-anchor]");
        f.setReference(b ?? u);
      },
      children: [
        zt(e.children, l && !o ? t : void 0),
        l && /* @__PURE__ */ k(
          "div",
          {
            id: t,
            ref: f.setFloating,
            style: { ...w, visibility: _ ? "visible" : "hidden" },
            className: [
              y.tooltip,
              y.tail,
              _ && y.enter,
              e.variant === "centered" && y.centered,
              e.variant === "rich" && y.rich,
              e.variant === "action" && y.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": a ? "polite" : void 0,
            "data-side": g,
            "data-align": $,
            children: [
              e.variant === "centered" && /* @__PURE__ */ r("p", { className: y.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ r("p", { className: y.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(ce, { children: [
                /* @__PURE__ */ r("p", { className: y.title, children: e.title }),
                e.description && /* @__PURE__ */ r("p", { className: y.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ r("ul", { className: y.bulletList, children: e.bullets.map((u, b) => /* @__PURE__ */ k("li", { className: y.bulletItem, children: [
                  /* @__PURE__ */ r("span", { className: y.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: y.bulletText, children: u })
                ] }, b)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function zt(e, t) {
  if (!ye(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return ve(n, { "aria-describedby": o || void 0 });
}
function Pt({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ S.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ S.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ S.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Ot = /* @__PURE__ */ S.forwardRef(Pt);
function Zt({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ S.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ S.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ S.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Ut = /* @__PURE__ */ S.forwardRef(Zt), Kt = "_clear_1qww1_3", Xt = "_hidden_1qww1_22", Yt = "_wash_1qww1_28", Qt = "_panel_1qww1_33", Gt = "_icon_1qww1_48", V = {
  clear: Kt,
  hidden: Xt,
  wash: Yt,
  panel: Qt,
  icon: Gt
};
function Jt({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: a,
  onClick: s,
  className: i,
  disabled: c,
  ...d
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      ...d,
      type: "button",
      className: [
        V.clear,
        e === "panel" ? V.panel : V.wash,
        n ? V.hidden : "",
        i
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || c,
      onMouseDown: (l) => {
        l.preventDefault(), a?.(l);
      },
      onClick: (l) => {
        o?.(), s?.(l);
      },
      children: /* @__PURE__ */ r(Ut, { className: V.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const en = "_field_x0w5g_3", tn = "_input_x0w5g_28", nn = "_slot_x0w5g_35", on = "_label_x0w5g_36", sn = "_labelled_x0w5g_42", an = "_sizeMd_x0w5g_46", rn = "_sizeLg_x0w5g_51", cn = "_insetEnd_x0w5g_58", ln = "_surfaceWash_x0w5g_70", dn = "_surfacePanel_x0w5g_74", un = "_inputUi_x0w5g_115", _n = "_inputMono_x0w5g_122", fn = "_control_x0w5g_162", pn = "_floating_x0w5g_183", v = {
  field: en,
  input: tn,
  slot: nn,
  label: on,
  labelled: sn,
  sizeMd: an,
  sizeLg: rn,
  insetEnd: cn,
  surfaceWash: ln,
  surfacePanel: dn,
  inputUi: un,
  inputMono: _n,
  control: fn,
  floating: pn
}, mn = {
  wash: v.surfaceWash,
  panel: v.surfacePanel
}, fo = G(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: a,
  trailing: s,
  clearable: i = !1,
  clearAriaLabel: c = "Clear",
  onClear: d,
  className: l,
  id: m,
  type: h = "text",
  value: f,
  defaultValue: w,
  label: _,
  onInput: C,
  disabled: g,
  "aria-label": $,
  ...x
}, u) {
  const b = R(), N = m ?? (_ ? b : void 0), Z = String(f ?? "").length > 0, [D, K] = F(
    () => String(w ?? "").length > 0
  ), B = f !== void 0 ? Z : D, I = /* @__PURE__ */ r(
    "input",
    {
      ...x,
      ref: u,
      id: N,
      type: h,
      value: f,
      defaultValue: w,
      disabled: g,
      "aria-label": _ ? void 0 : $,
      onInput: (E) => {
        f === void 0 && K(E.currentTarget.value.length > 0), C?.(E);
      },
      className: [v.input, o === "mono" ? v.inputMono : v.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ k(
    "span",
    {
      className: [
        v.field,
        t === "lg" ? v.sizeLg : v.sizeMd,
        mn[n],
        _ ? v.labelled : "",
        _ && B ? v.floating : "",
        i && !g || s ? v.insetEnd : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        a ? /* @__PURE__ */ r("span", { className: v.slot, "aria-hidden": !0, children: a }) : null,
        _ ? /* @__PURE__ */ k("span", { className: v.control, children: [
          I,
          /* @__PURE__ */ r("label", { className: v.label, htmlFor: N, children: _ })
        ] }) : I,
        i && !g ? /* @__PURE__ */ r(Jt, { surface: n, label: c, hidden: !Z, onClear: d }) : null,
        s ? /* @__PURE__ */ r("span", { className: v.slot, "aria-hidden": !0, children: s }) : null
      ]
    }
  );
}), hn = "_root_k3c5z_3", gn = "_input_k3c5z_10", bn = "_surfaceWash_k3c5z_27", yn = "_surfacePanel_k3c5z_31", vn = "_count_k3c5z_71", z = {
  root: hn,
  input: gn,
  surfaceWash: bn,
  surfacePanel: yn,
  count: vn
};
function po({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: a,
  value: s,
  "aria-describedby": i,
  ...c
}) {
  const d = R(), l = o ?? d, m = R(), h = String(s ?? "").length, f = t && a != null, w = [i, f ? m : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [z.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r(
      "textarea",
      {
        ...c,
        id: l,
        value: s,
        maxLength: a,
        "aria-describedby": w,
        className: [z.input, e === "panel" ? z.surfacePanel : z.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ k("p", { id: m, className: z.count, children: [
      h,
      "/",
      a
    ] }) : null
  ] });
}
const kn = "_root_1b2aa_4", Ln = "_rootFullWidth_1b2aa_14", wn = "_key_1b2aa_18", xn = "_keyBackspace_1b2aa_53", Cn = "_backspaceIcon_1b2aa_57", P = {
  root: kn,
  rootFullWidth: Ln,
  key: wn,
  keyBackspace: xn,
  backspaceIcon: Cn
}, $n = [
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
function mo({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [P.root, n && P.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ r("div", { className: o, role: "group", "aria-label": "Amount keypad", children: $n.map((a) => {
    const s = a === "backspace";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        className: [P.key, s && P.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(a),
        "aria-label": s ? "Delete" : a === "." ? "Decimal point" : a,
        children: s ? /* @__PURE__ */ r(Ot, { className: P.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : a
      },
      a
    );
  }) });
}
function T(e) {
  const t = e.replace(/,/g, "");
  let n = "", o = !1, a = 0;
  for (const s of t) {
    if (s >= "0" && s <= "9") {
      if (o) {
        if (a >= 6) continue;
        a += 1;
      }
      n += s;
      continue;
    }
    s === "." && !o && (o = !0, n += s);
  }
  return n.replace(/^0+(?=\d)/, "");
}
function jn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function Nn(e, t) {
  const n = jn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const a = e.lastIndexOf(".");
  if (a !== -1)
    return o < a ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const s = e.split(",").length - 1, i = e.slice(o + 1).replace(/\D/g, "").length;
  return s === 1 && i !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Hn(e, t) {
  return T(Nn(e, t));
}
function Mn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Bn(e, t) {
  return /^\d$/.test(t) ? T(`${e}${t}`) : T(e);
}
function En(e) {
  return e ? e.includes(".") ? T(e) : T(`${e}.`) : "0.";
}
function Sn(e) {
  return e ? T(e.slice(0, -1)) : "";
}
function ho(e, t) {
  return t === "backspace" ? Sn(e) : t === "." ? En(e) : Bn(e, t);
}
function In(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const An = 479, fe = `(max-width: ${An}px)`;
function Fn(e) {
  const t = window.matchMedia(fe);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Rn() {
  return window.matchMedia(fe).matches;
}
function Tn() {
  return !1;
}
function Dn() {
  return le(Fn, Rn, Tn);
}
function qn(e = typeof window > "u" ? "" : window.location.search) {
  const t = Dn(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Wn() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function go() {
  const [e, t] = F(!1), n = U(() => {
    Wn() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = U((a) => {
    a.target === a.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Vn = "_root_3hgap_3", zn = "_keypad_3hgap_10", Pn = "_field_3hgap_16", On = "_measure_3hgap_31", Zn = "_display_3hgap_44", Un = "_input_3hgap_45", Kn = "_fieldHasValue_3hgap_70", Xn = "_displayActive_3hgap_74", Yn = "_displayError_3hgap_79", Qn = "_inputInert_3hgap_100", Gn = "_caret_3hgap_104", Jn = "_caretError_3hgap_120", eo = "_describedBy_3hgap_141", L = {
  root: Vn,
  keypad: zn,
  field: Pn,
  measure: On,
  display: Zn,
  input: Un,
  fieldHasValue: Kn,
  displayActive: Xn,
  displayError: Yn,
  inputInert: Qn,
  caret: Gn,
  caretError: Jn,
  describedBy: eo
};
function to(e, t, n) {
  return t <= 1 || e <= 0 || n <= 0 || e <= t ? null : Math.max(1, Math.floor((t - 1) / e * n));
}
const re = 2, no = 2;
function oo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), a = Number.parseFloat(o.fontSize), s = Number.isFinite(a) ? a * 0.05 : 0, c = document.createElement("canvas").getContext("2d");
  if (!c) return n ? 0 : -4;
  c.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const d = -s;
  if (!n) {
    const h = e.value.slice(t) || "0", f = c.measureText(h);
    return d - f.actualBoundingBoxLeft - re - no;
  }
  const l = c.measureText(n);
  return d + l.actualBoundingBoxRight + re;
}
function ie(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const bo = G(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: a,
  mode: s = "auto",
  focusOnOpen: i = !0,
  inputRef: c,
  shaking: d = !1,
  onShakeAnimationEnd: l,
  className: m
}, h) {
  const f = qn(), _ = (s === "auto" ? f : s) === "keypad", C = R(), g = O(null), $ = O(null), x = O(null), [u, b] = F(!1), [N, Z] = F(0), [D, K] = F(null), B = Mn(t), I = In(t), E = !!a, pe = U(
    (p) => {
      g.current = p, ie(h, p), ie(c, p);
    },
    [h, c]
  ), J = O(!1);
  Q(() => {
    if (J.current || (J.current = !0, !i || _)) return;
    const p = window.setTimeout(() => {
      const M = g.current;
      M?.focus({ preventScroll: !0 }), M && document.activeElement === M && b(!0);
    }, 0);
    return () => window.clearTimeout(p);
  }, [i, _]);
  const q = U(() => {
    const p = g.current;
    if (!p) return;
    const M = oo(p);
    Z((W) => Math.abs(W - M) < 0.5 ? W : M);
  }, []);
  return Q(() => {
    if (!u) return;
    const p = () => {
      document.activeElement === g.current && q();
    };
    return document.addEventListener("selectionchange", p), () => document.removeEventListener("selectionchange", p);
  }, [u, q]), oe(() => {
    u && q();
  }, [u, B, D, q]), oe(() => {
    const p = $.current, M = x.current;
    if (!p || !M) return;
    const W = () => {
      const X = getComputedStyle(p), me = (parseFloat(X.paddingLeft) || 0) + (parseFloat(X.paddingRight) || 0), he = p.clientWidth - me, ge = Number(X.getPropertyValue("--primitives-fontSize-4xl")), te = to(M.scrollWidth, he, ge);
      K((ne) => ne === te ? ne : te);
    };
    W();
    const ee = new ResizeObserver(W);
    return ee.observe(p), () => ee.disconnect();
  }, [B]), /* @__PURE__ */ k(
    "div",
    {
      ref: $,
      className: [L.root, _ ? L.keypad : "", d ? de.shake : "", m].filter(Boolean).join(" "),
      onAnimationEnd: l,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [L.field, I ? L.fieldHasValue : ""].filter(Boolean).join(" "),
            style: D === null ? void 0 : { "--amount-font-size": String(D) },
            children: [
              /* @__PURE__ */ r("span", { ref: x, className: L.measure, "aria-hidden": !0, children: B || "0" }),
              /* @__PURE__ */ r(
                "span",
                {
                  className: [L.display, I ? L.displayActive : "", E ? L.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: I ? B : "0"
                }
              ),
              /* @__PURE__ */ r(
                "input",
                {
                  ref: pe,
                  type: "text",
                  inputMode: _ ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [L.input, _ ? L.inputInert : ""].filter(Boolean).join(" "),
                  value: B,
                  onChange: (p) => n(Hn(p.target.value, B)),
                  "aria-label": o,
                  "aria-invalid": E || void 0,
                  "aria-describedby": E ? C : void 0,
                  readOnly: _,
                  tabIndex: _ ? -1 : void 0,
                  onFocus: () => {
                    b(!0), q();
                  },
                  onBlur: () => b(!1)
                }
              ),
              u && !_ ? /* @__PURE__ */ r(
                "span",
                {
                  className: [L.caret, E ? L.caretError : ""].filter(Boolean).join(" "),
                  style: { left: N },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        E ? /* @__PURE__ */ r("span", { id: C, className: L.describedBy, children: a }) : null
      ]
    }
  );
}), yo = de.shake;
export {
  bo as AmountInput,
  uo as ArmadaLogo,
  io as Button,
  Jt as ClearButton,
  co as IconButton,
  An as MOBILE_LAYOUT_MAX_WIDTH_PX,
  fe as MOBILE_LAYOUT_QUERY,
  mo as NumericKeypad,
  ue as Spinner,
  lo as Text,
  po as TextArea,
  fo as TextField,
  _o as Tooltip,
  Sn as applyKeypadBackspace,
  En as applyKeypadDecimal,
  Bn as applyKeypadDigit,
  ho as applyKeypadKey,
  Mn as formatAmountInputDisplay,
  In as hasActiveAmount,
  yo as incompleteCtaShakeClass,
  Hn as sanitizeAmountEdit,
  T as sanitizeAmountInput,
  qn as useAmountEntryMode,
  Dn as useMobileLayout,
  go as useNudgeShake
};
