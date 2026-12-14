import { jsx as t, jsxs as f, Fragment as E } from "react/jsx-runtime";
import * as R from "react";
import { useMemo as D, forwardRef as F, useId as q, useSyncExternalStore as I, useRef as A, useState as P, useEffect as U, isValidElement as z, cloneElement as O } from "react";
import { useFloating as W, autoUpdate as K, offset as G, flip as Q, shift as X } from "@floating-ui/react";
const Y = "_spinner_1ijdj_3", J = "_ring_1ijdj_10", ee = "_md_1ijdj_14", te = "_sm_1ijdj_24", ne = "_lavender_1ijdj_34", oe = "_current_1ijdj_38", se = "_tick_1ijdj_42", re = "_tickSweep_1ijdj_1", x = {
  spinner: Y,
  ring: J,
  md: ee,
  sm: te,
  lavender: ne,
  current: oe,
  tick: se,
  tickSweep: re,
  static: "_static_1ijdj_92"
}, ae = { sm: 12, md: 24 };
function V({ size: e = "md", tone: a = "lavender", variant: s = "sweep" }) {
  const r = ae[e], c = D(() => Array.from({ length: r }, (o, i) => i), [r]), n = [x.spinner, x[e], x[a], s === "static" ? x.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "span",
    {
      className: n,
      style: { "--tick-count": r },
      "aria-hidden": "true",
      children: /* @__PURE__ */ t("span", { className: x.ring, children: c.map((o) => /* @__PURE__ */ t("span", { className: x.tick, style: { "--i": o } }, o)) })
    }
  );
}
const ie = "_btn_1gxj9_4", ce = "_sm_1gxj9_28", le = "_md_1gxj9_35", de = "_lg_1gxj9_42", _e = "_leading_1gxj9_49", ue = "_trailing_1gxj9_52", me = "_icon_1gxj9_56", fe = "_primary_1gxj9_80", pe = "_hero_1gxj9_85", he = "_secondary_1gxj9_95", ge = "_panel_1gxj9_100", be = "_ghost_1gxj9_105", ve = "_loading_1gxj9_110", ye = "_notReady_1gxj9_115", Le = "_disabled_1gxj9_120", m = {
  btn: ie,
  sm: ce,
  md: le,
  lg: de,
  leading: _e,
  trailing: ue,
  icon: me,
  primary: fe,
  hero: pe,
  secondary: he,
  panel: ge,
  ghost: be,
  loading: ve,
  notReady: ye,
  disabled: Le
};
function It({
  variant: e = "primary",
  size: a = "md",
  surface: s = "wash",
  label: r,
  leadingIcon: c,
  trailingIcon: n,
  loading: o = !1,
  disabled: i = !1,
  notReady: d = !1,
  onNotReadyClick: l,
  href: p,
  target: b,
  rel: v,
  onClick: j,
  type: L = "button",
  className: w
}) {
  const C = n != null || o, k = d && !i, H = [
    m.btn,
    m[e],
    m[a],
    s === "panel" && m.panel,
    c != null && m.leading,
    C && m.trailing,
    o && m.loading,
    i && m.disabled,
    k && !o && m.notReady,
    w ?? ""
  ].filter(Boolean).join(" "), _ = (N) => {
    if (o || i) {
      N.preventDefault();
      return;
    }
    if (d) {
      N.preventDefault(), l?.();
      return;
    }
    j?.();
  }, y = /* @__PURE__ */ f(E, { children: [
    c != null ? /* @__PURE__ */ t("span", { className: m.icon, "aria-hidden": "true", children: c }) : null,
    /* @__PURE__ */ t("span", { children: r }),
    C ? /* @__PURE__ */ t("span", { className: m.icon, "aria-hidden": "true", children: o ? /* @__PURE__ */ t(V, { size: "sm", tone: "current" }) : n }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: H,
      href: i ? void 0 : p,
      target: b,
      rel: v,
      "aria-disabled": i || k ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      tabIndex: i ? -1 : void 0,
      onClick: _,
      children: y
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: L,
      className: H,
      disabled: i,
      "aria-disabled": k ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      onClick: _,
      children: y
    }
  );
}
const we = "_button_2bqdl_4", je = "_circle_2bqdl_22", He = "_sm_2bqdl_36", Ce = "_md_2bqdl_52", ke = "_lg_2bqdl_57", xe = "_icon_2bqdl_62", Ne = "_label_2bqdl_87", Me = "_primary_2bqdl_91", $e = "_hero_2bqdl_96", Re = "_secondary_2bqdl_106", Te = "_panel_2bqdl_111", qe = "_ghost_2bqdl_116", Be = "_loading_2bqdl_121", Se = "_notReady_2bqdl_126", Ee = "_disabled_2bqdl_131", h = {
  button: we,
  circle: je,
  sm: He,
  md: Ce,
  lg: ke,
  icon: xe,
  label: Ne,
  primary: Me,
  hero: $e,
  secondary: Re,
  panel: Te,
  ghost: qe,
  loading: Be,
  notReady: Se,
  disabled: Ee
}, At = F(function({
  variant: a = "primary",
  size: s = "md",
  surface: r = "wash",
  icon: c,
  label: n,
  "aria-label": o,
  loading: i = !1,
  disabled: d = !1,
  notReady: l = !1,
  onNotReadyClick: p,
  onClick: b,
  type: v = "button",
  className: j
}, L) {
  const w = l && !d, C = [
    h.button,
    h[a],
    h[s],
    r === "panel" && h.panel,
    i && h.loading,
    d && h.disabled,
    w && !i && h.notReady,
    j ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ f(
    "button",
    {
      ref: L,
      type: v,
      className: C,
      onClick: (H) => {
        if (i || d) {
          H.preventDefault();
          return;
        }
        if (l) {
          H.preventDefault(), p?.();
          return;
        }
        b?.();
      },
      disabled: d,
      "aria-label": o,
      "aria-disabled": w ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: h.circle, children: /* @__PURE__ */ t("span", { className: h.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ t(V, { size: "sm", tone: "current" }) : c }) }),
        n !== void 0 ? /* @__PURE__ */ t("span", { className: `${h.label} armada-text-ui-label-md`, children: n }) : null
      ]
    }
  );
});
function Fe(e) {
  return `armada-text-${e}`;
}
const Ve = "_root_14vmn_3", Ze = "_primary_14vmn_7", De = "_secondary_14vmn_11", Ie = "_muted_14vmn_15", B = {
  root: Ve,
  primary: Ze,
  secondary: De,
  muted: Ie
};
function Pt({
  variant: e,
  as: a = "p",
  tone: s = "primary",
  className: r,
  ...c
}) {
  const n = [Fe(e), B.root, B[s], r].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(a, { className: n, ...c });
}
const Ae = "_gem_11k5t_3", Pe = "_deep_11k5t_10", Ue = "_current_11k5t_17", ze = "_auto_11k5t_24", Oe = "_wordmark_11k5t_31", S = {
  gem: Ae,
  deep: Pe,
  current: Ue,
  auto: ze,
  wordmark: Oe
}, We = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ke = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Ut({
  variant: e = "full",
  tone: a = "auto",
  size: s = 32,
  className: r,
  decorative: c = !1
}) {
  const n = `${q().replace(/:/g, "")}-sunrise`, o = `url(#${n})`, i = [S[a], r].filter(Boolean).join(" ");
  return /* @__PURE__ */ f(
    "svg",
    {
      className: i,
      width: e === "mark" ? s : 132,
      height: e === "mark" ? s : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...c ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        We.map((l) => /* @__PURE__ */ t("path", { d: l, fill: o }, l)),
        e === "full" ? /* @__PURE__ */ t("path", { d: Ke, className: S.wordmark }) : null,
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ f("linearGradient", { id: n, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ t("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ t("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ t("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const Z = "(hover: hover) and (pointer: fine)";
function Ge(e) {
  const a = window.matchMedia(Z);
  return a.addEventListener("change", e), () => a.removeEventListener("change", e);
}
function Qe() {
  return window.matchMedia(Z).matches;
}
function Xe() {
  return !0;
}
function Ye() {
  return I(Ge, Qe, Xe);
}
const Je = "_wrapper_g3fmr_4", et = "_tooltip_g3fmr_10", tt = "_enter_g3fmr_30", nt = "_centered_g3fmr_47", ot = "_centeredText_g3fmr_58", st = "_rich_g3fmr_69", rt = "_title_g3fmr_77", at = "_description_g3fmr_85", it = "_bulletList_g3fmr_94", ct = "_bulletItem_g3fmr_103", lt = "_bulletDot_g3fmr_109", dt = "_bulletText_g3fmr_118", _t = "_action_g3fmr_126", ut = "_actionText_g3fmr_142", mt = "_tail_g3fmr_154", u = {
  wrapper: Je,
  tooltip: et,
  enter: tt,
  centered: nt,
  centeredText: ot,
  rich: st,
  title: rt,
  description: at,
  bulletList: it,
  bulletItem: ct,
  bulletDot: lt,
  bulletText: dt,
  action: _t,
  actionText: ut,
  tail: mt
}, T = 8;
function zt(e) {
  const a = q(), s = A(null), r = e.variant === "action", c = e.variant === "centered" && e.announce, n = e.open !== void 0, o = Ye(), [i, d] = P(!1), l = n ? !!e.open : i, p = () => d(!0), b = () => d(!1), { refs: v, floatingStyles: j, isPositioned: L, placement: w } = W({
    open: l,
    placement: "top",
    strategy: "absolute",
    middleware: [G(T), Q({ padding: T }), X({ padding: T })],
    whileElementsMounted: K
  });
  U(() => {
    if (n || o || !l) return;
    function _(y) {
      const N = s.current;
      N && (y.target instanceof Node && N.contains(y.target) || d(!1));
    }
    return document.addEventListener("pointerdown", _), () => document.removeEventListener("pointerdown", _);
  }, [n, o, l]);
  const [C, k = "center"] = w.split("-"), H = (_) => {
    _.key === "Escape" && (d(!1), s.current?.focus());
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: u.wrapper,
      onMouseEnter: !n && o ? p : void 0,
      onMouseLeave: !n && o ? b : void 0,
      onClick: !n && !o ? () => d((_) => !_) : void 0,
      onFocus: !n && o && !r ? p : void 0,
      onBlur: !n && o && !r ? b : void 0,
      onFocusCapture: !n && o && r ? p : void 0,
      onBlurCapture: !n && o && r ? b : void 0,
      onKeyDown: r ? void 0 : H,
      ref: (_) => {
        s.current = _;
        const y = _?.querySelector("[data-tooltip-anchor]");
        v.setReference(y ?? _);
      },
      children: [
        ft(e.children, l && !r ? a : void 0),
        l && /* @__PURE__ */ f(
          "div",
          {
            id: a,
            ref: v.setFloating,
            style: { ...j, visibility: L ? "visible" : "hidden" },
            className: [
              u.tooltip,
              u.tail,
              L && u.enter,
              e.variant === "centered" && u.centered,
              e.variant === "rich" && u.rich,
              e.variant === "action" && u.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": c ? "polite" : void 0,
            "data-side": C,
            "data-align": k,
            children: [
              e.variant === "centered" && /* @__PURE__ */ t("p", { className: u.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ t("p", { className: u.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ f(E, { children: [
                /* @__PURE__ */ t("p", { className: u.title, children: e.title }),
                e.description && /* @__PURE__ */ t("p", { className: u.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ t("ul", { className: u.bulletList, children: e.bullets.map((_, y) => /* @__PURE__ */ f("li", { className: u.bulletItem, children: [
                  /* @__PURE__ */ t("span", { className: u.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ t("span", { className: u.bulletText, children: _ })
                ] }, y)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function ft(e, a) {
  if (!z(e)) return e;
  const s = e, r = [s.props["aria-describedby"], a].filter(Boolean).join(" ");
  return O(s, { "aria-describedby": r || void 0 });
}
function pt({
  title: e,
  titleId: a,
  ...s
}, r) {
  return /* @__PURE__ */ R.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": a
  }, s), e ? /* @__PURE__ */ R.createElement("title", {
    id: a
  }, e) : null, /* @__PURE__ */ R.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ht = /* @__PURE__ */ R.forwardRef(pt), gt = "_clear_1qww1_3", bt = "_hidden_1qww1_22", vt = "_wash_1qww1_28", yt = "_panel_1qww1_33", Lt = "_icon_1qww1_48", M = {
  clear: gt,
  hidden: bt,
  wash: vt,
  panel: yt,
  icon: Lt
};
function wt({
  surface: e = "wash",
  label: a = "Clear",
  hidden: s = !1,
  onClear: r,
  onMouseDown: c,
  onClick: n,
  className: o,
  disabled: i,
  ...d
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      ...d,
      type: "button",
      className: [
        M.clear,
        e === "panel" ? M.panel : M.wash,
        s ? M.hidden : "",
        o
      ].filter(Boolean).join(" "),
      "aria-label": a,
      "aria-hidden": s || void 0,
      tabIndex: s ? -1 : 0,
      disabled: s || i,
      onMouseDown: (l) => {
        l.preventDefault(), c?.(l);
      },
      onClick: (l) => {
        r?.(), n?.(l);
      },
      children: /* @__PURE__ */ t(ht, { className: M.icon, strokeWidth: 2, "aria-hidden": !0 })
    }
  );
}
const jt = "_field_f8j2r_3", Ht = "_sizeMd_f8j2r_19", Ct = "_sizeLg_f8j2r_24", kt = "_surfaceWash_f8j2r_29", xt = "_surfacePanel_f8j2r_33", Nt = "_slot_f8j2r_37", Mt = "_input_f8j2r_49", $t = "_inputUi_f8j2r_74", Rt = "_inputMono_f8j2r_81", g = {
  field: jt,
  sizeMd: Ht,
  sizeLg: Ct,
  surfaceWash: kt,
  surfacePanel: xt,
  slot: Nt,
  input: Mt,
  inputUi: $t,
  inputMono: Rt
}, Tt = {
  wash: g.surfaceWash,
  panel: g.surfacePanel
}, Ot = F(function({
  size: a = "md",
  surface: s = "wash",
  valueFont: r = "ui",
  leading: c,
  trailing: n,
  clearable: o = !1,
  clearAriaLabel: i = "Clear",
  onClear: d,
  className: l,
  id: p,
  type: b = "text",
  value: v,
  ...j
}, L) {
  const w = String(v ?? "").length > 0;
  return /* @__PURE__ */ f(
    "span",
    {
      className: [
        g.field,
        a === "lg" ? g.sizeLg : g.sizeMd,
        Tt[s],
        l
      ].filter(Boolean).join(" "),
      children: [
        c ? /* @__PURE__ */ t("span", { className: g.slot, "aria-hidden": !0, children: c }) : null,
        /* @__PURE__ */ t(
          "input",
          {
            ...j,
            ref: L,
            id: p,
            type: b,
            value: v,
            className: [g.input, r === "mono" ? g.inputMono : g.inputUi].join(" ")
          }
        ),
        o ? /* @__PURE__ */ t(wt, { surface: s, label: i, hidden: !w, onClear: d }) : null,
        n ? /* @__PURE__ */ t("span", { className: g.slot, "aria-hidden": !0, children: n }) : null
      ]
    }
  );
}), qt = "_root_1ckkl_3", Bt = "_input_1ckkl_10", St = "_surfaceFrostRaised_1ckkl_27", Et = "_surfaceHover_1ckkl_31", Ft = "_count_1ckkl_48", $ = {
  root: qt,
  input: Bt,
  surfaceFrostRaised: St,
  surfaceHover: Et,
  count: Ft
};
function Wt({
  surface: e = "frostRaised",
  showCount: a = !1,
  className: s,
  id: r,
  maxLength: c,
  value: n,
  ...o
}) {
  const i = q(), d = r ?? i, l = String(n ?? "").length;
  return /* @__PURE__ */ f("div", { className: [$.root, s].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t(
      "textarea",
      {
        ...o,
        id: d,
        value: n,
        maxLength: c,
        className: [
          $.input,
          e === "hover" ? $.surfaceHover : $.surfaceFrostRaised
        ].join(" ")
      }
    ),
    a && c != null ? /* @__PURE__ */ f("p", { className: $.count, children: [
      l,
      "/",
      c
    ] }) : null
  ] });
}
export {
  Ut as ArmadaLogo,
  It as Button,
  wt as ClearButton,
  At as IconButton,
  V as Spinner,
  Pt as Text,
  Wt as TextArea,
  Ot as TextField,
  zt as Tooltip
};
