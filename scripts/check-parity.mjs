/**
 * Compare dist/tokens.css and dist/typography.css with each product's copies.
 *
 * Each product loads theme-overrides.css after tokens.css and typography.css,
 * so this check reads it last and those declarations win. Light and dark use
 * the same selector rules as the main token files.
 *
 * Rules inside @media are compared per media query and per theme. Their var()
 * references resolve against the base values, then the media declarations.
 * A value that still contains var() after resolution is a failure, even when
 * both sides show the same text. A fallback with nested parentheses is part of
 * that resolution. Spaces inside a value are ignored, so a broken color-mix
 * matches the same colour written on one line.
 *
 * Names only in this package are extras. They are printed and never fail the
 * run. Differences we chose are printed in an "intended" group and do not fail
 * it. The run exits 0 when only those remain, and 1 when anything else differs.
 */
import { spawnSync } from "node:child_process"
import { readFileSync, readdirSync } from "node:fs"
import { basename, dirname, isAbsolute, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { normalize } from "./css-vars.mjs"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

/** App baseline. Override with APP_DIR (absolute, or relative to this package). */
const appDir = process.env.APP_DIR
  ? isAbsolute(process.env.APP_DIR)
    ? process.env.APP_DIR
    : join(root, process.env.APP_DIR)
  : join(root, "../armada-interface-baseline")

function selectorApplies(selector, theme) {
  return selector.split(",").some((part) => {
    const piece = part.trim()
    return piece === ":root" || piece === `[data-theme="${theme}"]` || piece === `[data-theme='${theme}']`
  })
}

function parseDecls(body) {
  const decls = []
  for (const decl of body.matchAll(/(--[A-Za-z0-9_-]+)\s*:\s*([^;]+);/g)) {
    decls.push([decl[1], decl[2].trim()])
  }
  return decls
}

function matchingClose(css, openIndex) {
  let depth = 0
  for (let i = openIndex; i < css.length; i++) {
    if (css[i] === "{") depth++
    else if (css[i] === "}") {
      depth--
      if (depth === 0) return i
    }
  }
  throw new Error("Unbalanced braces in CSS")
}

/** @returns {Map<string, {selector: string, decls: [string, string][]}[]>} media query ("" = base) → rules */
export function parseStylesheet(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const contexts = new Map()

  function add(media, rule) {
    const key = media ?? ""
    if (!contexts.has(key)) contexts.set(key, [])
    contexts.get(key).push(rule)
  }

  function walk(from, to, media) {
    let i = from
    while (i < to) {
      while (i < to && /\s/.test(src[i])) i++
      if (i >= to) break

      if (src.startsWith("@media", i) && (i + 6 >= src.length || /[\s(]/.test(src[i + 6] ?? " "))) {
        const open = src.indexOf("{", i)
        if (open === -1 || open >= to) break
        const prelude = src.slice(i, open).replace(/\s+/g, " ").trim()
        const close = matchingClose(src, open)
        walk(open + 1, close, prelude)
        i = close + 1
        continue
      }

      if (src[i] === "@") {
        const open = src.indexOf("{", i)
        const semi = src.indexOf(";", i)
        if (open !== -1 && open < to && (semi === -1 || open < semi)) {
          i = matchingClose(src, open) + 1
        } else if (semi !== -1 && semi < to) {
          i = semi + 1
        } else {
          break
        }
        continue
      }

      const open = src.indexOf("{", i)
      if (open === -1 || open >= to) break
      const selector = src.slice(i, open).replace(/\s+/g, " ").trim()
      const close = matchingClose(src, open)
      const body = src.slice(open + 1, close)
      if (body.includes("{")) walk(open + 1, close, media)
      else if (selector) {
        const decls = parseDecls(body)
        if (decls.length) add(media, { selector, decls })
      }
      i = close + 1
    }
  }

  walk(0, src.length, null)
  return contexts
}

function mergeContexts(cssList) {
  const merged = new Map()
  for (const css of cssList) {
    for (const [media, rules] of parseStylesheet(css)) {
      if (!merged.has(media)) merged.set(media, [])
      merged.get(media).push(...rules)
    }
  }
  return merged
}

function applicable(rules, theme) {
  const vars = new Map()
  for (const rule of rules) {
    if (!selectorApplies(rule.selector, theme)) continue
    for (const [name, value] of rule.decls) vars.set(name, value)
  }
  return vars
}

/** Read one var() call starting at `start`, including a fallback with nested parentheses. */
export function readVar(value, start) {
  if (!value.startsWith("var(", start)) return null
  let i = start + 4
  while (i < value.length && /\s/.test(value[i])) i++
  if (!value.startsWith("--", i)) return null
  const nameStart = i
  i += 2
  while (i < value.length && /[A-Za-z0-9_-]/.test(value[i])) i++
  const name = value.slice(nameStart, i)
  while (i < value.length && /\s/.test(value[i])) i++

  let fallback = null
  if (value[i] === ",") {
    i++
    const fallbackStart = i
    let depth = 1
    while (i < value.length && depth > 0) {
      if (value[i] === "(") depth++
      else if (value[i] === ")") {
        depth--
        if (depth === 0) break
      }
      i++
    }
    if (depth !== 0) return null
    fallback = value.slice(fallbackStart, i).trim()
  } else if (value[i] !== ")") {
    return null
  }

  return { name, fallback, end: i + 1 }
}

export function resolveValue(value, vars, stack = new Set()) {
  let result = ""
  let i = 0
  while (i < value.length) {
    if (value.startsWith("var(", i)) {
      const call = readVar(value, i)
      if (!call) {
        result += value[i]
        i++
        continue
      }
      if (stack.has(call.name)) {
        result += value.slice(i, call.end)
      } else if (vars.has(call.name)) {
        const next = new Set(stack)
        next.add(call.name)
        result += resolveValue(vars.get(call.name), vars, next)
      } else if (call.fallback != null) {
        result += resolveValue(call.fallback, vars, stack)
      } else {
        result += value.slice(i, call.end)
      }
      i = call.end
      continue
    }
    result += value[i]
    i++
  }
  return result
}

function stillHasVar(value) {
  return /var\s*\(/.test(value)
}

function resolvedMap(rules, theme, baseRules = null) {
  const vars = applicable(baseRules ?? rules, theme)
  const local = baseRules ? applicable(rules, theme) : vars
  if (baseRules) {
    for (const [name, value] of local) vars.set(name, value)
  }
  const resolved = new Map()
  for (const [name, value] of local) resolved.set(name, normalize(resolveValue(value, vars)))
  return resolved
}

function cssColorName(name) {
  const bare = name.trim()
  return bare.startsWith("--") ? bare : `--semantic-color-${bare}`
}

/** App names listed under "When the app connects" as `old` → `new`. */
export function readRenames(root) {
  const text = readFileSync(join(root, "docs/COMPONENT-CLEANUP.md"), "utf8")
  const start = text.indexOf("### When the app connects")
  if (start < 0) return new Map()
  const rest = text.slice(start)
  const next = rest.indexOf("\n### ", 1)
  const section = next < 0 ? rest : rest.slice(0, next)
  const renames = new Map()
  for (const line of section.split("\n")) {
    const match = line.match(/^- `([^`]+)` → (.+)$/)
    if (!match) continue
    const targets = [...match[2].matchAll(/`([^`]+)`/g)].map((hit) => cssColorName(hit[1]))
    if (targets.length === 0) continue
    renames.set(cssColorName(match[1]), targets)
  }
  return renames
}

/**
 * Differences we chose. Products still publish the lavender stop as purple-500.
 * A surface-radius gap against the app is the halving scale and the nesting rule.
 */
const INTENDED = [
  {
    names: new Set([
      "--primitives-color-lavender-500",
      "--primitives-color-purple-500",
      "--primitives-color-amber-300",
    ]),
    reason: "Sunrise stops.",
  },
  {
    names: new Set([
      "--semantic-color-border-focus",
      "--semantic-color-text-lavender",
      "--semantic-color-text-amber",
      "--semantic-component-button-gradient-default-to",
      "--semantic-color-overlay-flow",
    ]),
    reason: "Built on those stops.",
  },
  { names: new Set(["--semantic-color-text-secondary"]), reason: "60%." },
  {
    names: new Set([
      "--semantic-component-button-secondary-bg-hover",
      "--semantic-component-button-secondary-bg-active",
    ]),
    reason: "Secondary stays on frost.",
  },
  {
    names: new Set(["--semantic-color-surface-raised-hover", "--semantic-color-surface-raised-pressed"]),
    reason: "Dark steps up to neutral-300.",
  },
  {
    names: new Set([
      "--semantic-color-control-tint",
      "--semantic-color-control-tint-hover",
      "--semantic-color-control-tint-pressed",
    ]),
    reason: "secondary on panels shares the field fill; was pale lavender",
  },
]

function intendedReason(name, productKey) {
  if (productKey === "app" && name.includes("radius-surface")) return "Halving scale and nesting rule."
  for (const row of INTENDED) {
    if (row.names.has(name)) return row.reason
  }
  return null
}

function compare(live, dist, renames = new Map(), productKey = "") {
  const missing = []
  const different = []
  const intended = []
  const unresolved = []

  function keep(kind, row) {
    const reason = intendedReason(row.name, productKey)
    if (reason) intended.push({ ...row, kind, reason })
    else if (kind === "missing") missing.push(row.name)
    else different.push(row)
  }

  for (const [name, liveValue] of live) {
    const targets = renames.get(name)
    // One app colour that became a family is renamed, not missing.
    if (targets && targets.length > 1) continue
    const distName = targets?.length === 1 ? targets[0] : name
    const liveBad = stillHasVar(liveValue)
    if (!dist.has(distName)) {
      keep("missing", { name })
      if (liveBad) unresolved.push({ name, side: "live", live: liveValue })
      continue
    }
    const distValue = dist.get(distName)
    const distBad = stillHasVar(distValue)
    if (liveBad || distBad) {
      unresolved.push({ name, live: liveValue, dist: distValue })
      if (liveValue !== distValue) different.push({ name, live: liveValue, dist: distValue })
      continue
    }
    if (liveValue !== distValue) keep("diff", { name, live: liveValue, dist: distValue })
  }

  for (const [name, distValue] of dist) {
    if (!live.has(name) && stillHasVar(distValue)) unresolved.push({ name, side: "dist", dist: distValue })
  }

  const extra = [...dist.keys()].filter((name) => !live.has(name)).sort()
  intended.sort((a, b) => a.name.localeCompare(b.name) || a.kind.localeCompare(b.kind))
  return { missing, different, intended, unresolved, extra, liveCount: live.size, distCount: dist.size }
}

const LEGACY_SKIP_FILES = new Set(["tokens.css", "typography.css", "theme-overrides.css"])

function walkSources(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist") continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walkSources(path, out)
    else if (/\.(css|ts|tsx)$/.test(entry.name) && !LEGACY_SKIP_FILES.has(entry.name)) out.push(path)
  }
  return out
}

function countName(text, name) {
  const pattern = new RegExp(`${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_-])`, "g")
  return text.match(pattern)?.length ?? 0
}

/** Report only. Does not change the parity exit code. */
function reportLegacyUsage(aliases) {
  const products = [
    { label: "Website (armada-homepage)", src: join(root, "../armada-homepage/src") },
    { label: `App (${basename(appDir)})`, src: join(appDir, "src") },
  ]
  const names = aliases.map((alias) => alias.name).sort()
  console.log("Legacy names still in use")
  for (const product of products) {
    const counts = new Map(names.map((name) => [name, 0]))
    for (const path of walkSources(product.src)) {
      const text = readFileSync(path, "utf8")
      for (const name of names) counts.set(name, counts.get(name) + countName(text, name))
    }
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0)
    console.log(`${product.label}: total=${total}`)
    for (const name of names) console.log(`  ${name}: ${counts.get(name)}`)
  }
}

function main() {
  const build = spawnSync(process.execPath, [join(root, "scripts/build.mjs")], { cwd: root, stdio: "inherit" })
  if (build.status !== 0) process.exit(build.status ?? 1)

  const products = {
    website: {
      label: "Website (armada-homepage)",
      files: [
        join(root, "../armada-homepage/src/styles/tokens.css"),
        join(root, "../armada-homepage/src/styles/typography.css"),
        join(root, "../armada-homepage/src/styles/theme-overrides.css"),
      ],
    },
    app: {
      label: `App (${basename(appDir)})`,
      files: [
        join(appDir, "src/design/styles/tokens.css"),
        join(appDir, "src/design/styles/typography.css"),
        join(appDir, "src/design/styles/theme-overrides.css"),
      ],
    },
  }

  const distFiles = [join(root, "dist/tokens.css"), join(root, "dist/typography.css")].map((path) =>
    readFileSync(path, "utf8"),
  )
  const distContexts = mergeContexts(distFiles)
  const renames = readRenames(root)
  let failed = false

  for (const [productKey, product] of Object.entries(products)) {
    const cssList = product.files.map((path) => readFileSync(path, "utf8"))
    const liveContexts = mergeContexts(cssList)
    const mediaKeys = [...new Set([...liveContexts.keys(), ...distContexts.keys()])]
      .filter((key) => key !== "")
      .sort()

    for (const theme of ["dark", "light"]) {
      const contexts = ["", ...mediaKeys]
      for (const media of contexts) {
        const label = media === "" ? "base" : media
        const result = compare(
          resolvedMap(liveContexts.get(media) ?? [], theme, media === "" ? null : (liveContexts.get("") ?? [])),
          resolvedMap(distContexts.get(media) ?? [], theme, media === "" ? null : (distContexts.get("") ?? [])),
          renames,
          productKey,
        )
        if (result.missing.length || result.different.length || result.unresolved.length) failed = true
        console.log(
          `${product.label} ${theme} [${label}]: missing=${result.missing.length} different=${result.different.length} intended=${result.intended.length} unresolved=${result.unresolved.length} extra=${result.extra.length} live=${result.liveCount} dist=${result.distCount}`,
        )
        for (const name of result.missing) console.log(`  missing ${name}`)
        for (const row of result.different) console.log(`  diff ${row.name}\n    live ${row.live}\n    dist ${row.dist}`)
        for (const row of result.unresolved) {
          console.log(`  unresolved ${row.name}\n    live ${row.live ?? ""}\n    dist ${row.dist ?? ""}`)
        }
        if (result.intended.length) {
          console.log("  intended")
          for (const row of result.intended) {
            if (row.kind === "missing") console.log(`    missing ${row.name}: ${row.reason}`)
            else console.log(`    ${row.name}: ${row.reason}\n      live ${row.live}\n      dist ${row.dist}`)
          }
        }
        for (const name of result.extra) console.log(`  extra ${name}`)
      }
      if (mediaKeys.length === 0) console.log(`${product.label} ${theme}: media-queries=0`)
    }
  }

  const doc = JSON.parse(readFileSync(join(root, "tokens/armada-tokens.json"), "utf8"))
  reportLegacyUsage(doc.legacyAliases)

  process.exit(failed ? 1 : 0)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
