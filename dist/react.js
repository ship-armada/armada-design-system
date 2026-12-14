import { jsx as t, jsxs as g, Fragment as V } from "react/jsx-runtime";
import * as B from "react";
import { useMemo as O, forwardRef as P, useId as T, useSyncExternalStore as K, useRef as G, useState as Z, useEffect as Q, isValidElement as X, cloneElement as Y } from "react";
import { useFloating as J, autoUpdate as ee, offset as te, flip as ne, shift as oe } from "@floating-ui/react";
const se = "_spinner_1ijdj_3", ae = "_ring_1ijdj_10", ie = "_md_1ijdj_14", re = "_sm_1ijdj_24", le = "_lavender_1ijdj_34", ce = "_current_1ijdj_38", de = "_tick_1ijdj_42", _e = "_tickSweep_1ijdj_1", k = {
  spinner: se,
  ring: ae,
  md: ie,
  sm: re,
  lavender: le,
  current: ce,
  tick: de,
  tickSweep: _e,
  static: "_static_1ijdj_92"
}, ue = { sm: 12, md: 24 };
function D({ size: e = "md", tone: i = "lavender", variant: s = "sweep" }) {
  const a = ue[e], l = O(() => Array.from({ length: a }, (o, r) => r), [a]), n = [k.spinner, k[e], k[i], s === "static" ? k.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "span",
    {
      className: n,
      style: { "--tick-count": a },
      "aria-hidden": "true",
      children: /* @__PURE__ */ t("span", { className: k.ring, children: l.map((o) => /* @__PURE__ */ t("span", { className: k.tick, style: { "--i": o } }, o)) })
    }
  );
}
const me = "_btn_1gxj9_4", fe = "_sm_1gxj9_28", pe = "_md_1gxj9_35", he = "_lg_1gxj9_42", ge = "_leading_1gxj9_49", be = "_trailing_1gxj9_52", we = "_icon_1gxj9_56", ve = "_primary_1gxj9_80", ye = "_hero_1gxj9_85", Le = "_secondary_1gxj9_95", xe = "_panel_1gxj9_100", je = "_ghost_1gxj9_105", He = "_loading_1gxj9_110", Ce = "_notReady_1gxj9_115", Ne = "_disabled_1gxj9_120", v = {
  btn: me,
  sm: fe,
  md: pe,
  lg: he,
  leading: ge,
  trailing: be,
  icon: we,
  primary: ve,
  hero: ye,
  secondary: Le,
  panel: xe,
  ghost: je,
  loading: He,
  notReady: Ce,
  disabled: Ne
};
function Yt({
  variant: e = "primary",
  size: i = "md",
  surface: s = "wash",
  label: a,
  leadingIcon: l,
  trailingIcon: n,
  loading: o = !1,
  disabled: r = !1,
  notReady: d = !1,
  onNotReadyClick: c,
  href: p,
  target: b,
  rel: f,
  onClick: y,
  type: h = "button",
  className: H
}) {
  const L = n != null || o, C = d && !r, j = [
    v.btn,
    v[e],
    v[i],
    s === "panel" && v.panel,
    l != null && v.leading,
    L && v.trailing,
    o && v.loading,
    r && v.disabled,
    C && !o && v.notReady,
    H ?? ""
  ].filter(Boolean).join(" "), _ = (N) => {
    if (o || r) {
      N.preventDefault();
      return;
    }
    if (d) {
      N.preventDefault(), c?.();
      return;
    }
    y?.();
  }, w = /* @__PURE__ */ g(V, { children: [
    l != null ? /* @__PURE__ */ t("span", { className: v.icon, "aria-hidden": "true", children: l }) : null,
    /* @__PURE__ */ t("span", { children: a }),
    L ? /* @__PURE__ */ t("span", { className: v.icon, "aria-hidden": "true", children: o ? /* @__PURE__ */ t(D, { size: "sm", tone: "current" }) : n }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: j,
      href: r ? void 0 : p,
      target: b,
      rel: f,
      "aria-disabled": r || C ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      tabIndex: r ? -1 : void 0,
      onClick: _,
      children: w
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: h,
      className: j,
      disabled: r,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      onClick: _,
      children: w
    }
  );
}
const ke = "_button_2bqdl_4", $e = "_circle_2bqdl_22", Me = "_sm_2bqdl_36", Te = "_md_2bqdl_52", Be = "_lg_2bqdl_57", Ee = "_icon_2bqdl_62", qe = "_label_2bqdl_87", Se = "_primary_2bqdl_91", Re = "_hero_2bqdl_96", Ie = "_secondary_2bqdl_106", Fe = "_panel_2bqdl_111", Ve = "_ghost_2bqdl_116", Pe = "_loading_2bqdl_121", Ze = "_notReady_2bqdl_126", De = "_disabled_2bqdl_131", x = {
  button: ke,
  circle: $e,
  sm: Me,
  md: Te,
  lg: Be,
  icon: Ee,
  label: qe,
  primary: Se,
  hero: Re,
  secondary: Ie,
  panel: Fe,
  ghost: Ve,
  loading: Pe,
  notReady: Ze,
  disabled: De
}, Jt = P(function({
  variant: i = "primary",
  size: s = "md",
  surface: a = "wash",
  icon: l,
  label: n,
  "aria-label": o,
  loading: r = !1,
  disabled: d = !1,
  notReady: c = !1,
  onNotReadyClick: p,
  onClick: b,
  type: f = "button",
  className: y
}, h) {
  const H = c && !d, L = [
    x.button,
    x[i],
    x[s],
    a === "panel" && x.panel,
    r && x.loading,
    d && x.disabled,
    H && !r && x.notReady,
    y ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: h,
      type: f,
      className: L,
      onClick: (j) => {
        if (r || d) {
          j.preventDefault();
          return;
        }
        if (c) {
          j.preventDefault(), p?.();
          return;
        }
        b?.();
      },
      disabled: d,
      "aria-label": o,
      "aria-disabled": H ? !0 : void 0,
      "aria-busy": r ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: x.circle, children: /* @__PURE__ */ t("span", { className: x.icon, "aria-hidden": "true", children: r ? /* @__PURE__ */ t(D, { size: "sm", tone: "current" }) : l }) }),
        n !== void 0 ? /* @__PURE__ */ t("span", { className: `${x.label} armada-text-ui-label-md`, children: n }) : null
      ]
    }
  );
});
function Ae(e) {
  return `armada-text-${e}`;
}
const Ue = "_root_14vmn_3", We = "_primary_14vmn_7", ze = "_secondary_14vmn_11", Oe = "_muted_14vmn_15", I = {
  root: Ue,
  primary: We,
  secondary: ze,
  muted: Oe
};
function en({
  variant: e,
  as: i = "p",
  tone: s = "primary",
  className: a,
  ...l
}) {
  const n = [Ae(e), I.root, I[s], a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(i, { className: n, ...l });
}
const Ke = "_gem_11k5t_3", Ge = "_deep_11k5t_10", Qe = "_current_11k5t_17", Xe = "_auto_11k5t_24", Ye = "_wordmark_11k5t_31", F = {
  gem: Ke,
  deep: Ge,
  current: Qe,
  auto: Xe,
  wordmark: Ye
}, Je = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], et = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function tn({
  variant: e = "full",
  tone: i = "auto",
  size: s = 32,
  className: a,
  decorative: l = !1
}) {
  const n = `${T().replace(/:/g, "")}-sunrise`, o = `url(#${n})`, r = [F[i], a].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "svg",
    {
      className: r,
      width: e === "mark" ? s : 132,
      height: e === "mark" ? s : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...l ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Je.map((c) => /* @__PURE__ */ t("path", { d: c, fill: o }, c)),
        e === "full" ? /* @__PURE__ */ t("path", { d: et, className: F.wordmark }) : null,
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ g("linearGradient", { id: n, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ t("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ t("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ t("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const A = "(hover: hover) and (pointer: fine)";
function tt(e) {
  const i = window.matchMedia(A);
  return i.addEventListener("change", e), () => i.removeEventListener("change", e);
}
function nt() {
  return window.matchMedia(A).matches;
}
function ot() {
  return !0;
}
function st() {
  return K(tt, nt, ot);
}
const at = "_wrapper_g3fmr_4", it = "_tooltip_g3fmr_10", rt = "_enter_g3fmr_30", lt = "_centered_g3fmr_47", ct = "_centeredText_g3fmr_58", dt = "_rich_g3fmr_69", _t = "_title_g3fmr_77", ut = "_description_g3fmr_85", mt = "_bulletList_g3fmr_94", ft = "_bulletItem_g3fmr_103", pt = "_bulletDot_g3fmr_109", ht = "_bulletText_g3fmr_118", gt = "_action_g3fmr_126", bt = "_actionText_g3fmr_142", wt = "_tail_g3fmr_154", u = {
  wrapper: at,
  tooltip: it,
  enter: rt,
  centered: lt,
  centeredText: ct,
  rich: dt,
  title: _t,
  description: ut,
  bulletList: mt,
  bulletItem: ft,
  bulletDot: pt,
  bulletText: ht,
  action: gt,
  actionText: bt,
  tail: wt
}, E = 8;
function nn(e) {
  const i = T(), s = G(null), a = e.variant === "action", l = e.variant === "centered" && e.announce, n = e.open !== void 0, o = st(), [r, d] = Z(!1), c = n ? !!e.open : r, p = () => d(!0), b = () => d(!1), { refs: f, floatingStyles: y, isPositioned: h, placement: H } = J({
    open: c,
    placement: "top",
    strategy: "absolute",
    middleware: [te(E), ne({ padding: E }), oe({ padding: E })],
    whileElementsMounted: ee
  });
  Q(() => {
    if (n || o || !c) return;
    function _(w) {
      const N = s.current;
      N && (w.target instanceof Node && N.contains(w.target) || d(!1));
    }
    return document.addEventListener("pointerdown", _), () => document.removeEventListener("pointerdown", _);
  }, [n, o, c]);
  const [L, C = "center"] = H.split("-"), j = (_) => {
    _.key === "Escape" && (d(!1), s.current?.focus());
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: u.wrapper,
      onMouseEnter: !n && o ? p : void 0,
      onMouseLeave: !n && o ? b : void 0,
      onClick: !n && !o ? () => d((_) => !_) : void 0,
      onFocus: !n && o && !a ? p : void 0,
      onBlur: !n && o && !a ? b : void 0,
      onFocusCapture: !n && o && a ? p : void 0,
      onBlurCapture: !n && o && a ? b : void 0,
      onKeyDown: a ? void 0 : j,
      ref: (_) => {
        s.current = _;
        const w = _?.querySelector("[data-tooltip-anchor]");
        f.setReference(w ?? _);
      },
      children: [
        vt(e.children, c && !a ? i : void 0),
        c && /* @__PURE__ */ g(
          "div",
          {
            id: i,
            ref: f.setFloating,
            style: { ...y, visibility: h ? "visible" : "hidden" },
            className: [
              u.tooltip,
              u.tail,
              h && u.enter,
              e.variant === "centered" && u.centered,
              e.variant === "rich" && u.rich,
              e.variant === "action" && u.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": l ? "polite" : void 0,
            "data-side": L,
            "data-align": C,
            children: [
              e.variant === "centered" && /* @__PURE__ */ t("p", { className: u.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ t("p", { className: u.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ g(V, { children: [
                /* @__PURE__ */ t("p", { className: u.title, children: e.title }),
                e.description && /* @__PURE__ */ t("p", { className: u.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ t("ul", { className: u.bulletList, children: e.bullets.map((_, w) => /* @__PURE__ */ g("li", { className: u.bulletItem, children: [
                  /* @__PURE__ */ t("span", { className: u.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ t("span", { className: u.bulletText, children: _ })
                ] }, w)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function vt(e, i) {
  if (!X(e)) return e;
  const s = e, a = [s.props["aria-describedby"], i].filter(Boolean).join(" ");
  return Y(s, { "aria-describedby": a || void 0 });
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
const Lt = /* @__PURE__ */ B.forwardRef(yt), xt = "_clear_1qww1_3", jt = "_hidden_1qww1_22", Ht = "_wash_1qww1_28", Ct = "_panel_1qww1_33", Nt = "_icon_1qww1_48", $ = {
  clear: xt,
  hidden: jt,
  wash: Ht,
  panel: Ct,
  icon: Nt
};
function kt({
  surface: e = "wash",
  label: i = "Clear",
  hidden: s = !1,
  onClear: a,
  onMouseDown: l,
  onClick: n,
  className: o,
  disabled: r,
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
      disabled: s || r,
      onMouseDown: (c) => {
        c.preventDefault(), l?.(c);
      },
      onClick: (c) => {
        a?.(), n?.(c);
      },
      children: /* @__PURE__ */ t(Lt, { className: $.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const $t = "_field_7hpfw_3", Mt = "_input_7hpfw_28", Tt = "_slot_7hpfw_29", Bt = "_label_7hpfw_30", Et = "_labelled_7hpfw_36", qt = "_sizeMd_7hpfw_40", St = "_sizeLg_7hpfw_45", Rt = "_insetEnd_7hpfw_52", It = "_surfaceWash_7hpfw_64", Ft = "_surfacePanel_7hpfw_68", Vt = "_inputUi_7hpfw_109", Pt = "_inputMono_7hpfw_116", Zt = "_control_7hpfw_156", Dt = "_floating_7hpfw_177", m = {
  field: $t,
  input: Mt,
  slot: Tt,
  label: Bt,
  labelled: Et,
  sizeMd: qt,
  sizeLg: St,
  insetEnd: Rt,
  surfaceWash: It,
  surfacePanel: Ft,
  inputUi: Vt,
  inputMono: Pt,
  control: Zt,
  floating: Dt
}, At = {
  wash: m.surfaceWash,
  panel: m.surfacePanel
}, on = P(function({
  size: i = "md",
  surface: s = "wash",
  valueFont: a = "ui",
  leading: l,
  trailing: n,
  clearable: o = !1,
  clearAriaLabel: r = "Clear",
  onClear: d,
  className: c,
  id: p,
  type: b = "text",
  value: f,
  defaultValue: y,
  label: h,
  onInput: H,
  disabled: L,
  "aria-label": C,
  ...j
}, _) {
  const w = T(), N = p ?? (h ? w : void 0), q = String(f ?? "").length > 0, [U, W] = Z(
    () => String(y ?? "").length > 0
  ), z = f !== void 0 ? q : U, S = /* @__PURE__ */ t(
    "input",
    {
      ...j,
      ref: _,
      id: N,
      type: b,
      value: f,
      defaultValue: y,
      disabled: L,
      "aria-label": h ? void 0 : C,
      onInput: (R) => {
        f === void 0 && W(R.currentTarget.value.length > 0), H?.(R);
      },
      className: [m.input, a === "mono" ? m.inputMono : m.inputUi].join(" ")
    }
  );
  return /* @__PURE__ */ g(
    "span",
    {
      className: [
        m.field,
        i === "lg" ? m.sizeLg : m.sizeMd,
        At[s],
        h ? m.labelled : "",
        h && z ? m.floating : "",
        o && !L || n ? m.insetEnd : "",
        c
      ].filter(Boolean).join(" "),
      children: [
        l ? /* @__PURE__ */ t("span", { className: m.slot, "aria-hidden": !0, children: l }) : null,
        h ? /* @__PURE__ */ g("span", { className: m.control, children: [
          S,
          /* @__PURE__ */ t("label", { className: m.label, htmlFor: N, children: h })
        ] }) : S,
        o && !L ? /* @__PURE__ */ t(kt, { surface: s, label: r, hidden: !q, onClear: d }) : null,
        n ? /* @__PURE__ */ t("span", { className: m.slot, "aria-hidden": !0, children: n }) : null
      ]
    }
  );
}), Ut = "_root_xe7xs_3", Wt = "_input_xe7xs_10", zt = "_surfaceWash_xe7xs_27", Ot = "_surfacePanel_xe7xs_31", Kt = "_count_xe7xs_69", M = {
  root: Ut,
  input: Wt,
  surfaceWash: zt,
  surfacePanel: Ot,
  count: Kt
};
function sn({
  surface: e = "wash",
  showCount: i = !1,
  className: s,
  id: a,
  maxLength: l,
  value: n,
  "aria-describedby": o,
  ...r
}) {
  const d = T(), c = a ?? d, p = T(), b = String(n ?? "").length, f = i && l != null, y = [o, f ? p : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ g("div", { className: [M.root, s].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t(
      "textarea",
      {
        ...r,
        id: c,
        value: n,
        maxLength: l,
        "aria-describedby": y,
        className: [M.input, e === "panel" ? M.surfacePanel : M.surfaceWash].join(" ")
      }
    ),
    f ? /* @__PURE__ */ g("p", { id: p, className: M.count, children: [
      b,
      "/",
      l
    ] }) : null
  ] });
}
export {
  tn as ArmadaLogo,
  Yt as Button,
  kt as ClearButton,
  Jt as IconButton,
  D as Spinner,
  en as Text,
  sn as TextArea,
  on as TextField,
  nn as Tooltip
};
