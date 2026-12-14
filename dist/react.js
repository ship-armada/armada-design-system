import { jsx as n, jsxs as s, Fragment as D } from "react/jsx-runtime";
import { useMemo as N, forwardRef as U, useId as q } from "react";
const S = "_spinner_1ijdj_3", B = "_ring_1ijdj_10", V = "_md_1ijdj_14", E = "_sm_1ijdj_24", F = "_lavender_1ijdj_34", G = "_current_1ijdj_38", O = "_tick_1ijdj_42", R = "_tickSweep_1ijdj_1", m = {
  spinner: S,
  ring: B,
  md: V,
  sm: E,
  lavender: F,
  current: G,
  tick: O,
  tickSweep: R,
  static: "_static_1ijdj_92"
}, I = { sm: 12, md: 24 };
function Z({ size: r = "md", tone: t = "lavender", variant: i = "sweep" }) {
  const e = I[r], a = N(() => Array.from({ length: e }, (o, l) => l), [e]), c = [m.spinner, m[r], m[t], i === "static" ? m.static : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "span",
    {
      className: c,
      style: { "--tick-count": e },
      "aria-hidden": "true",
      children: /* @__PURE__ */ n("span", { className: m.ring, children: a.map((o) => /* @__PURE__ */ n("span", { className: m.tick, style: { "--i": o } }, o)) })
    }
  );
}
const T = "_btn_1gxj9_4", K = "_sm_1gxj9_28", z = "_md_1gxj9_35", J = "_lg_1gxj9_42", P = "_leading_1gxj9_49", Q = "_trailing_1gxj9_52", W = "_icon_1gxj9_56", X = "_primary_1gxj9_80", Y = "_hero_1gxj9_85", n1 = "_secondary_1gxj9_95", t1 = "_panel_1gxj9_100", e1 = "_ghost_1gxj9_105", r1 = "_loading_1gxj9_110", a1 = "_notReady_1gxj9_115", o1 = "_disabled_1gxj9_120", d = {
  btn: T,
  sm: K,
  md: z,
  lg: J,
  leading: P,
  trailing: Q,
  icon: W,
  primary: X,
  hero: Y,
  secondary: n1,
  panel: t1,
  ghost: e1,
  loading: r1,
  notReady: a1,
  disabled: o1
};
function D1({
  variant: r = "primary",
  size: t = "md",
  surface: i = "wash",
  label: e,
  leadingIcon: a,
  trailingIcon: c,
  loading: o = !1,
  disabled: l = !1,
  notReady: p = !1,
  onNotReadyClick: g,
  href: f,
  target: y,
  rel: H,
  onClick: b,
  type: x = "button",
  className: h
}) {
  const C = c != null || o, L = p && !l, u = [
    d.btn,
    d[r],
    d[t],
    i === "panel" && d.panel,
    a != null && d.leading,
    C && d.trailing,
    o && d.loading,
    l && d.disabled,
    L && !o && d.notReady,
    h ?? ""
  ].filter(Boolean).join(" "), v = (A) => {
    if (o || l) {
      A.preventDefault();
      return;
    }
    if (p) {
      A.preventDefault(), g?.();
      return;
    }
    b?.();
  }, w = /* @__PURE__ */ s(D, { children: [
    a != null ? /* @__PURE__ */ n("span", { className: d.icon, "aria-hidden": "true", children: a }) : null,
    /* @__PURE__ */ n("span", { children: e }),
    C ? /* @__PURE__ */ n("span", { className: d.icon, "aria-hidden": "true", children: o ? /* @__PURE__ */ n(Z, { size: "sm", tone: "current" }) : c }) : null
  ] });
  return f !== void 0 ? /* @__PURE__ */ n(
    "a",
    {
      className: u,
      href: l ? void 0 : f,
      target: y,
      rel: H,
      "aria-disabled": l || L ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      tabIndex: l ? -1 : void 0,
      onClick: v,
      children: w
    }
  ) : /* @__PURE__ */ n(
    "button",
    {
      type: x,
      className: u,
      disabled: l,
      "aria-disabled": L ? !0 : void 0,
      "aria-busy": o ? !0 : void 0,
      onClick: v,
      children: w
    }
  );
}
const l1 = "_button_2bqdl_4", s1 = "_circle_2bqdl_22", i1 = "_sm_2bqdl_36", d1 = "_md_2bqdl_52", c1 = "_lg_2bqdl_57", _1 = "_icon_2bqdl_62", p1 = "_label_2bqdl_87", m1 = "_primary_2bqdl_91", u1 = "_hero_2bqdl_96", g1 = "_secondary_2bqdl_106", f1 = "_panel_2bqdl_111", h1 = "_ghost_2bqdl_116", C1 = "_loading_2bqdl_121", L1 = "_notReady_2bqdl_126", y1 = "_disabled_2bqdl_131", _ = {
  button: l1,
  circle: s1,
  sm: i1,
  md: d1,
  lg: c1,
  icon: _1,
  label: p1,
  primary: m1,
  hero: u1,
  secondary: g1,
  panel: f1,
  ghost: h1,
  loading: C1,
  notReady: L1,
  disabled: y1
}, Z1 = U(function({
  variant: t = "primary",
  size: i = "md",
  surface: e = "wash",
  icon: a,
  label: c,
  "aria-label": o,
  loading: l = !1,
  disabled: p = !1,
  notReady: g = !1,
  onNotReadyClick: f,
  onClick: y,
  type: H = "button",
  className: b
}, x) {
  const h = g && !p, C = [
    _.button,
    _[t],
    _[i],
    e === "panel" && _.panel,
    l && _.loading,
    p && _.disabled,
    h && !l && _.notReady,
    b ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "button",
    {
      ref: x,
      type: H,
      className: C,
      onClick: (u) => {
        if (l || p) {
          u.preventDefault();
          return;
        }
        if (g) {
          u.preventDefault(), f?.();
          return;
        }
        y?.();
      },
      disabled: p,
      "aria-label": o,
      "aria-disabled": h ? !0 : void 0,
      "aria-busy": l ? !0 : void 0,
      children: [
        /* @__PURE__ */ n("span", { className: _.circle, children: /* @__PURE__ */ n("span", { className: _.icon, "aria-hidden": "true", children: l ? /* @__PURE__ */ n(Z, { size: "sm", tone: "current" }) : a }) }),
        c !== void 0 ? /* @__PURE__ */ n("span", { className: `${_.label} armada-text-ui-label-md`, children: c }) : null
      ]
    }
  );
});
function H1(r) {
  return `armada-text-${r}`;
}
const b1 = "_root_14vmn_3", x1 = "_primary_14vmn_7", j1 = "_secondary_14vmn_11", v1 = "_muted_14vmn_15", M = {
  root: b1,
  primary: x1,
  secondary: j1,
  muted: v1
};
function N1({
  variant: r,
  as: t = "p",
  tone: i = "primary",
  className: e,
  ...a
}) {
  const c = [H1(r), M.root, M[i], e].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(t, { className: c, ...a });
}
const w1 = "_wordmark_1de2p_4", A1 = "_markDeep_1de2p_8", M1 = "_fullDeep_1de2p_9", j = {
  wordmark: w1,
  markDeep: A1,
  fullDeep: M1
}, $ = /* @__PURE__ */ s("defs", { children: [
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg0", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg1", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg2", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg3", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg4", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg5", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] }),
  /* @__PURE__ */ s("linearGradient", { id: "armada-lg6", x1: "16", y1: "32", x2: "16", y2: "0", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
    /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
  ] })
] });
function k({ tone: r = "brand" }) {
  const t = r === "brand" ? void 0 : "currentColor";
  return /* @__PURE__ */ s(D, { children: [
    /* @__PURE__ */ n(
      "path",
      {
        d: "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z",
        fill: t ?? "url(#armada-lg0)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z",
        fill: t ?? "url(#armada-lg1)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z",
        fill: t ?? "url(#armada-lg2)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z",
        fill: t ?? "url(#armada-lg3)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z",
        fill: t ?? "url(#armada-lg4)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z",
        fill: t ?? "url(#armada-lg5)"
      }
    ),
    /* @__PURE__ */ n(
      "path",
      {
        d: "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z",
        fill: t ?? "url(#armada-lg6)"
      }
    )
  ] });
}
function U1({ variant: r = "full", markTone: t = "brand", className: i } = {}) {
  if (r === "mark") {
    const o = [i, t === "deep" && j.markDeep].filter(Boolean).join(" ");
    return /* @__PURE__ */ s(
      "svg",
      {
        className: o || void 0,
        width: "32",
        height: "32",
        viewBox: "0 0 32 32",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-label": "Armada",
        role: "img",
        children: [
          /* @__PURE__ */ n(k, { tone: t }),
          t === "brand" ? $ : null
        ]
      }
    );
  }
  const e = t === "deep", a = [i, e && j.fullDeep].filter(Boolean).join(" ");
  return /* @__PURE__ */ s(
    "svg",
    {
      className: a || void 0,
      width: "132",
      height: "32",
      viewBox: "0 0 132 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-label": "Armada",
      role: "img",
      children: [
        /* @__PURE__ */ n(k, { tone: e ? "deep" : r === "mono" ? "white" : "brand" }),
        /* @__PURE__ */ n(
          "path",
          {
            d: "M54.5439 23.9917H51.5312L50.4043 20.4985H45.8184L44.9795 17.896H49.5645L47.2725 10.7837L44.9795 17.896L43.0146 23.9917H40L45.502 8.0083H49.042L54.5439 23.9917ZM62.4424 8.0083C63.5382 8.00834 64.5015 8.2097 65.3301 8.61279C66.1601 9.01591 66.7987 9.5882 67.248 10.3257C67.6975 11.0648 67.9219 11.898 67.9219 12.8267C67.9219 13.7553 67.6857 14.6083 67.2139 15.3384C66.8193 15.9489 66.2924 16.4427 65.6367 16.8247C66.2683 17.2309 66.7727 17.7419 67.1465 18.3628C67.6183 19.1467 67.8545 20.034 67.8545 21.0239V23.9917H64.9775V21.0239C64.9775 20.3999 64.8546 19.8639 64.6113 19.4146C64.368 18.9652 64.0023 18.6231 63.5156 18.3872C63.0289 18.1513 62.4346 18.0327 61.7344 18.0327H58.9717V23.9917H56.1416V8.0083H62.4424ZM73.3135 8.01611L73.3379 8.0083L77.916 19.6421L82.4951 8.0083L82.5439 8.02393L82.541 8.0083H85.8291V23.9917H83.1797V12.73L78.7734 23.9917H77.0391L72.6523 12.6987V23.9907H70.0039V8.0083H73.3154L73.3135 8.01611ZM101.966 23.9917H98.9521L97.8252 20.4985H93.2402L92.4004 17.896H96.9863L94.6943 10.7837L92.4004 17.896L90.4346 23.9917H87.4209L92.9229 8.0083H96.4639L101.966 23.9917ZM109.066 8.0083C110.619 8.00835 111.973 8.35906 113.13 9.05908C114.287 9.75931 115.178 10.715 115.802 11.9243C116.426 13.1351 116.737 14.4926 116.737 16.0005C116.737 17.5083 116.426 18.8659 115.802 20.0767C115.178 21.2876 114.286 22.2416 113.13 22.9419C111.973 23.6421 110.619 23.9916 109.066 23.9917H103.562V8.0083H109.066ZM125.83 8.0083L131.333 23.9917H128.318L127.193 20.4985H122.607L121.769 17.896H126.354L124.061 10.7837L121.769 17.896L119.802 23.9917H116.789L122.291 8.0083H125.83ZM106.394 21.2974H106.395V20.9546C106.395 21.183 106.509 21.2974 106.737 21.2974H108.838C109.872 21.2973 110.767 21.0686 111.521 20.6118C112.275 20.1549 112.845 19.5274 113.233 18.7271C113.622 17.9268 113.815 17.0192 113.815 15.9995C113.815 14.9799 113.621 14.0707 113.233 13.272C112.845 12.4732 112.275 11.8441 111.521 11.3872C110.767 10.9304 109.872 10.7017 108.838 10.7017H106.394V21.2974ZM58.9717 15.52H62.1006C62.6945 15.52 63.2078 15.4286 63.6406 15.2466C64.0751 15.0644 64.4096 14.7943 64.6455 14.436C64.8814 14.0792 65 13.618 65 13.0552C65 12.4923 64.8814 12.0274 64.6455 11.6616C64.4097 11.2961 64.0861 11.0224 63.6758 10.8403C63.2652 10.6582 62.7766 10.5679 62.2139 10.5679H58.9717V15.52Z",
            className: e ? void 0 : j.wordmark,
            fill: e ? "currentColor" : void 0
          }
        ),
        r === "mono" || e ? null : $
      ]
    }
  );
}
function q1({ className: r, size: t = 32 }) {
  const i = q().replace(/:/g, ""), e = (a) => `url(#${i}-lg${a})`;
  return /* @__PURE__ */ s(
    "svg",
    {
      width: t,
      height: t,
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className: r,
      "aria-hidden": !0,
      children: [
        /* @__PURE__ */ n("path", { d: "M16.0001 32L13.405 29.405H18.5951L16.0001 32Z", fill: e(0) }),
        /* @__PURE__ */ n("path", { d: "M20.3249 27.6752H11.6752L9.51334 25.5134H22.4868L20.3249 27.6752Z", fill: e(1) }),
        /* @__PURE__ */ n("path", { d: "M16.0005 23.7837H7.78361L5.62103 21.6211H13.8379L16.0005 23.7837Z", fill: e(2) }),
        /* @__PURE__ */ n("path", { d: "M24.2164 23.7837H16.0009L18.1634 21.6211H26.379L24.2164 23.7837Z", fill: e(3) }),
        /* @__PURE__ */ n("path", { d: "M12.1081 19.8914H3.8913L1.72943 17.7296H9.94628L12.1081 19.8914Z", fill: e(4) }),
        /* @__PURE__ */ n("path", { d: "M28.1087 19.8914H19.8932L22.055 17.7296H30.2706L28.1087 19.8914Z", fill: e(5) }),
        /* @__PURE__ */ n("path", { d: "M32 15.9997H23.7845L16.0007 8.21604L8.21685 15.9997H0L16.0001 0L32 15.9997Z", fill: e(6) }),
        /* @__PURE__ */ n("defs", { children: [0, 1, 2, 3, 4, 5, 6].map((a) => /* @__PURE__ */ s(
          "linearGradient",
          {
            id: `${i}-lg${a}`,
            x1: "16",
            y1: "32",
            x2: "16",
            y2: "0",
            gradientUnits: "userSpaceOnUse",
            children: [
              /* @__PURE__ */ n("stop", { stopColor: "#F8D197" }),
              /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#CA8AEA" })
            ]
          },
          a
        )) })
      ]
    }
  );
}
export {
  U1 as ArmadaLogo,
  q1 as ArmadaSymbol,
  D1 as Button,
  Z1 as IconButton,
  Z as Spinner,
  N1 as Text
};
