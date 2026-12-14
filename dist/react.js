import { jsx as i, jsxs as g, Fragment as V } from "react/jsx-runtime";
import * as H from "react";
import { useMemo as G, forwardRef as Z, useId as S, useSyncExternalStore as O, useRef as J, useState as D, useEffect as ee, isValidElement as te, cloneElement as ne, useCallback as q } from "react";
import { useFloating as oe, autoUpdate as se, offset as ae, flip as ie, shift as re } from "@floating-ui/react";
const ce = "_shake_oet1w_3", le = {
  shake: ce
}, de = "_spinner_1ijdj_3", ue = "_ring_1ijdj_10", _e = "_md_1ijdj_14", fe = "_sm_1ijdj_24", me = "_lavender_1ijdj_34", pe = "_current_1ijdj_38", he = "_tick_1ijdj_42", ge = "_tickSweep_1ijdj_1", M = {
  spinner: de,
  ring: ue,
  md: _e,
  sm: fe,
  lavender: me,
  current: pe,
  tick: he,
  tickSweep: ge,
  static: "_static_1ijdj_92"
}, be = { sm: 12, md: 24 };
function U({ size: e = "md", tone: t = "lavender", variant: n = "sweep" }) {
  const o = be[e], a = G(() => Array.from({ length: o }, (r, c) => c), [o]), s = [M.spinner, M[e], M[t], n === "static" ? M.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(
    "span",
    {
      className: s,
      style: { "--tick-count": o },
      "aria-hidden": "true",
      children: /* @__PURE__ */ i("span", { className: M.ring, children: a.map((r) => /* @__PURE__ */ i("span", { className: M.tick, style: { "--i": r } }, r)) })
    }
  );
}
const ye = "_btn_1gxj9_4", ve = "_sm_1gxj9_28", we = "_md_1gxj9_35", ke = "_lg_1gxj9_42", Le = "_leading_1gxj9_49", xe = "_trailing_1gxj9_52", Ce = "_icon_1gxj9_56", je = "_primary_1gxj9_80", $e = "_hero_1gxj9_85", He = "_secondary_1gxj9_95", Me = "_panel_1gxj9_100", Ne = "_ghost_1gxj9_105", Be = "_loading_1gxj9_110", Ee = "_notReady_1gxj9_115", Ie = "_disabled_1gxj9_120", v = {
  btn: ye,
  sm: ve,
  md: we,
  lg: ke,
  leading: Le,
  trailing: xe,
  icon: Ce,
  primary: je,
  hero: $e,
  secondary: He,
  panel: Me,
  ghost: Ne,
  loading: Be,
  notReady: Ee,
  disabled: Ie
};
function wn({
  variant: e = "primary",
  size: t = "md",
  surface: n = "wash",
  label: o,
  leadingIcon: a,
  trailingIcon: s,
  loading: r = !1,
  disabled: c = !1,
  notReady: d = !1,
  onNotReadyClick: l,
  href: p,
  target: b,
  rel: m,
  onClick: w,
  type: h = "button",
  className: C
}) {
  const k = s != null || r, j = d && !c, x = [
    v.btn,
    v[e],
    v[t],
    n === "panel" && v.panel,
    a != null && v.leading,
    k && v.trailing,
    r && v.loading,
    c && v.disabled,
    j && !r && v.notReady,
    C ?? ""
  ].filter(Boolean).join(" "), u = ($) => {
    if (r || c) {
      $.preventDefault();
      return;
    }
    if (d) {
      $.preventDefault(), l?.();
      return;
    }
    w?.();
  }, y = /* @__PURE__ */ g(V, { children: [
    a != null ? /* @__PURE__ */ i("span", { className: v.icon, "aria-hidden": "true", children: a }) : null,
    /* @__PURE__ */ i("span", { children: o }),
    k ? /* @__PURE__ */ i("span", { className: v.icon, "aria-hidden": "true", children: r ? /* @__PURE__ */ i(U, { size: "sm", tone: "current" }) : s }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ i(
    "a",
    {
      className: x,
      href: c ? void 0 : p,
      target: b,
      rel: m,
      "aria-disabled": c || j ? !0 : void 0,
      "aria-busy": r ? !0 : void 0,
      tabIndex: c ? -1 : void 0,
      onClick: u,
      children: y
    }
  ) : /* @__PURE__ */ i(
    "button",
    {
      type: h,
      className: x,
      disabled: c,
      "aria-disabled": j ? !0 : void 0,
      "aria-busy": r ? !0 : void 0,
      onClick: u,
      children: y
    }
  );
}
const Se = "_button_2bqdl_4", Te = "_circle_2bqdl_22", De = "_sm_2bqdl_36", Ae = "_md_2bqdl_52", Re = "_lg_2bqdl_57", Fe = "_icon_2bqdl_62", qe = "_label_2bqdl_87", We = "_primary_2bqdl_91", Pe = "_hero_2bqdl_96", Ve = "_secondary_2bqdl_106", Ze = "_panel_2bqdl_111", Oe = "_ghost_2bqdl_116", Ue = "_loading_2bqdl_121", ze = "_notReady_2bqdl_126", Ke = "_disabled_2bqdl_131", L = {
  button: Se,
  circle: Te,
  sm: De,
  md: Ae,
  lg: Re,
  icon: Fe,
  label: qe,
  primary: We,
  hero: Pe,
  secondary: Ve,
  panel: Ze,
  ghost: Oe,
  loading: Ue,
  notReady: ze,
  disabled: Ke
}, kn = Z(function({
  variant: t = "primary",
  size: n = "md",
  surface: o = "wash",
  icon: a,
  label: s,
  "aria-label": r,
  loading: c = !1,
  disabled: d = !1,
  notReady: l = !1,
  onNotReadyClick: p,
  onClick: b,
  type: m = "button",
  className: w
}, h) {
  const C = l && !d, k = [
    L.button,
    L[t],
    L[n],
    o === "panel" && L.panel,
    c && L.loading,
    d && L.disabled,
    C && !c && L.notReady,
    w ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: h,
      type: m,
      className: k,
      onClick: (x) => {
        if (c || d) {
          x.preventDefault();
          return;
        }
        if (l) {
          x.preventDefault(), p?.();
          return;
        }
        b?.();
      },
      disabled: d,
      "aria-label": r,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": c ? !0 : void 0,
      children: [
        /* @__PURE__ */ i("span", { className: L.circle, children: /* @__PURE__ */ i("span", { className: L.icon, "aria-hidden": "true", children: c ? /* @__PURE__ */ i(U, { size: "sm", tone: "current" }) : a }) }),
        s !== void 0 ? /* @__PURE__ */ i("span", { className: `${L.label} armada-text-ui-label-md`, children: s }) : null
      ]
    }
  );
});
function Ye(e) {
  return `armada-text-${e}`;
}
const Qe = "_root_14vmn_3", Xe = "_primary_14vmn_7", Ge = "_secondary_14vmn_11", Je = "_muted_14vmn_15", W = {
  root: Qe,
  primary: Xe,
  secondary: Ge,
  muted: Je
};
function Ln({
  variant: e,
  as: t = "p",
  tone: n = "primary",
  className: o,
  ...a
}) {
  const s = [Ye(e), W.root, W[n], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ i(t, { className: s, ...a });
}
const et = "_gem_11k5t_3", tt = "_deep_11k5t_10", nt = "_current_11k5t_17", ot = "_auto_11k5t_24", st = "_wordmark_11k5t_31", P = {
  gem: et,
  deep: tt,
  current: nt,
  auto: ot,
  wordmark: st
}, at = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], it = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function xn({
  variant: e = "full",
  tone: t = "auto",
  size: n = 32,
  className: o,
  decorative: a = !1
}) {
  const s = `${S().replace(/:/g, "")}-sunrise`, r = `url(#${s})`, c = [P[t], o].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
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
        at.map((l) => /* @__PURE__ */ i("path", { d: l, fill: r }, l)),
        e === "full" ? /* @__PURE__ */ i("path", { d: it, className: P.wordmark }) : null,
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ g("linearGradient", { id: s, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ i("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ i("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ i("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const z = "(hover: hover) and (pointer: fine)";
function rt(e) {
  const t = window.matchMedia(z);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function ct() {
  return window.matchMedia(z).matches;
}
function lt() {
  return !0;
}
function dt() {
  return O(rt, ct, lt);
}
const ut = "_wrapper_g3fmr_4", _t = "_tooltip_g3fmr_10", ft = "_enter_g3fmr_30", mt = "_centered_g3fmr_47", pt = "_centeredText_g3fmr_58", ht = "_rich_g3fmr_69", gt = "_title_g3fmr_77", bt = "_description_g3fmr_85", yt = "_bulletList_g3fmr_94", vt = "_bulletItem_g3fmr_103", wt = "_bulletDot_g3fmr_109", kt = "_bulletText_g3fmr_118", Lt = "_action_g3fmr_126", xt = "_actionText_g3fmr_142", Ct = "_tail_g3fmr_154", _ = {
  wrapper: ut,
  tooltip: _t,
  enter: ft,
  centered: mt,
  centeredText: pt,
  rich: ht,
  title: gt,
  description: bt,
  bulletList: yt,
  bulletItem: vt,
  bulletDot: wt,
  bulletText: kt,
  action: Lt,
  actionText: xt,
  tail: Ct
}, T = 8;
function Cn(e) {
  const t = S(), n = J(null), o = e.variant === "action", a = e.variant === "centered" && e.announce, s = e.open !== void 0, r = dt(), [c, d] = D(!1), l = s ? !!e.open : c, p = () => d(!0), b = () => d(!1), { refs: m, floatingStyles: w, isPositioned: h, placement: C } = oe({
    open: l,
    placement: "top",
    strategy: "absolute",
    middleware: [ae(T), ie({ padding: T }), re({ padding: T })],
    whileElementsMounted: se
  });
  ee(() => {
    if (s || r || !l) return;
    function u(y) {
      const $ = n.current;
      $ && (y.target instanceof Node && $.contains(y.target) || d(!1));
    }
    return document.addEventListener("pointerdown", u), () => document.removeEventListener("pointerdown", u);
  }, [s, r, l]);
  const [k, j = "center"] = C.split("-"), x = (u) => {
    u.key === "Escape" && (d(!1), n.current?.focus());
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: _.wrapper,
      onMouseEnter: !s && r ? p : void 0,
      onMouseLeave: !s && r ? b : void 0,
      onClick: !s && !r ? () => d((u) => !u) : void 0,
      onFocus: !s && r && !o ? p : void 0,
      onBlur: !s && r && !o ? b : void 0,
      onFocusCapture: !s && r && o ? p : void 0,
      onBlurCapture: !s && r && o ? b : void 0,
      onKeyDown: o ? void 0 : x,
      ref: (u) => {
        n.current = u;
        const y = u?.querySelector("[data-tooltip-anchor]");
        m.setReference(y ?? u);
      },
      children: [
        jt(e.children, l && !o ? t : void 0),
        l && /* @__PURE__ */ g(
          "div",
          {
            id: t,
            ref: m.setFloating,
            style: { ...w, visibility: h ? "visible" : "hidden" },
            className: [
              _.tooltip,
              _.tail,
              h && _.enter,
              e.variant === "centered" && _.centered,
              e.variant === "rich" && _.rich,
              e.variant === "action" && _.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": a ? "polite" : void 0,
            "data-side": k,
            "data-align": j,
            children: [
              e.variant === "centered" && /* @__PURE__ */ i("p", { className: _.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ i("p", { className: _.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ g(V, { children: [
                /* @__PURE__ */ i("p", { className: _.title, children: e.title }),
                e.description && /* @__PURE__ */ i("p", { className: _.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ i("ul", { className: _.bulletList, children: e.bullets.map((u, y) => /* @__PURE__ */ g("li", { className: _.bulletItem, children: [
                  /* @__PURE__ */ i("span", { className: _.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ i("span", { className: _.bulletText, children: u })
                ] }, y)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function jt(e, t) {
  if (!te(e)) return e;
  const n = e, o = [n.props["aria-describedby"], t].filter(Boolean).join(" ");
  return ne(n, { "aria-describedby": o || void 0 });
}
function $t({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ H.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ H.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ H.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
  }));
}
const Ht = /* @__PURE__ */ H.forwardRef($t);
function Mt({
  title: e,
  titleId: t,
  ...n
}, o) {
  return /* @__PURE__ */ H.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: o,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ H.createElement("title", {
    id: t
  }, e) : null, /* @__PURE__ */ H.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Nt = /* @__PURE__ */ H.forwardRef(Mt), Bt = "_clear_1qww1_3", Et = "_hidden_1qww1_22", It = "_wash_1qww1_28", St = "_panel_1qww1_33", Tt = "_icon_1qww1_48", B = {
  clear: Bt,
  hidden: Et,
  wash: It,
  panel: St,
  icon: Tt
};
function Dt({
  surface: e = "wash",
  label: t = "Clear",
  hidden: n = !1,
  onClear: o,
  onMouseDown: a,
  onClick: s,
  className: r,
  disabled: c,
  ...d
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      ...d,
      type: "button",
      className: [
        B.clear,
        e === "panel" ? B.panel : B.wash,
        n ? B.hidden : "",
        r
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
      children: /* @__PURE__ */ i(Nt, { className: B.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const At = "_field_x0w5g_3", Rt = "_input_x0w5g_28", Ft = "_slot_x0w5g_35", qt = "_label_x0w5g_36", Wt = "_labelled_x0w5g_42", Pt = "_sizeMd_x0w5g_46", Vt = "_sizeLg_x0w5g_51", Zt = "_insetEnd_x0w5g_58", Ot = "_surfaceWash_x0w5g_70", Ut = "_surfacePanel_x0w5g_74", zt = "_inputUi_x0w5g_115", Kt = "_inputMono_x0w5g_122", Yt = "_control_x0w5g_162", Qt = "_floating_x0w5g_183", f = {
  field: At,
  input: Rt,
  slot: Ft,
  label: qt,
  labelled: Wt,
  sizeMd: Pt,
  sizeLg: Vt,
  insetEnd: Zt,
  surfaceWash: Ot,
  surfacePanel: Ut,
  inputUi: zt,
  inputMono: Kt,
  control: Yt,
  floating: Qt
}, Xt = {
  wash: f.surfaceWash,
  panel: f.surfacePanel
}, jn = Z(function({
  size: t = "md",
  surface: n = "wash",
  valueFont: o = "ui",
  leading: a,
  trailing: s,
  clearable: r = !1,
  clearAriaLabel: c = "Clear",
  onClear: d,
  className: l,
  id: p,
  type: b = "text",
  value: m,
  defaultValue: w,
  label: h,
  onInput: C,
  disabled: k,
  "aria-label": j,
  ...x
}, u) {
  const y = S(), $ = p ?? (h ? y : void 0), A = String(m ?? "").length > 0, [Y, Q] = D(
    () => String(w ?? "").length > 0
  ), X = m !== void 0 ? A : Y, R = /* @__PURE__ */ i(
    "input",
    {
      ...x,
      ref: u,
      id: $,
      type: b,
      value: m,
      defaultValue: w,
      disabled: k,
      "aria-label": h ? void 0 : j,
      onInput: (F) => {
        m === void 0 && Q(F.currentTarget.value.length > 0), C?.(F);
      },
      className: [f.input, o === "mono" ? f.inputMono : f.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ g(
    "span",
    {
      className: [
        f.field,
        t === "lg" ? f.sizeLg : f.sizeMd,
        Xt[n],
        h ? f.labelled : "",
        h && X ? f.floating : "",
        r && !k || s ? f.insetEnd : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        a ? /* @__PURE__ */ i("span", { className: f.slot, "aria-hidden": !0, children: a }) : null,
        h ? /* @__PURE__ */ g("span", { className: f.control, children: [
          R,
          /* @__PURE__ */ i("label", { className: f.label, htmlFor: $, children: h })
        ] }) : R,
        r && !k ? /* @__PURE__ */ i(Dt, { surface: n, label: c, hidden: !A, onClear: d }) : null,
        s ? /* @__PURE__ */ i("span", { className: f.slot, "aria-hidden": !0, children: s }) : null
      ]
    }
  );
}), Gt = "_root_k3c5z_3", Jt = "_input_k3c5z_10", en = "_surfaceWash_k3c5z_27", tn = "_surfacePanel_k3c5z_31", nn = "_count_k3c5z_71", E = {
  root: Gt,
  input: Jt,
  surfaceWash: en,
  surfacePanel: tn,
  count: nn
};
function $n({
  surface: e = "wash",
  showCount: t = !1,
  className: n,
  id: o,
  maxLength: a,
  value: s,
  "aria-describedby": r,
  ...c
}) {
  const d = S(), l = o ?? d, p = S(), b = String(s ?? "").length, m = t && a != null, w = [r, m ? p : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ g("div", { className: [E.root, n].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ i(
      "textarea",
      {
        ...c,
        id: l,
        value: s,
        maxLength: a,
        "aria-describedby": w,
        className: [E.input, e === "panel" ? E.surfacePanel : E.surfaceWash].join(" ")
      }
    ),
    m ? /* @__PURE__ */ g("p", { id: p, className: E.count, children: [
      b,
      "/",
      a
    ] }) : null
  ] });
}
const on = "_root_1b2aa_4", sn = "_rootFullWidth_1b2aa_14", an = "_key_1b2aa_18", rn = "_keyBackspace_1b2aa_53", cn = "_backspaceIcon_1b2aa_57", I = {
  root: on,
  rootFullWidth: sn,
  key: an,
  keyBackspace: rn,
  backspaceIcon: cn
}, ln = [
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
function Hn({ onKey: e, className: t, fullWidth: n = !1 }) {
  const o = [I.root, n && I.rootFullWidth, t].filter(Boolean).join(" ");
  return /* @__PURE__ */ i("div", { className: o, role: "group", "aria-label": "Amount keypad", children: ln.map((a) => {
    const s = a === "backspace";
    return /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: [I.key, s && I.keyBackspace].filter(Boolean).join(" "),
        onClick: () => e(a),
        "aria-label": s ? "Delete" : a === "." ? "Decimal point" : a,
        children: s ? /* @__PURE__ */ i(Ht, { className: I.backspaceIcon, strokeWidth: 1.5, "aria-hidden": !0 }) : a
      },
      a
    );
  }) });
}
function N(e) {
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
function dn(e, t) {
  if (e.length !== t.length + 1) return -1;
  for (let n = 0; n < e.length; n++)
    if (e.slice(0, n) + e.slice(n + 1) === t) return n;
  return -1;
}
function un(e, t) {
  const n = dn(e, t);
  if (n !== -1)
    return e[n] === "," ? `${e.slice(0, n)}.${e.slice(n + 1)}` : e;
  const o = e.lastIndexOf(",");
  if (o === -1) return e;
  const a = e.lastIndexOf(".");
  if (a !== -1)
    return o < a ? e : `${e.slice(0, o).replace(/[.,]/g, "")}.${e.slice(o + 1)}`;
  const s = e.split(",").length - 1, r = e.slice(o + 1).replace(/\D/g, "").length;
  return s === 1 && r !== 3 ? `${e.slice(0, o)}.${e.slice(o + 1)}` : e;
}
function Mn(e, t) {
  return N(un(e, t));
}
function Nn(e) {
  if (!e) return "";
  const t = e.indexOf("."), n = t === -1 ? e : e.slice(0, t), o = t === -1 ? "" : e.slice(t);
  return n ? `${n.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${o}` : o ? `0${o}` : "";
}
function Bn(e, t) {
  return /^\d$/.test(t) ? N(`${e}${t}`) : N(e);
}
function En(e) {
  return e ? e.includes(".") ? N(e) : N(`${e}.`) : "0.";
}
function In(e) {
  return e ? N(e.slice(0, -1)) : "";
}
function Sn(e) {
  const t = e.trim();
  if (!t || t === ".") return !1;
  if (t.endsWith(".")) return !0;
  const n = parseFloat(t);
  return !Number.isNaN(n) && n !== 0;
}
const _n = 479, K = `(max-width: ${_n}px)`;
function fn(e) {
  const t = window.matchMedia(K);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}
function mn() {
  return window.matchMedia(K).matches;
}
function pn() {
  return !1;
}
function hn() {
  return O(fn, mn, pn);
}
function Tn(e = typeof window > "u" ? "" : window.location.search) {
  const t = hn(), n = new URLSearchParams(e).get("keypad");
  return n === "0" || n === "false" ? "input" : n === "1" || n === "true" || t ? "keypad" : "input";
}
function gn() {
  return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Dn() {
  const [e, t] = D(!1), n = q(() => {
    gn() || (t(!1), requestAnimationFrame(() => {
      t(!0);
    }));
  }, []), o = q((a) => {
    a.target === a.currentTarget && t(!1);
  }, []);
  return { shaking: e, nudge: n, onShakeAnimationEnd: o };
}
const An = le.shake;
export {
  xn as ArmadaLogo,
  wn as Button,
  Dt as ClearButton,
  kn as IconButton,
  _n as MOBILE_LAYOUT_MAX_WIDTH_PX,
  K as MOBILE_LAYOUT_QUERY,
  Hn as NumericKeypad,
  U as Spinner,
  Ln as Text,
  $n as TextArea,
  jn as TextField,
  Cn as Tooltip,
  In as applyKeypadBackspace,
  En as applyKeypadDecimal,
  Bn as applyKeypadDigit,
  Nn as formatAmountInputDisplay,
  Sn as hasActiveAmount,
  An as incompleteCtaShakeClass,
  Mn as sanitizeAmountEdit,
  N as sanitizeAmountInput,
  Tn as useAmountEntryMode,
  hn as useMobileLayout,
  Dn as useNudgeShake
};
