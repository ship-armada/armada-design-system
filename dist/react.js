import { jsx as t, jsxs as b, Fragment as F } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as z, forwardRef as V, useId as T, useSyncExternalStore as O, useRef as K, useState as P, useEffect as G, isValidElement as Q, cloneElement as X } from "react";
import { useFloating as Y, autoUpdate as J, offset as ee, flip as te, shift as ne } from "@floating-ui/react";
const oe = "_spinner_1ijdj_3", se = "_ring_1ijdj_10", ae = "_md_1ijdj_14", ie = "_sm_1ijdj_24", le = "_lavender_1ijdj_34", re = "_current_1ijdj_38", ce = "_tick_1ijdj_42", de = "_tickSweep_1ijdj_1", k = {
  spinner: oe,
  ring: se,
  md: ae,
  sm: ie,
  lavender: le,
  current: re,
  tick: ce,
  tickSweep: de,
  static: "_static_1ijdj_92"
}, _e = { sm: 12, md: 24 };
function Z({ size: e = "md", tone: i = "lavender", variant: s = "sweep" }) {
  const a = _e[e], r = z(() => Array.from({ length: a }, (o, l) => l), [a]), n = [k.spinner, k[e], k[i], s === "static" ? k.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "span",
    {
      className: n,
      style: { "--tick-count": a },
      "aria-hidden": "true",
      children: /* @__PURE__ */ t("span", { className: k.ring, children: r.map((o) => /* @__PURE__ */ t("span", { className: k.tick, style: { "--i": o } }, o)) })
    }
  );
}
const ue = "_btn_1gxj9_4", me = "_sm_1gxj9_28", fe = "_md_1gxj9_35", pe = "_lg_1gxj9_42", he = "_leading_1gxj9_49", ge = "_trailing_1gxj9_52", be = "_icon_1gxj9_56", ve = "_primary_1gxj9_80", ye = "_hero_1gxj9_85", Le = "_secondary_1gxj9_95", we = "_panel_1gxj9_100", je = "_ghost_1gxj9_105", He = "_loading_1gxj9_110", Ce = "_notReady_1gxj9_115", xe = "_disabled_1gxj9_120", y = {
  btn: ue,
  sm: me,
  md: fe,
  lg: pe,
  leading: he,
  trailing: ge,
  icon: be,
  primary: ve,
  hero: ye,
  secondary: Le,
  panel: we,
  ghost: je,
  loading: He,
  notReady: Ce,
  disabled: xe
};
function Qt({
  variant: e = "primary",
  size: i = "md",
  surface: s = "wash",
  label: a,
  leadingIcon: r,
  trailingIcon: n,
  loading: o = !1,
  disabled: l = !1,
  notReady: d = !1,
  onNotReadyClick: c,
  href: p,
  target: v,
  rel: m,
  onClick: L,
  type: h = "button",
  className: H
}) {
  const C = n != null || o, x = d && !l, j = [
    y.btn,
    y[e],
    y[i],
    s === "panel" && y.panel,
    r != null && y.leading,
    C && y.trailing,
    o && y.loading,
    l && y.disabled,
    x && !o && y.notReady,
    H ?? ""
  ].filter(Boolean).join(" "), _ = (N) => {
    if (o || l) {
      N.preventDefault();
      return;
    }
    if (d) {
      N.preventDefault(), c?.();
      return;
    }
    L?.();
  }, g = /* @__PURE__ */ b(F, { children: [
    r != null ? /* @__PURE__ */ t("span", { className: y.icon, "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ t("span", { children: a }),
    C ? /* @__PURE__ */ t("span", { className: y.icon, "aria-hidden": "true", children: o ? /* @__PURE__ */ t(Z, { size: "sm", tone: "current" }) : n }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: j,
      href: l ? void 0 : p,
      target: v,
      rel: m,
      "aria-disabled": l || x ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: _,
      children: g
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: h,
      className: j,
      disabled: l,
      "aria-disabled": x ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      onClick: _,
      children: g
    }
  );
}
const Ne = "_button_2bqdl_4", ke = "_circle_2bqdl_22", $e = "_sm_2bqdl_36", Me = "_md_2bqdl_52", Te = "_lg_2bqdl_57", Be = "_icon_2bqdl_62", qe = "_label_2bqdl_87", Se = "_primary_2bqdl_91", Re = "_hero_2bqdl_96", Ee = "_secondary_2bqdl_106", Ie = "_panel_2bqdl_111", Fe = "_ghost_2bqdl_116", Ve = "_loading_2bqdl_121", Pe = "_notReady_2bqdl_126", Ze = "_disabled_2bqdl_131", w = {
  button: Ne,
  circle: ke,
  sm: $e,
  md: Me,
  lg: Te,
  icon: Be,
  label: qe,
  primary: Se,
  hero: Re,
  secondary: Ee,
  panel: Ie,
  ghost: Fe,
  loading: Ve,
  notReady: Pe,
  disabled: Ze
}, Xt = V(function({
  variant: i = "primary",
  size: s = "md",
  surface: a = "wash",
  icon: r,
  label: n,
  "aria-label": o,
  loading: l = !1,
  disabled: d = !1,
  notReady: c = !1,
  onNotReadyClick: p,
  onClick: v,
  type: m = "button",
  className: L
}, h) {
  const H = c && !d, C = [
    w.button,
    w[i],
    w[s],
    a === "panel" && w.panel,
    l && w.loading,
    d && w.disabled,
    H && !l && w.notReady,
    L ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: h,
      type: m,
      className: C,
      onClick: (j) => {
        if (l || d) {
          j.preventDefault();
          return;
        }
        if (c) {
          j.preventDefault(), p?.();
          return;
        }
        v?.();
      },
      disabled: d,
      "aria-label": o,
      "aria-disabled": H ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: w.circle, children: /* @__PURE__ */ t("span", { className: w.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ t(Z, { size: "sm", tone: "current" }) : r }) }),
        n !== void 0 ? /* @__PURE__ */ t("span", { className: `${w.label} armada-text-ui-label-md`, children: n }) : null
      ]
    }
  );
});
function De(e) {
  return `armada-text-${e}`;
}
const Ae = "_root_14vmn_3", Ue = "_primary_14vmn_7", We = "_secondary_14vmn_11", ze = "_muted_14vmn_15", E = {
  root: Ae,
  primary: Ue,
  secondary: We,
  muted: ze
};
function Yt({
  variant: e,
  as: i = "p",
  tone: s = "primary",
  className: a,
  ...r
}) {
  const n = [De(e), E.root, E[s], a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(i, { className: n, ...r });
}
const Oe = "_gem_11k5t_3", Ke = "_deep_11k5t_10", Ge = "_current_11k5t_17", Qe = "_auto_11k5t_24", Xe = "_wordmark_11k5t_31", I = {
  gem: Oe,
  deep: Ke,
  current: Ge,
  auto: Qe,
  wordmark: Xe
}, Ye = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Je = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Jt({
  variant: e = "full",
  tone: i = "auto",
  size: s = 32,
  className: a,
  decorative: r = !1
}) {
  const n = `${T().replace(/:/g, "")}-sunrise`, o = `url(#${n})`, l = [I[i], a].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "svg",
    {
      className: l,
      width: e === "mark" ? s : 132,
      height: e === "mark" ? s : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...r ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Ye.map((c) => /* @__PURE__ */ t("path", { d: c, fill: o }, c)),
        e === "full" ? /* @__PURE__ */ t("path", { d: Je, className: I.wordmark }) : null,
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ b("linearGradient", { id: n, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ t("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ t("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ t("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const D = "(hover: hover) and (pointer: fine)";
function et(e) {
  const i = window.matchMedia(D);
  return i.addEventListener("change", e), () => i.removeEventListener("change", e);
}
function tt() {
  return window.matchMedia(D).matches;
}
function nt() {
  return !0;
}
function ot() {
  return O(et, tt, nt);
}
const st = "_wrapper_g3fmr_4", at = "_tooltip_g3fmr_10", it = "_enter_g3fmr_30", lt = "_centered_g3fmr_47", rt = "_centeredText_g3fmr_58", ct = "_rich_g3fmr_69", dt = "_title_g3fmr_77", _t = "_description_g3fmr_85", ut = "_bulletList_g3fmr_94", mt = "_bulletItem_g3fmr_103", ft = "_bulletDot_g3fmr_109", pt = "_bulletText_g3fmr_118", ht = "_action_g3fmr_126", gt = "_actionText_g3fmr_142", bt = "_tail_g3fmr_154", u = {
  wrapper: st,
  tooltip: at,
  enter: it,
  centered: lt,
  centeredText: rt,
  rich: ct,
  title: dt,
  description: _t,
  bulletList: ut,
  bulletItem: mt,
  bulletDot: ft,
  bulletText: pt,
  action: ht,
  actionText: gt,
  tail: bt
}, q = 8;
function en(e) {
  const i = T(), s = K(null), a = e.variant === "action", r = e.variant === "centered" && e.announce, n = e.open !== void 0, o = ot(), [l, d] = P(!1), c = n ? !!e.open : l, p = () => d(!0), v = () => d(!1), { refs: m, floatingStyles: L, isPositioned: h, placement: H } = Y({
    open: c,
    placement: "top",
    strategy: "absolute",
    middleware: [ee(q), te({ padding: q }), ne({ padding: q })],
    whileElementsMounted: J
  });
  G(() => {
    if (n || o || !c) return;
    function _(g) {
      const N = s.current;
      N && (g.target instanceof Node && N.contains(g.target) || d(!1));
    }
    return document.addEventListener("pointerdown", _), () => document.removeEventListener("pointerdown", _);
  }, [n, o, c]);
  const [C, x = "center"] = H.split("-"), j = (_) => {
    _.key === "Escape" && (d(!1), s.current?.focus());
  };
  return /* @__PURE__ */ b(
    "div",
    {
      className: u.wrapper,
      onMouseEnter: !n && o ? p : void 0,
      onMouseLeave: !n && o ? v : void 0,
      onClick: !n && !o ? () => d((_) => !_) : void 0,
      onFocus: !n && o && !a ? p : void 0,
      onBlur: !n && o && !a ? v : void 0,
      onFocusCapture: !n && o && a ? p : void 0,
      onBlurCapture: !n && o && a ? v : void 0,
      onKeyDown: a ? void 0 : j,
      ref: (_) => {
        s.current = _;
        const g = _?.querySelector("[data-tooltip-anchor]");
        m.setReference(g ?? _);
      },
      children: [
        vt(e.children, c && !a ? i : void 0),
        c && /* @__PURE__ */ b(
          "div",
          {
            id: i,
            ref: m.setFloating,
            style: { ...L, visibility: h ? "visible" : "hidden" },
            className: [
              u.tooltip,
              u.tail,
              h && u.enter,
              e.variant === "centered" && u.centered,
              e.variant === "rich" && u.rich,
              e.variant === "action" && u.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": r ? "polite" : void 0,
            "data-side": C,
            "data-align": x,
            children: [
              e.variant === "centered" && /* @__PURE__ */ t("p", { className: u.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ t("p", { className: u.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ b(F, { children: [
                /* @__PURE__ */ t("p", { className: u.title, children: e.title }),
                e.description && /* @__PURE__ */ t("p", { className: u.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ t("ul", { className: u.bulletList, children: e.bullets.map((_, g) => /* @__PURE__ */ b("li", { className: u.bulletItem, children: [
                  /* @__PURE__ */ t("span", { className: u.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ t("span", { className: u.bulletText, children: _ })
                ] }, g)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function vt(e, i) {
  if (!Q(e)) return e;
  const s = e, a = [s.props["aria-describedby"], i].filter(Boolean).join(" ");
  return X(s, { "aria-describedby": a || void 0 });
}
function yt({
  title: e,
  titleId: i,
  ...s
}, a) {
  return /* @__PURE__ */ B.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: a,
    "aria-labelledby": i
  }, s), e ? /* @__PURE__ */ B.createElement("title", {
    id: i
  }, e) : null, /* @__PURE__ */ B.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const Lt = /* @__PURE__ */ B.forwardRef(yt), wt = "_clear_1qww1_3", jt = "_hidden_1qww1_22", Ht = "_wash_1qww1_28", Ct = "_panel_1qww1_33", xt = "_icon_1qww1_48", $ = {
  clear: wt,
  hidden: jt,
  wash: Ht,
  panel: Ct,
  icon: xt
};
function Nt({
  surface: e = "wash",
  label: i = "Clear",
  hidden: s = !1,
  onClear: a,
  onMouseDown: r,
  onClick: n,
  className: o,
  disabled: l,
  ...d
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      ...d,
      type: "button",
      className: [
        $.clear,
        e === "panel" ? $.panel : $.wash,
        s ? $.hidden : "",
        o
      ].filter(Boolean).join(" "),
      "aria-label": i,
      "aria-hidden": s || void 0,
      tabIndex: s ? -1 : 0,
      disabled: s || l,
      onMouseDown: (c) => {
        c.preventDefault(), r?.(c);
      },
      onClick: (c) => {
        a?.(), n?.(c);
      },
      children: /* @__PURE__ */ t(Lt, { className: $.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const kt = "_field_1mtl7_3", $t = "_sizeMd_1mtl7_19", Mt = "_sizeLg_1mtl7_24", Tt = "_surfaceWash_1mtl7_30", Bt = "_surfacePanel_1mtl7_34", qt = "_slot_1mtl7_38", St = "_input_1mtl7_50", Rt = "_inputUi_1mtl7_75", Et = "_inputMono_1mtl7_82", It = "_labelled_1mtl7_112", Ft = "_control_1mtl7_122", Vt = "_floating_1mtl7_143", Pt = "_label_1mtl7_112", f = {
  field: kt,
  sizeMd: $t,
  sizeLg: Mt,
  surfaceWash: Tt,
  surfacePanel: Bt,
  slot: qt,
  input: St,
  inputUi: Rt,
  inputMono: Et,
  labelled: It,
  control: Ft,
  floating: Vt,
  label: Pt
}, Zt = {
  wash: f.surfaceWash,
  panel: f.surfacePanel
}, tn = V(function({
  size: i = "md",
  surface: s = "wash",
  valueFont: a = "ui",
  leading: r,
  trailing: n,
  clearable: o = !1,
  clearAriaLabel: l = "Clear",
  onClear: d,
  className: c,
  id: p,
  type: v = "text",
  value: m,
  defaultValue: L,
  label: h,
  onInput: H,
  "aria-label": C,
  ...x
}, j) {
  const _ = T(), g = p ?? (h ? _ : void 0), N = String(m ?? "").length > 0, [A, U] = P(
    () => String(L ?? "").length > 0
  ), W = m !== void 0 ? N : A, S = /* @__PURE__ */ t(
    "input",
    {
      ...x,
      ref: j,
      id: g,
      type: v,
      value: m,
      defaultValue: L,
      "aria-label": h ? void 0 : C,
      onInput: (R) => {
        m === void 0 && U(R.currentTarget.value.length > 0), H?.(R);
      },
      className: [f.input, a === "mono" ? f.inputMono : f.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ b(
    "span",
    {
      className: [
        f.field,
        i === "lg" ? f.sizeLg : f.sizeMd,
        Zt[s],
        h ? f.labelled : "",
        h && W ? f.floating : "",
        c
      ].filter(Boolean).join(" "),
      children: [
        r ? /* @__PURE__ */ t("span", { className: f.slot, "aria-hidden": !0, children: r }) : null,
        h ? /* @__PURE__ */ b("span", { className: f.control, children: [
          S,
          /* @__PURE__ */ t("label", { className: f.label, htmlFor: g, children: h })
        ] }) : S,
        o ? /* @__PURE__ */ t(Nt, { surface: s, label: l, hidden: !N, onClear: d }) : null,
        n ? /* @__PURE__ */ t("span", { className: f.slot, "aria-hidden": !0, children: n }) : null
      ]
    }
  );
}), Dt = "_root_12ami_3", At = "_input_12ami_10", Ut = "_surfaceWash_12ami_27", Wt = "_surfacePanel_12ami_31", zt = "_count_12ami_55", M = {
  root: Dt,
  input: At,
  surfaceWash: Ut,
  surfacePanel: Wt,
  count: zt
};
function nn({
  surface: e = "wash",
  showCount: i = !1,
  className: s,
  id: a,
  maxLength: r,
  value: n,
  "aria-describedby": o,
  ...l
}) {
  const d = T(), c = a ?? d, p = T(), v = String(n ?? "").length, m = i && r != null, L = [o, m ? p : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ b("div", { className: [M.root, s].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t(
      "textarea",
      {
        ...l,
        id: c,
        value: n,
        maxLength: r,
        "aria-describedby": L,
        className: [M.input, e === "panel" ? M.surfacePanel : M.surfaceWash].join(" ")
      }
    ),
    m ? /* @__PURE__ */ b("p", { id: p, className: M.count, children: [
      v,
      "/",
      r
    ] }) : null
  ] });
}
export {
  Jt as ArmadaLogo,
  Qt as Button,
  Nt as ClearButton,
  Xt as IconButton,
  Z as Spinner,
  Yt as Text,
  nn as TextArea,
  tn as TextField,
  en as Tooltip
};
