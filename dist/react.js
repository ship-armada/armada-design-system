import { jsx as t, jsxs as g, Fragment as z } from "react/jsx-runtime";
import * as R from "react";
import { useMemo as V, forwardRef as S, useId as B, useSyncExternalStore as q, useRef as Z, useState as D, useEffect as A, isValidElement as U, cloneElement as O } from "react";
import { useFloating as P, autoUpdate as K, offset as W, flip as G, shift as Q } from "@floating-ui/react";
const X = "_spinner_1ijdj_3", Y = "_ring_1ijdj_10", J = "_md_1ijdj_14", ee = "_sm_1ijdj_24", te = "_lavender_1ijdj_34", ne = "_current_1ijdj_38", oe = "_tick_1ijdj_42", se = "_tickSweep_1ijdj_1", w = {
  spinner: X,
  ring: Y,
  md: J,
  sm: ee,
  lavender: te,
  current: ne,
  tick: oe,
  tickSweep: se,
  static: "_static_1ijdj_92"
}, re = { sm: 12, md: 24 };
function E({ size: e = "md", tone: r = "lavender", variant: i = "sweep" }) {
  const s = re[e], c = V(() => Array.from({ length: s }, (o, a) => a), [s]), n = [w.spinner, w[e], w[r], i === "static" ? w.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "span",
    {
      className: n,
      style: { "--tick-count": s },
      "aria-hidden": "true",
      children: /* @__PURE__ */ t("span", { className: w.ring, children: c.map((o) => /* @__PURE__ */ t("span", { className: w.tick, style: { "--i": o } }, o)) })
    }
  );
}
const ie = "_btn_1gxj9_4", ae = "_sm_1gxj9_28", ce = "_md_1gxj9_35", le = "_lg_1gxj9_42", de = "_leading_1gxj9_49", _e = "_trailing_1gxj9_52", ue = "_icon_1gxj9_56", me = "_primary_1gxj9_80", fe = "_hero_1gxj9_85", pe = "_secondary_1gxj9_95", ge = "_panel_1gxj9_100", he = "_ghost_1gxj9_105", be = "_loading_1gxj9_110", ve = "_notReady_1gxj9_115", ye = "_disabled_1gxj9_120", p = {
  btn: ie,
  sm: ae,
  md: ce,
  lg: le,
  leading: de,
  trailing: _e,
  icon: ue,
  primary: me,
  hero: fe,
  secondary: pe,
  panel: ge,
  ghost: he,
  loading: be,
  notReady: ve,
  disabled: ye
};
function It({
  variant: e = "primary",
  size: r = "md",
  surface: i = "wash",
  label: s,
  leadingIcon: c,
  trailingIcon: n,
  loading: o = !1,
  disabled: a = !1,
  notReady: l = !1,
  onNotReadyClick: d,
  href: h,
  target: v,
  rel: y,
  onClick: C,
  type: H = "button",
  className: f
}) {
  const j = n != null || o, x = l && !a, k = [
    p.btn,
    p[e],
    p[r],
    i === "panel" && p.panel,
    c != null && p.leading,
    j && p.trailing,
    o && p.loading,
    a && p.disabled,
    x && !o && p.notReady,
    f ?? ""
  ].filter(Boolean).join(" "), _ = (N) => {
    if (o || a) {
      N.preventDefault();
      return;
    }
    if (l) {
      N.preventDefault(), d?.();
      return;
    }
    C?.();
  }, L = /* @__PURE__ */ g(z, { children: [
    c != null ? /* @__PURE__ */ t("span", { className: p.icon, "aria-hidden": "true", children: c }) : null,
    /* @__PURE__ */ t("span", { children: s }),
    j ? /* @__PURE__ */ t("span", { className: p.icon, "aria-hidden": "true", children: o ? /* @__PURE__ */ t(E, { size: "sm", tone: "current" }) : n }) : null
  ] });
  return h !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: k,
      href: a ? void 0 : h,
      target: v,
      rel: y,
      "aria-disabled": a || x ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      tabIndex: a ? -1 : void 0,
      onClick: _,
      children: L
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: H,
      className: k,
      disabled: a,
      "aria-disabled": x ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      onClick: _,
      children: L
    }
  );
}
const Le = "_button_2bqdl_4", He = "_circle_2bqdl_22", je = "_sm_2bqdl_36", Ce = "_md_2bqdl_52", ke = "_lg_2bqdl_57", xe = "_icon_2bqdl_62", we = "_label_2bqdl_87", Ne = "_primary_2bqdl_91", Me = "_hero_2bqdl_96", Re = "_secondary_2bqdl_106", $e = "_panel_2bqdl_111", Be = "_ghost_2bqdl_116", Fe = "_loading_2bqdl_121", Te = "_notReady_2bqdl_126", ze = "_disabled_2bqdl_131", b = {
  button: Le,
  circle: He,
  sm: je,
  md: Ce,
  lg: ke,
  icon: xe,
  label: we,
  primary: Ne,
  hero: Me,
  secondary: Re,
  panel: $e,
  ghost: Be,
  loading: Fe,
  notReady: Te,
  disabled: ze
}, Vt = S(function({
  variant: r = "primary",
  size: i = "md",
  surface: s = "wash",
  icon: c,
  label: n,
  "aria-label": o,
  loading: a = !1,
  disabled: l = !1,
  notReady: d = !1,
  onNotReadyClick: h,
  onClick: v,
  type: y = "button",
  className: C
}, H) {
  const f = d && !l, j = [
    b.button,
    b[r],
    b[i],
    s === "panel" && b.panel,
    a && b.loading,
    l && b.disabled,
    f && !a && b.notReady,
    C ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: H,
      type: y,
      className: j,
      onClick: (k) => {
        if (a || l) {
          k.preventDefault();
          return;
        }
        if (d) {
          k.preventDefault(), h?.();
          return;
        }
        v?.();
      },
      disabled: l,
      "aria-label": o,
      "aria-disabled": f ? !0 : void 0,
      "aria-busy": a ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: b.circle, children: /* @__PURE__ */ t("span", { className: b.icon, "aria-hidden": "true", children: a ? /* @__PURE__ */ t(E, { size: "sm", tone: "current" }) : c }) }),
        n !== void 0 ? /* @__PURE__ */ t("span", { className: `${b.label} armada-text-ui-label-md`, children: n }) : null
      ]
    }
  );
});
function Se(e) {
  return `armada-text-${e}`;
}
const Ee = "_root_14vmn_3", Ie = "_primary_14vmn_7", Ve = "_secondary_14vmn_11", qe = "_muted_14vmn_15", F = {
  root: Ee,
  primary: Ie,
  secondary: Ve,
  muted: qe
};
function qt({
  variant: e,
  as: r = "p",
  tone: i = "primary",
  className: s,
  ...c
}) {
  const n = [Se(e), F.root, F[i], s].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(r, { className: n, ...c });
}
const Ze = "_gem_11k5t_3", De = "_deep_11k5t_10", Ae = "_current_11k5t_17", Ue = "_auto_11k5t_24", Oe = "_wordmark_11k5t_31", T = {
  gem: Ze,
  deep: De,
  current: Ae,
  auto: Ue,
  wordmark: Oe
}, Pe = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Ke = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function Zt({
  variant: e = "full",
  tone: r = "auto",
  size: i = 32,
  className: s,
  decorative: c = !1
}) {
  const n = `${B().replace(/:/g, "")}-sunrise`, o = `url(#${n})`, a = [T[r], s].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "svg",
    {
      className: a,
      width: e === "mark" ? i : 132,
      height: e === "mark" ? i : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...c ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Pe.map((d) => /* @__PURE__ */ t("path", { d, fill: o }, d)),
        e === "full" ? /* @__PURE__ */ t("path", { d: Ke, className: T.wordmark }) : null,
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ g("linearGradient", { id: n, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ t("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ t("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ t("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const I = "(hover: hover) and (pointer: fine)";
function We(e) {
  const r = window.matchMedia(I);
  return r.addEventListener("change", e), () => r.removeEventListener("change", e);
}
function Ge() {
  return window.matchMedia(I).matches;
}
function Qe() {
  return !0;
}
function Xe() {
  return q(We, Ge, Qe);
}
const Ye = "_wrapper_g3fmr_4", Je = "_tooltip_g3fmr_10", et = "_enter_g3fmr_30", tt = "_centered_g3fmr_47", nt = "_centeredText_g3fmr_58", ot = "_rich_g3fmr_69", st = "_title_g3fmr_77", rt = "_description_g3fmr_85", it = "_bulletList_g3fmr_94", at = "_bulletItem_g3fmr_103", ct = "_bulletDot_g3fmr_109", lt = "_bulletText_g3fmr_118", dt = "_action_g3fmr_126", _t = "_actionText_g3fmr_142", ut = "_tail_g3fmr_154", u = {
  wrapper: Ye,
  tooltip: Je,
  enter: et,
  centered: tt,
  centeredText: nt,
  rich: ot,
  title: st,
  description: rt,
  bulletList: it,
  bulletItem: at,
  bulletDot: ct,
  bulletText: lt,
  action: dt,
  actionText: _t,
  tail: ut
}, $ = 8;
function Dt(e) {
  const r = B(), i = Z(null), s = e.variant === "action", c = e.variant === "centered" && e.announce, n = e.open !== void 0, o = Xe(), [a, l] = D(!1), d = n ? !!e.open : a, h = () => l(!0), v = () => l(!1), { refs: y, floatingStyles: C, isPositioned: H, placement: f } = P({
    open: d,
    placement: "top",
    strategy: "absolute",
    middleware: [W($), G({ padding: $ }), Q({ padding: $ })],
    whileElementsMounted: K
  });
  A(() => {
    if (n || o || !d) return;
    function _(L) {
      const N = i.current;
      N && (L.target instanceof Node && N.contains(L.target) || l(!1));
    }
    return document.addEventListener("pointerdown", _), () => document.removeEventListener("pointerdown", _);
  }, [n, o, d]);
  const [j, x = "center"] = f.split("-"), k = (_) => {
    _.key === "Escape" && (l(!1), i.current?.focus());
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: u.wrapper,
      onMouseEnter: !n && o ? h : void 0,
      onMouseLeave: !n && o ? v : void 0,
      onClick: !n && !o ? () => l((_) => !_) : void 0,
      onFocus: !n && o && !s ? h : void 0,
      onBlur: !n && o && !s ? v : void 0,
      onFocusCapture: !n && o && s ? h : void 0,
      onBlurCapture: !n && o && s ? v : void 0,
      onKeyDown: s ? void 0 : k,
      ref: (_) => {
        i.current = _;
        const L = _?.querySelector("[data-tooltip-anchor]");
        y.setReference(L ?? _);
      },
      children: [
        mt(e.children, d && !s ? r : void 0),
        d && /* @__PURE__ */ g(
          "div",
          {
            id: r,
            ref: y.setFloating,
            style: { ...C, visibility: H ? "visible" : "hidden" },
            className: [
              u.tooltip,
              u.tail,
              H && u.enter,
              e.variant === "centered" && u.centered,
              e.variant === "rich" && u.rich,
              e.variant === "action" && u.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": c ? "polite" : void 0,
            "data-side": j,
            "data-align": x,
            children: [
              e.variant === "centered" && /* @__PURE__ */ t("p", { className: u.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ t("p", { className: u.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ g(z, { children: [
                /* @__PURE__ */ t("p", { className: u.title, children: e.title }),
                e.description && /* @__PURE__ */ t("p", { className: u.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ t("ul", { className: u.bulletList, children: e.bullets.map((_, L) => /* @__PURE__ */ g("li", { className: u.bulletItem, children: [
                  /* @__PURE__ */ t("span", { className: u.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ t("span", { className: u.bulletText, children: _ })
                ] }, L)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function mt(e, r) {
  if (!U(e)) return e;
  const i = e, s = [i.props["aria-describedby"], r].filter(Boolean).join(" ");
  return O(i, { "aria-describedby": s || void 0 });
}
function ft({
  title: e,
  titleId: r,
  ...i
}, s) {
  return /* @__PURE__ */ R.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: s,
    "aria-labelledby": r
  }, i), e ? /* @__PURE__ */ R.createElement("title", {
    id: r
  }, e) : null, /* @__PURE__ */ R.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const pt = /* @__PURE__ */ R.forwardRef(ft), gt = "_field_139zg_3", ht = "_sizeMd_139zg_19", bt = "_sizeLg_139zg_25", vt = "_surfaceFrost_139zg_31", yt = "_surfaceRaised_139zg_35", Lt = "_surfaceFrostRaised_139zg_39", Ht = "_slot_139zg_43", jt = "_input_139zg_55", Ct = "_inputUi_139zg_80", kt = "_inputMono_139zg_87", xt = "_clearButtonHidden_139zg_108", wt = "_clearButton_139zg_108", Nt = "_clearIcon_139zg_144", m = {
  field: gt,
  sizeMd: ht,
  sizeLg: bt,
  surfaceFrost: vt,
  surfaceRaised: yt,
  surfaceFrostRaised: Lt,
  slot: Ht,
  input: jt,
  inputUi: Ct,
  inputMono: kt,
  clearButtonHidden: xt,
  clearButton: wt,
  clearIcon: Nt
}, Mt = {
  frost: m.surfaceFrost,
  raised: m.surfaceRaised,
  frostRaised: m.surfaceFrostRaised
}, At = S(function({
  size: r = "md",
  surface: i = "raised",
  valueFont: s = "ui",
  leading: c,
  trailing: n,
  clearable: o = !1,
  clearAriaLabel: a = "Clear",
  onClear: l,
  className: d,
  id: h,
  type: v = "text",
  value: y,
  ...C
}, H) {
  const f = String(y ?? "").length > 0;
  return /* @__PURE__ */ g(
    "span",
    {
      className: [
        m.field,
        r === "lg" ? m.sizeLg : m.sizeMd,
        Mt[i],
        d
      ].filter(Boolean).join(" "),
      children: [
        c ? /* @__PURE__ */ t("span", { className: m.slot, "aria-hidden": !0, children: c }) : null,
        /* @__PURE__ */ t(
          "input",
          {
            ...C,
            ref: H,
            id: h,
            type: v,
            value: y,
            className: [m.input, s === "mono" ? m.inputMono : m.inputUi].join(" ")
          }
        ),
        o ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: [m.clearButton, f ? "" : m.clearButtonHidden].filter(Boolean).join(" "),
            "aria-label": a,
            "aria-hidden": !f,
            tabIndex: f ? 0 : -1,
            disabled: !f,
            onMouseDown: (j) => j.preventDefault(),
            onClick: () => l?.(),
            children: /* @__PURE__ */ t(pt, { className: m.clearIcon, strokeWidth: 2, "aria-hidden": !0 })
          }
        ) : null,
        n ? /* @__PURE__ */ t("span", { className: m.slot, "aria-hidden": !0, children: n }) : null
      ]
    }
  );
}), Rt = "_root_1ckkl_3", $t = "_input_1ckkl_10", Bt = "_surfaceFrostRaised_1ckkl_27", Ft = "_surfaceHover_1ckkl_31", Tt = "_count_1ckkl_48", M = {
  root: Rt,
  input: $t,
  surfaceFrostRaised: Bt,
  surfaceHover: Ft,
  count: Tt
};
function Ut({
  surface: e = "frostRaised",
  showCount: r = !1,
  className: i,
  id: s,
  maxLength: c,
  value: n,
  ...o
}) {
  const a = B(), l = s ?? a, d = String(n ?? "").length;
  return /* @__PURE__ */ g("div", { className: [M.root, i].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ t(
      "textarea",
      {
        ...o,
        id: l,
        value: n,
        maxLength: c,
        className: [
          M.input,
          e === "hover" ? M.surfaceHover : M.surfaceFrostRaised
        ].join(" ")
      }
    ),
    r && c != null ? /* @__PURE__ */ g("p", { className: M.count, children: [
      d,
      "/",
      c
    ] }) : null
  ] });
}
export {
  Zt as ArmadaLogo,
  It as Button,
  Vt as IconButton,
  E as Spinner,
  qt as Text,
  Ut as TextArea,
  At as TextField,
  Dt as Tooltip
};
