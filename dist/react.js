import { jsx as i, jsxs as k, Fragment as ce } from "react/jsx-runtime";
import * as S from "react";
import { useMemo as ye, forwardRef as J, useId as F, useSyncExternalStore as le, useRef as O, useState as q, useEffect as G, isValidElement as be, cloneElement as ve, useCallback as K, useLayoutEffect as oe } from "react";
import { useFloating as ke, autoUpdate as Le, offset as we, flip as xe, shift as Ce } from "@floating-ui/react";
const $e = "_shake_1hdv3_2", de = {
  shake: $e
}, Ne = "_spinner_1ijdj_3", je = "_ring_1ijdj_10", He = "_md_1ijdj_14", Me = "_sm_1ijdj_24", Be = "_lavender_1ijdj_34", Ee = "_current_1ijdj_38", Se = "_tick_1ijdj_42", Ie = "_tickSweep_1ijdj_1", A = {
  spinner: Ne,
  ring: je,
  md: He,
  sm: Me,
  lavender: Be,
  current: Ee,
  tick: Se,
  tickSweep: Ie,
  static: "_static_1ijdj_92"
}, Ae = { sm: 12, md: 24 };
function ue({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = Ae[e], s = ye(() => Array.from({ length: o }, (a, c) => c), [o]), r = [A.spinner, A[e], A[t], n === "static" ? A.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "span",
    {
      className: r,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ i("span", { className: A.ring, children: s.map((a) => /* @__PURE__ */ i("span", { className: A.tick, style: { "--i": a } }, a)) })
    }
  );
}
const qe = "_btn_1gxj9_4", Fe = "_sm_1gxj9_28", Re = "_md_1gxj9_35", Te = "_lg_1gxj9_42", De = "_leading_1gxj9_49", Ve = "_trailing_1gxj9_52", We = "_icon_1gxj9_56", ze = "_primary_1gxj9_80", Pe = "_hero_1gxj9_85", Oe = "_secondary_1gxj9_95", Ze = "_panel_1gxj9_100", Ue = "_ghost_1gxj9_105", Ke = "_loading_1gxj9_110", Xe = "_notReady_1gxj9_115", Ye = "_disabled_1gxj9_120", N = {
  btn: qe,
  sm: Fe,
  md: Re,
  lg: Te,
  leading: De,
  trailing: Ve,
  icon: We,
  primary: ze,
  hero: Pe,
  secondary: Oe,
  panel: Ze,
  ghost: Ue,
  loading: Ke,
  notReady: Xe,
  disabled: Ye
};
function ao({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: s,
  trailingIcon: r,
  loading: a = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: l,
  href: p,
  target: h,
  rel: f,
  onClick: w,
  type: _ = "button",
  className: C
}) {
  const g = r != null || a, $ = d && !c, x = [
    N.btn,
    N[e],
    N[t],
    n === "panel" && N.panel,
    s != null && N.leading,
    g && N.trailing,
    a && N.loading,
    c && N.disabled,
    $ && !a && N.notReady,
    C ?? ""
  ].filter(Boolean).join(" "), u = (j) => {
    if (a || c) {
      j.preventDefault();
      return;
    }
    if (d) {
      j.preventDefault(), l?.();
      return;
    }
    w?.();
  }, y = /* @__PURE__ */ k(ce, { children: [
    s != null ? /* @__PURE__ */ i("span", { className: N.icon, "aria-hidden": "true", children: s }) : null,
    /* @__PURE__ */ i("span", { children: o }),
    g ? /* @__PURE__ */ i("span", { className: N.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ i(ue, { size: "sm", tone: "current" }) : r }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ i(
    "a",
    {
      className: x,
      href: c ? void 0 : p,
      target: h,
      rel: f,
      "aria-disabled": c || $ ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      tabIndex: c ? -1 : void 0,
      onClick: u,
      children: y
    }
  ) : /* @__PURE__ */ i(
    "button",
    {
      type: _,
      className: x,
      disabled: c,
      "aria-disabled": $ ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      onClick: u,
      children: y
    }
  );
}
const Qe = "_button_2bqdl_4", Ge = "_circle_2bqdl_22", Je = "_sm_2bqdl_36", et = "_md_2bqdl_52", tt = "_lg_2bqdl_57", nt = "_icon_2bqdl_62", ot = "_label_2bqdl_87", rt = "_primary_2bqdl_91", st = "_hero_2bqdl_96", it = "_secondary_2bqdl_106", at = "_panel_2bqdl_111", ct = "_ghost_2bqdl_116", lt = "_loading_2bqdl_121", dt = "_notReady_2bqdl_126", ut = "_disabled_2bqdl_131", H = {
  button: Qe,
  circle: Ge,
  sm: Je,
  md: et,
  lg: tt,
  icon: nt,
  label: ot,
  primary: rt,
  hero: st,
  secondary: it,
  panel: at,
  ghost: ct,
  loading: lt,
  notReady: dt,
  disabled: ut
}, co = J(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: s,
  label: r,
  "aria-label": a,
  loading: c = !1,
  disabled: d = !1,
  notReady: l = !1,
  onNotReadyClick: p,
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
          x.preventDefault(), p?.();
          return;
        }
        h?.();
      },
      disabled: d,
      "aria-label": a,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      children: [
        /* @__PURE__ */ i("span", { className: H.circle, children: /* @__PURE__ */ i("span", { className: H.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ i(ue, { size: "sm", tone: "current" }) : s }) }),
        r !== void 0 ? /* @__PURE__ */ i("span", { className: `${H.label} armada-text-ui-label-md`, children: r }) : null
      ]
    }
  );
});
function _t(e) {
  return `armada-text-${e}`;
}
const ft = "_root_14vmn_3", mt = "_primary_14vmn_7", pt = "_secondary_14vmn_11", ht = "_muted_14vmn_15", re = {
  root: ft,
  primary: mt,
  secondary: pt,
  muted: ht
};
function lo({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...s
}) {
  const r = [_t(e), re.root, re[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(t, { className: r, ...s });
}
const gt = "_gem_11k5t_3", yt = "_deep_11k5t_10", bt = "_current_11k5t_17", vt = "_auto_11k5t_24", kt = "_wordmark_11k5t_31", se = {
  gem: gt,
  deep: yt,
  current: bt,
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
  decorative: s = !1
}) {
  const r = `${F().replace(/:/g, "")}-sunrise`, a = `url(#${r})`, c = [se[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ k(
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
        Lt.map((l) => /* @__PURE__ */ i("path", { d: l, fill: a }, l)),
        e === "full" ? /* @__PURE__ */ i("path", { d: wt, className: se.wordmark }) : null,
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ k("linearGradient", { id: r, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ i("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ i("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ i("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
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
function Nt() {
  return le(xt, Ct, $t);
}
const jt = "_wrapper_g3fmr_4", Ht = "_tooltip_g3fmr_10", Mt = "_enter_g3fmr_30", Bt = "_centered_g3fmr_47", Et = "_centeredText_g3fmr_58", St = "_rich_g3fmr_69", It = "_title_g3fmr_77", At = "_description_g3fmr_85", qt = "_bulletList_g3fmr_94", Ft = "_bulletItem_g3fmr_103", Rt = "_bulletDot_g3fmr_109", Tt = "_bulletText_g3fmr_118", Dt = "_action_g3fmr_126", Vt = "_actionText_g3fmr_142", Wt = "_tail_g3fmr_154", b = {
  wrapper: jt,
  tooltip: Ht,
  enter: Mt,
  centered: Bt,
  centeredText: Et,
  rich: St,
  title: It,
  description: At,
  bulletList: qt,
  bulletItem: Ft,
  bulletDot: Rt,
  bulletText: Tt,
  action: Dt,
  actionText: Vt,
  tail: Wt
}, Q = 8;
function _o(e) {
  const t = F(), n = O(null), o = e.variant === "action", s = e.variant === "centered" && e.announce, r = e.open !== void 0, a = Nt(), [c, d] = q(!1), l = r ? !!e.open : c, p = () => d(!0), h = () => d(!1), { refs: f, floatingStyles: w, isPositioned: _, placement: C } = ke({
    open: l,
    placement: "top",
    strategy: "absolute",
    middleware: [we(Q), xe({ padding: Q }), Ce({ padding: Q })],
    whileElementsMounted: Le
  });
  G(() => {
    if (r || a || !l) return;
    function u(y) {
      const j = n.current;
      j && (y.target instanceof Node && j.contains(y.target) || d(!1));
    }
    return document.addEventListener("pointerdown", u), () => document.removeEventListener("pointerdown", u);
  }, [r, a, l]);
  const [g, $ = "center"] = C.split("-"), x = (u) => {
    u.key === "Escape" && (d(!1), n.current?.focus());
  };
  return /* @__PURE__ */ k(
    "div",
    {
      className: b.wrapper,
      onMouseEnter: !r && a ? p : void 0,
      onMouseLeave: !r && a ? h : void 0,
      onClick: !r && !a ? () => d((u) => !u) : void 0,
      onFocus: !r && a && !o ? p : void 0,
      onBlur: !r && a && !o ? h : void 0,
      onFocusCapture: !r && a && o ? p : void 0,
      onBlurCapture: !r && a && o ? h : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (u) => {
        n.current = u;
        const y = u?.querySelector("[data-tooltip-anchor]");
        f.setReference(y ?? u);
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
              b.tooltip,
              b.tail,
              _ && b.enter,
              e.variant === "centered" && b.centered,
              e.variant === "rich" && b.rich,
              e.variant === "action" && b.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": s ? "polite" : void 0,
            "data-side": g,
            "data-align": $,
            children: [
              e.variant === "centered" && /* @__PURE__ */ i("p", { className: b.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ i("p", { className: b.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ k(ce, { children: [
                /* @__PURE__ */ i("p", { className: b.title, children: e.title }),
                e.description && /* @__PURE__ */ i("p", { className: b.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ i("ul", { className: b.bulletList, children: e.bullets.map((u, y) => /* @__PURE__ */ k("li", { className: b.bulletItem, children: [
                  /* @__PURE__ */ i("span", { className: b.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ i("span", { className: b.bulletText, children: u })
                ] }, y)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function zt(e, t) {
  if (!be(e)) return e;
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
const Ut = /* @__PURE__ */ S.forwardRef(Zt), Kt = "_clear_1qww1_3", Xt = "_hidden_1qww1_22", Yt = "_wash_1qww1_28", Qt = "_panel_1qww1_33", Gt = "_icon_1qww1_48", W = {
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
  onMouseDown: s,
  onClick: r,
  className: a,
  disabled: c,
  ...d
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      ...d,
      type: "button",
      className: [
        W.clear,
        e === "panel" ? W.panel : W.wash,
        n ? W.hidden : "",
        a
      ].filter(Boolean).join(" "),
      "aria-label": t,
      "aria-hidden": n || void 0,
      tabIndex: n ? -1 : 0,
      disabled: n || c,
      onMouseDown: (l) => {
        l.preventDefault(), s?.(l);
      },
      onClick: (l) => {
        o?.(), r?.(l);
      },
      children: /* @__PURE__ */ i(Ut, { className: W.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const en = "_field_x0w5g_3", tn = "_input_x0w5g_28", nn = "_slot_x0w5g_35", on = "_label_x0w5g_36", rn = "_labelled_x0w5g_42", sn = "_sizeMd_x0w5g_46", an = "_sizeLg_x0w5g_51", cn = "_insetEnd_x0w5g_58", ln = "_surfaceWash_x0w5g_70", dn = "_surfacePanel_x0w5g_74", un = "_inputUi_x0w5g_115", _n = "_inputMono_x0w5g_122", fn = "_control_x0w5g_162", mn = "_floating_x0w5g_183", v = {
  field: en,
  input: tn,
  slot: nn,
  label: on,
  labelled: rn,
  sizeMd: sn,
  sizeLg: an,
  insetEnd: cn,
  surfaceWash: ln,
  surfacePanel: dn,
  inputUi: un,
  inputMono: _n,
  control: fn,
  floating: mn
}, pn = {
  wash: v.surfaceWash,
  panel: v.surfacePanel
}, fo = J(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: s,
  trailing: r,
  clearable: a = !1,
  clearAriaLabel: c = "Clear",
  onClear: d,
  className: l,
  id: p,
  type: h = "text",
  value: f,
  defaultValue: w,
  label: _,
  onInput: C,
  disabled: g,
  "aria-label": $,
  ...x
}, u) {
  const y = F(), j = p ?? (_ ? y : void 0), Z = String(f ?? "").length > 0, [T, X] = q(
    () => String(w ?? "").length > 0
  ), B = f !== void 0 ? Z : T, I = /* @__PURE__ */ i(
    "input",
    {
      ...x,
      ref: u,
      id: j,
      type: h,
      value: f,
      defaultValue: w,
      disabled: g,
      "aria-label": _ ? void 0 : $,
      onInput: (E) => {
        f === void 0 && X(E.currentTarget.value.length > 0), C?.(E);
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
        pn[n],
        _ ? v.labelled : "",
        _ && B ? v.floating : "",
        a && !g || r ? v.insetEnd : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        s ? /* @__PURE__ */ i("span", { className: v.slot, "aria-hidden": !0, children: s }) : null,
        _ ? /* @__PURE__ */ k("span", { className: v.control, children: [
          I,
          /* @__PURE__ */ i("label", { className: v.label, htmlFor: j, children: _ })
        ] }) : I,
        a && !g ? /* @__PURE__ */ i(Jt, { surface: n, label: c, hidden: !Z, onClear: d }) : null,
        r ? /* @__PURE__ */ i("span", { className: v.slot, "aria-hidden": !0, children: r }) : null
      ]
    }
  );
}), hn = "_root_k3c5z_3", gn = "_input_k3c5z_10", yn = "_surfaceWash_k3c5z_27", bn = "_surfacePanel_k3c5z_31", vn = "_count_k3c5z_71", z = {
  root: hn,
  input: gn,
  surfaceWash: yn,
  surfacePanel: bn,
  count: vn
};
function mo({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: s,
  value: r,
  "aria-describedby": a,
  ...c
}) {
  const d = F(), l = o ?? d, p = F(), h = String(r ?? "").length, f = t && s != null, w = [a, f ? p : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ k("div", { className: [z.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i(
      "textarea",
      {
        ...c,
        id: l,
        value: r,
        maxLength: s,
        "aria-describedby": w,
        className: [z.input, e === "panel" ? z.surfacePanel : z.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ k("p", { id: p, className: z.count, children: [
      h,
      "/",
      s
    ] }) : null
  ] });
}
const kn = "_root_1inlv_3", Ln = "_rootFullWidth_1inlv_13", wn = "_key_1inlv_17", xn = "_keyBackspace_1inlv_54", Cn = "_backspaceIcon_1inlv_58", P = {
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
function po({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [P.root, n && P.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: o, role: "group", "aria-label": "Amount keypad", children: $n.map((s) => {
    const r = s === "backspace";
    return /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: [P.key, r && P.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(s),
        "aria-label": r ? "Delete" : s === "." ? "Decimal point" : s,
        children: r ? /* @__PURE__ */ i(Ot, { className: P.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : s
      },
      s
    );
  }) });
}
function R(e) {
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
function Nn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function jn(e, t) {
  const n = Nn(e, t);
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
function Hn(e, t) {
  return R(jn(e, t));
}
function Mn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Bn(e, t) {
  return /^\d$/.test(t) ? R(`${e}${t}`) : R(e);
}
function En(e) {
  return e ? e.includes(".") ? R(e) : R(`${e}.`) : "0.";
}
function Sn(e) {
  return e ? R(e.slice(0, -1)) : "";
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
function qn(e) {
  const t = window.matchMedia(fe);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function Fn() {
  return window.matchMedia(fe).matches;
}
function Rn() {
  return !1;
}
function Tn() {
  return le(qn, Fn, Rn);
}
function Dn(e = typeof window > "u" ? "" : window.location.search) {
  const t = Tn(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function Vn() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function go() {
  const [e, t] = q(!1), n = K(() => {
    Vn() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = K((s) => {
    s.target === s.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const Wn = "_root_4e6qr_3", zn = "_keypad_4e6qr_10", Pn = "_field_4e6qr_16", On = "_measure_4e6qr_31", Zn = "_display_4e6qr_44", Un = "_input_4e6qr_45", Kn = "_fieldHasValue_4e6qr_70", Xn = "_displayActive_4e6qr_74", Yn = "_displayError_4e6qr_79", Qn = "_inputInert_4e6qr_100", Gn = "_caret_4e6qr_104", Jn = "_caretError_4e6qr_123", eo = "_describedBy_4e6qr_144", L = {
  root: Wn,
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
const ie = 2, no = 2;
function oo(e) {
  const t = e.selectionStart ?? e.value.length, n = e.value.slice(0, t), o = getComputedStyle(e), s = Number.parseFloat(o.fontSize), r = Number.isFinite(s) ? s * 0.05 : 0, c = document.createElement("canvas").getContext("2d");
  if (!c) return n ? 0 : -4;
  c.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  const d = -r;
  if (!n) {
    const h = e.value.slice(t) || "0", f = c.measureText(h);
    return d - f.actualBoundingBoxLeft - ie - no;
  }
  const l = c.measureText(n);
  return d + l.actualBoundingBoxRight + ie;
}
function ae(e, t) {
  if (typeof e == "function") {
    e(t);
    return;
  }
  e && (e.current = t);
}
const yo = J(function({
  value: t,
  onChange: n,
  "aria-label": o,
  error: s,
  mode: r = "auto",
  focusOnOpen: a = !0,
  inputRef: c,
  shaking: d = !1,
  onShakeAnimationEnd: l,
  className: p
}, h) {
  const f = Dn(), _ = (r === "auto" ? f : r) === "keypad", C = F(), g = O(null), $ = O(null), x = O(null), [u, y] = q(!1), [j, Z] = q(0), [T, X] = q(null), B = Mn(t), I = In(t), E = !!s, me = K(
    (m) => {
      g.current = m, ae(h, m), ae(c, m);
    },
    [h, c]
  ), Y = O(!1);
  G(() => {
    if (Y.current) return;
    if (!a || _) {
      Y.current = !0;
      return;
    }
    const m = window.setTimeout(() => {
      Y.current = !0;
      const M = g.current;
      M?.focus({ preventScroll: !0 }), M && document.activeElement === M && y(!0);
    }, 0);
    return () => window.clearTimeout(m);
  }, [a, _]);
  const D = K(() => {
    const m = g.current;
    if (!m) return;
    const M = oo(m);
    Z((V) => Math.abs(V - M) < 0.5 ? V : M);
  }, []);
  return G(() => {
    if (!u) return;
    const m = () => {
      document.activeElement === g.current && D();
    };
    return document.addEventListener("selectionchange", m), () => document.removeEventListener("selectionchange", m);
  }, [u, D]), oe(() => {
    u && D();
  }, [u, B, T, D]), oe(() => {
    const m = $.current, M = x.current;
    if (!m || !M) return;
    const V = () => {
      const U = getComputedStyle(m), pe = (parseFloat(U.paddingLeft) || 0) + (parseFloat(U.paddingRight) || 0), he = m.clientWidth - pe, ge = Number(U.getPropertyValue("--semantic-component-amount-font-size")) || Number(U.getPropertyValue("--primitives-fontSize-4xl")), te = to(M.scrollWidth, he, ge);
      X((ne) => ne === te ? ne : te);
    };
    V();
    const ee = new ResizeObserver(V);
    return ee.observe(m), () => ee.disconnect();
  }, [B]), /* @__PURE__ */ k(
    "div",
    {
      ref: $,
      className: [L.root, _ ? L.keypad : "", d ? de.shake : "", p].filter(Boolean).join(" "),
      onAnimationEnd: l,
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: [L.field, I ? L.fieldHasValue : ""].filter(Boolean).join(" "),
            style: T === null ? void 0 : { "--amount-font-size": String(T) },
            children: [
              /* @__PURE__ */ i("span", { ref: x, className: L.measure, "aria-hidden": !0, children: B || "0" }),
              /* @__PURE__ */ i(
                "span",
                {
                  className: [L.display, I ? L.displayActive : "", E ? L.displayError : ""].filter(Boolean).join(" "),
                  "aria-hidden": !0,
                  children: I ? B : "0"
                }
              ),
              /* @__PURE__ */ i(
                "input",
                {
                  ref: me,
                  type: "text",
                  inputMode: _ ? "none" : "decimal",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  "data-1p-ignore": !0,
                  "data-lpignore": "true",
                  className: [L.input, _ ? L.inputInert : ""].filter(Boolean).join(" "),
                  value: B,
                  onChange: (m) => n(Hn(m.target.value, B)),
                  "aria-label": o,
                  "aria-invalid": E || void 0,
                  "aria-describedby": E ? C : void 0,
                  readOnly: _,
                  tabIndex: _ ? -1 : void 0,
                  onFocus: () => {
                    y(!0), D();
                  },
                  onBlur: () => y(!1)
                }
              ),
              u && !_ ? /* @__PURE__ */ i(
                "span",
                {
                  className: [L.caret, E ? L.caretError : ""].filter(Boolean).join(" "),
                  style: { left: j },
                  "aria-hidden": !0
                }
              ) : null
            ]
          }
        ),
        E ? /* @__PURE__ */ i("span", { id: C, className: L.describedBy, children: s }) : null
      ]
    }
  );
}), bo = de.shake;
export {
  yo as AmountInput,
  uo as ArmadaLogo,
  ao as Button,
  Jt as ClearButton,
  co as IconButton,
  An as MOBILE_LAYOUT_MAX_WIDTH_PX,
  fe as MOBILE_LAYOUT_QUERY,
  po as NumericKeypad,
  ue as Spinner,
  lo as Text,
  mo as TextArea,
  fo as TextField,
  _o as Tooltip,
  Sn as applyKeypadBackspace,
  En as applyKeypadDecimal,
  Bn as applyKeypadDigit,
  ho as applyKeypadKey,
  Mn as formatAmountInputDisplay,
  In as hasActiveAmount,
  bo as incompleteCtaShakeClass,
  Hn as sanitizeAmountEdit,
  R as sanitizeAmountInput,
  Dn as useAmountEntryMode,
  Tn as useMobileLayout,
  go as useNudgeShake
};
