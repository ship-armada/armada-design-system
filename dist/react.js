import { jsx as t, jsxs as h, Fragment as T } from "react/jsx-runtime";
import { useMemo as R, forwardRef as Z, useId as q, useSyncExternalStore as E, useRef as S, useState as D, useEffect as I, isValidElement as F, cloneElement as A } from "react";
import { useFloating as P, autoUpdate as O, offset as K, flip as U, shift as G } from "@floating-ui/react";
const Q = "_spinner_1ijdj_3", W = "_ring_1ijdj_10", X = "_md_1ijdj_14", Y = "_sm_1ijdj_24", z = "_lavender_1ijdj_34", J = "_current_1ijdj_38", ee = "_tick_1ijdj_42", te = "_tickSweep_1ijdj_1", x = {
  spinner: Q,
  ring: W,
  md: X,
  sm: Y,
  lavender: z,
  current: J,
  tick: ee,
  tickSweep: te,
  static: "_static_1ijdj_92"
}, ne = { sm: 12, md: 24 };
function B({ size: e = "md", tone: s = "lavender", variant: a = "sweep" }) {
  const r = ne[e], _ = R(() => Array.from({ length: r }, (n, i) => i), [r]), o = [x.spinner, x[e], x[s], a === "static" ? x.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "span",
    {
      className: o,
      style: { "--tick-count": r },
      "aria-hidden": "true",
      children: /* @__PURE__ */ t("span", { className: x.ring, children: _.map((n) => /* @__PURE__ */ t("span", { className: x.tick, style: { "--i": n } }, n)) })
    }
  );
}
const oe = "_btn_1gxj9_4", re = "_sm_1gxj9_28", ie = "_md_1gxj9_35", se = "_lg_1gxj9_42", ae = "_leading_1gxj9_49", ce = "_trailing_1gxj9_52", le = "_icon_1gxj9_56", de = "_primary_1gxj9_80", _e = "_hero_1gxj9_85", ue = "_secondary_1gxj9_95", me = "_panel_1gxj9_100", fe = "_ghost_1gxj9_105", ge = "_loading_1gxj9_110", pe = "_notReady_1gxj9_115", he = "_disabled_1gxj9_120", m = {
  btn: oe,
  sm: re,
  md: ie,
  lg: se,
  leading: ae,
  trailing: ce,
  icon: le,
  primary: de,
  hero: _e,
  secondary: ue,
  panel: me,
  ghost: fe,
  loading: ge,
  notReady: pe,
  disabled: he
};
function ft({
  variant: e = "primary",
  size: s = "md",
  surface: a = "wash",
  label: r,
  leadingIcon: _,
  trailingIcon: o,
  loading: n = !1,
  disabled: i = !1,
  notReady: d = !1,
  onNotReadyClick: u,
  href: p,
  target: b,
  rel: y,
  onClick: w,
  type: L = "button",
  className: H
}) {
  const j = o != null || n, C = d && !i, v = [
    m.btn,
    m[e],
    m[s],
    a === "panel" && m.panel,
    _ != null && m.leading,
    j && m.trailing,
    n && m.loading,
    i && m.disabled,
    C && !n && m.notReady,
    H ?? ""
  ].filter(Boolean).join(" "), c = (k) => {
    if (n || i) {
      k.preventDefault();
      return;
    }
    if (d) {
      k.preventDefault(), u?.();
      return;
    }
    w?.();
  }, g = /* @__PURE__ */ h(T, { children: [
    _ != null ? /* @__PURE__ */ t("span", { className: m.icon, "aria-hidden": "true", children: _ }) : null,
    /* @__PURE__ */ t("span", { children: r }),
    j ? /* @__PURE__ */ t("span", { className: m.icon, "aria-hidden": "true", children: n ? /* @__PURE__ */ t(B, { size: "sm", tone: "current" }) : o }) : null
  ] });
  return p !== void 0 ? /* @__PURE__ */ t(
    "a",
    {
      className: v,
      href: i ? void 0 : p,
      target: b,
      rel: y,
      "aria-disabled": i || C ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      tabIndex: i ? -1 : void 0,
      onClick: c,
      children: g
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      type: L,
      className: v,
      disabled: i,
      "aria-disabled": C ? !0 : void 0,
      "aria-busy": n ? !0 : void 0,
      onClick: c,
      children: g
    }
  );
}
const be = "_button_2bqdl_4", ve = "_circle_2bqdl_22", ye = "_sm_2bqdl_36", Le = "_md_2bqdl_52", He = "_lg_2bqdl_57", je = "_icon_2bqdl_62", Ce = "_label_2bqdl_87", xe = "_primary_2bqdl_91", we = "_hero_2bqdl_96", ke = "_secondary_2bqdl_106", Ne = "_panel_2bqdl_111", $e = "_ghost_2bqdl_116", Me = "_loading_2bqdl_121", Te = "_notReady_2bqdl_126", qe = "_disabled_2bqdl_131", f = {
  button: be,
  circle: ve,
  sm: ye,
  md: Le,
  lg: He,
  icon: je,
  label: Ce,
  primary: xe,
  hero: we,
  secondary: ke,
  panel: Ne,
  ghost: $e,
  loading: Me,
  notReady: Te,
  disabled: qe
}, gt = Z(function({
  variant: s = "primary",
  size: a = "md",
  surface: r = "wash",
  icon: _,
  label: o,
  "aria-label": n,
  loading: i = !1,
  disabled: d = !1,
  notReady: u = !1,
  onNotReadyClick: p,
  onClick: b,
  type: y = "button",
  className: w
}, L) {
  const H = u && !d, j = [
    f.button,
    f[s],
    f[a],
    r === "panel" && f.panel,
    i && f.loading,
    d && f.disabled,
    H && !i && f.notReady,
    w ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: L,
      type: y,
      className: j,
      onClick: (v) => {
        if (i || d) {
          v.preventDefault();
          return;
        }
        if (u) {
          v.preventDefault(), p?.();
          return;
        }
        b?.();
      },
      disabled: d,
      "aria-label": n,
      "aria-disabled": H ? !0 : void 0,
      "aria-busy": i ? !0 : void 0,
      children: [
        /* @__PURE__ */ t("span", { className: f.circle, children: /* @__PURE__ */ t("span", { className: f.icon, "aria-hidden": "true", children: i ? /* @__PURE__ */ t(B, { size: "sm", tone: "current" }) : _ }) }),
        o !== void 0 ? /* @__PURE__ */ t("span", { className: `${f.label} armada-text-ui-label-md`, children: o }) : null
      ]
    }
  );
});
function Be(e) {
  return `armada-text-${e}`;
}
const Ve = "_root_14vmn_3", Re = "_primary_14vmn_7", Ze = "_secondary_14vmn_11", Ee = "_muted_14vmn_15", $ = {
  root: Ve,
  primary: Re,
  secondary: Ze,
  muted: Ee
};
function pt({
  variant: e,
  as: s = "p",
  tone: a = "primary",
  className: r,
  ..._
}) {
  const o = [Be(e), $.root, $[a], r].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(s, { className: o, ..._ });
}
const Se = "_gem_11k5t_3", De = "_deep_11k5t_10", Ie = "_current_11k5t_17", Fe = "_auto_11k5t_24", Ae = "_wordmark_11k5t_31", M = {
  gem: Se,
  deep: De,
  current: Ie,
  auto: Fe,
  wordmark: Ae
}, Pe = [
  "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
  "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
  "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
  "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
  "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
  "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
  "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z"
], Oe = "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z";
function ht({
  variant: e = "full",
  tone: s = "auto",
  size: a = 32,
  className: r,
  decorative: _ = !1
}) {
  const o = `${q().replace(/:/g, "")}-sunrise`, n = `url(#${o})`, i = [M[s], r].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "svg",
    {
      className: i,
      width: e === "mark" ? a : 132,
      height: e === "mark" ? a : 32,
      viewBox: e === "mark" ? "0 0 32 32" : "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ..._ ? { "aria-hidden": !0 } : { role: "img", "aria-label": "Armada" },
      children: [
        Pe.map((u) => /* @__PURE__ */ t("path", { d: u, fill: n }, u)),
        e === "full" ? /* @__PURE__ */ t("path", { d: Oe, className: M.wordmark }) : null,
        /* @__PURE__ */ t("defs", { children: /* @__PURE__ */ h("linearGradient", { id: o, x1: "16", y1: "0", x2: "16", y2: "32", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ t("stop", { offset: "0", stopColor: "var(--logo-stop-start)" }),
          /* @__PURE__ */ t("stop", { offset: "0.5", stopColor: "var(--logo-stop-mid)" }),
          /* @__PURE__ */ t("stop", { offset: "1", stopColor: "var(--logo-stop-end)" })
        ] }) })
      ]
    }
  );
}
const V = "(hover: hover) and (pointer: fine)";
function Ke(e) {
  const s = window.matchMedia(V);
  return s.addEventListener("change", e), () => s.removeEventListener("change", e);
}
function Ue() {
  return window.matchMedia(V).matches;
}
function Ge() {
  return !0;
}
function Qe() {
  return E(Ke, Ue, Ge);
}
const We = "_wrapper_g3fmr_4", Xe = "_tooltip_g3fmr_10", Ye = "_enter_g3fmr_30", ze = "_centered_g3fmr_47", Je = "_centeredText_g3fmr_58", et = "_rich_g3fmr_69", tt = "_title_g3fmr_77", nt = "_description_g3fmr_85", ot = "_bulletList_g3fmr_94", rt = "_bulletItem_g3fmr_103", it = "_bulletDot_g3fmr_109", st = "_bulletText_g3fmr_118", at = "_action_g3fmr_126", ct = "_actionText_g3fmr_142", lt = "_tail_g3fmr_154", l = {
  wrapper: We,
  tooltip: Xe,
  enter: Ye,
  centered: ze,
  centeredText: Je,
  rich: et,
  title: tt,
  description: nt,
  bulletList: ot,
  bulletItem: rt,
  bulletDot: it,
  bulletText: st,
  action: at,
  actionText: ct,
  tail: lt
}, N = 8;
function bt(e) {
  const s = q(), a = S(null), r = e.variant === "action", _ = e.variant === "centered" && e.announce, o = e.open !== void 0, n = Qe(), [i, d] = D(!1), u = o ? !!e.open : i, p = () => d(!0), b = () => d(!1), { refs: y, floatingStyles: w, isPositioned: L, placement: H } = P({
    open: u,
    placement: "top",
    strategy: "absolute",
    middleware: [K(N), U({ padding: N }), G({ padding: N })],
    whileElementsMounted: O
  });
  I(() => {
    if (o || n || !u) return;
    function c(g) {
      const k = a.current;
      k && (g.target instanceof Node && k.contains(g.target) || d(!1));
    }
    return document.addEventListener("pointerdown", c), () => document.removeEventListener("pointerdown", c);
  }, [o, n, u]);
  const [j, C = "center"] = H.split("-"), v = (c) => {
    c.key === "Escape" && (d(!1), a.current?.focus());
  };
  return /* @__PURE__ */ h(
    "div",
    {
      className: l.wrapper,
      onMouseEnter: !o && n ? p : void 0,
      onMouseLeave: !o && n ? b : void 0,
      onClick: !o && !n ? () => d((c) => !c) : void 0,
      onFocus: !o && n && !r ? p : void 0,
      onBlur: !o && n && !r ? b : void 0,
      onFocusCapture: !o && n && r ? p : void 0,
      onBlurCapture: !o && n && r ? b : void 0,
      onKeyDown: r ? void 0 : v,
      ref: (c) => {
        a.current = c;
        const g = c?.querySelector("[data-tooltip-anchor]");
        y.setReference(g ?? c);
      },
      children: [
        dt(e.children, u && !r ? s : void 0),
        u && /* @__PURE__ */ h(
          "div",
          {
            id: s,
            ref: y.setFloating,
            style: { ...w, visibility: L ? "visible" : "hidden" },
            className: [
              l.tooltip,
              l.tail,
              L && l.enter,
              e.variant === "centered" && l.centered,
              e.variant === "rich" && l.rich,
              e.variant === "action" && l.action
            ].filter(Boolean).join(" "),
            role: "tooltip",
            "aria-live": _ ? "polite" : void 0,
            "data-side": j,
            "data-align": C,
            children: [
              e.variant === "centered" && /* @__PURE__ */ t("p", { className: l.centeredText, children: e.content }),
              e.variant === "action" && /* @__PURE__ */ t("p", { className: l.actionText, children: e.content }),
              e.variant === "rich" && /* @__PURE__ */ h(T, { children: [
                /* @__PURE__ */ t("p", { className: l.title, children: e.title }),
                e.description && /* @__PURE__ */ t("p", { className: l.description, children: e.description }),
                e.bullets && e.bullets.length > 0 && /* @__PURE__ */ t("ul", { className: l.bulletList, children: e.bullets.map((c, g) => /* @__PURE__ */ h("li", { className: l.bulletItem, children: [
                  /* @__PURE__ */ t("span", { className: l.bulletDot, "aria-hidden": "true" }),
                  /* @__PURE__ */ t("span", { className: l.bulletText, children: c })
                ] }, g)) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function dt(e, s) {
  if (!F(e)) return e;
  const a = e, r = [a.props["aria-describedby"], s].filter(Boolean).join(" ");
  return A(a, { "aria-describedby": r || void 0 });
}
export {
  ht as ArmadaLogo,
  ft as Button,
  gt as IconButton,
  B as Spinner,
  pt as Text,
  bt as Tooltip
};
