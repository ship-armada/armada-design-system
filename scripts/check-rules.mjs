/**
 * Dependency-free rule check. Prints file:line and the rule, and exits 1
 * when anything fails.
 *
 * With no paths, this package is checked: component CSS, legacy token names
 * in src and preview, preview style props, the name denylist, that every
 * folder in src/components has a section in AGENTS.md, and that nothing
 * under src imports from proposals/. If sandbox/ or proposals/ is present,
 * that folder is also checked with the CSS value rules.
 *
 * Deprecated type variants (`ui-*` and `mono-*`) are flagged in
 * src/components, and in sandbox/ and proposals/ when those folders exist.
 * preview/ is not read. Website styles (`title`, `body`, `detail`,
 * `display-hero-*`) are not these variants. A control's text belongs to
 * the control, so those files are listed in DEPRECATED_TYPE_SKIP.
 *
 * A path (`npm run check:rules -- <folder>`) checks that folder with the
 * CSS value rules only. The package checks do not run.
 *
 * The CSS value rules are: a hardcoded px size, a raw duration, a raw
 * z-index, opacity below 1 on :hover, :active, :disabled, and
 * [aria-disabled], a colour gradient that is not Sunrise, a legacy
 * token name, and a scaled token.
 *
 * A token is scaled when var(--...) is multiplied by anything other than
 * 1px, 1ms, 1, or -1. That line passes only when it, or the line above,
 * carries a block comment `allow scaled-token:` followed by a reason.
 * The comment is for a person. An agent does not add one. Component CSS
 * and src/styles are checked, and so is a folder passed on the command.
 * The preview is not: it is a workbench, not shipped code.
 * tokens/armada-tokens.json and scripts/build.mjs are not.
 *
 * A px length is hardcoded when it is a size. The unit on a unitless token
 * (`* 1px` or `/ 1px`), a zero fallback (`0px`), and an `@media` prelude are
 * not sizes: custom properties are invalid in a media condition, and the
 * token files keep lengths unitless on purpose.
 *
 * A colour gradient (background, background-image, border-image, fill) is
 * built from the Sunrise tokens when the function uses
 * gradient-sunrise-start, gradient-sunrise-mid, and gradient-sunrise-end.
 * mask-image and -webkit-mask-image are alpha, not colour, and are not checked.
 *
 * Opacity on :hover, :active, :disabled, and [aria-disabled] is a fade when
 * the value is below 1. opacity: 1 is a reset, not a fade.
 *
 * A denylisted name matches in either case, and only as a whole word.
 * The list's contents are never printed.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, isAbsolute, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const violations = []

function rel(file) {
  return relative(root, file).split("\\").join("/")
}

function lineAt(text, index) {
  let line = 1
  for (let i = 0; i < index && i < text.length; i++) {
    if (text[i] === "\n") line++
  }
  return line
}

function add(file, index, text, rule) {
  violations.push({ file: rel(file), line: lineAt(text, index), rule })
}

function blankComments(source) {
  let out = ""
  let i = 0
  while (i < source.length) {
    if (source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2)
      const stop = end === -1 ? source.length : end + 2
      out += source.slice(i, stop).replace(/[^\n]/g, " ")
      i = stop
      continue
    }
    out += source[i]
    i++
  }
  return out
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".git") continue
    const file = join(dir, name)
    const stat = statSync(file)
    if (stat.isDirectory()) walk(file, out)
    else out.push(file)
  }
  return out
}

function isText(file) {
  const sample = readFileSync(file)
  return !sample.includes(0)
}

function mediaPreludeRanges(css) {
  const ranges = []
  let i = 0
  while (i < css.length) {
    if (css.startsWith("@media", i)) {
      const brace = css.indexOf("{", i)
      if (brace === -1) break
      ranges.push([i, brace])
      i = brace + 1
      continue
    }
    i++
  }
  return ranges
}

function inRanges(index, ranges) {
  return ranges.some(([start, end]) => index >= start && index < end)
}

function skipString(text, i) {
  const quote = text[i]
  i++
  while (i < text.length) {
    if (text[i] === "\\") {
      i += 2
      continue
    }
    if (text[i] === quote) return i + 1
    i++
  }
  return i
}

const COLOUR_GRADIENT_PROPS = new Set([
  "background",
  "background-image",
  "border-image",
  "border-image-source",
  "fill",
])

function declarationProperty(css, index) {
  let start = index
  while (start > 0) {
    const ch = css[start - 1]
    if (ch === ";" || ch === "{" || ch === "}") break
    start--
  }
  const head = css.slice(start, index)
  const colon = head.lastIndexOf(":")
  if (colon === -1) return ""
  const prop = head.slice(0, colon).trim().match(/(-?[\w-]+)\s*$/)
  return prop ? prop[1].toLowerCase() : ""
}

function inspectComponentCss(fileLabel, raw, mode = "component") {
  const found = []
  const css = blankComments(raw)
  const preludes = mediaPreludeRanges(css)
  const textField = /\/TextField\.module\.css$|\/TextArea\.module\.css$/.test(fileLabel)
  const push = (index, rule) => found.push({ file: fileLabel, line: lineAt(css, index), rule })

  if (mode !== "values") {
    for (const match of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      push(match.index, "hex colour")
    }
  }

  for (const match of css.matchAll(/(?<![\w-])(\d*\.?\d+)px\b/g)) {
    if (inRanges(match.index, preludes)) continue
    const value = Number(match[1])
    if (value === 0) continue
    const before = css.slice(Math.max(0, match.index - 4), match.index)
    if (value === 1 && /[*\/]\s*$/.test(before)) continue
    push(match.index, "hardcoded px")
  }

  for (const match of css.matchAll(/(?<![\w-])(\d*\.?\d+)(ms|s)\b/g)) {
    push(match.index, "raw duration")
  }

  for (const match of css.matchAll(/z-index\s*:\s*-?\d+(?:\.\d+)?/g)) {
    push(match.index, "raw z-index")
  }

  if (mode !== "values") {
    for (const match of css.matchAll(/\[data-theme\b/g)) {
      push(match.index, "[data-theme]")
    }
  }

  for (const match of css.matchAll(/(?<![\w-])(?:linear|radial)-gradient\s*\(/g)) {
    const property = declarationProperty(css, match.index)
    if (!COLOUR_GRADIENT_PROPS.has(property)) continue
    const open = match.index + match[0].length - 1
    let depth = 0
    let i = open
    for (; i < css.length; i++) {
      if (css[i] === "(") depth++
      else if (css[i] === ")") {
        depth--
        if (depth === 0) break
      }
    }
    const body = css.slice(open, i + 1)
    const sunrise = ["start", "mid", "end"].every((stop) =>
      body.includes(`--semantic-color-gradient-sunrise-${stop}`),
    )
    if (!sunrise) push(match.index, "gradient is not built from the Sunrise tokens")
  }

  walkRules(css, (header, body, bodyStart) => {
    if (!/:(?:hover|active|disabled)\b|\[aria-disabled\b/.test(header)) return
    for (const match of body.matchAll(/opacity\s*:\s*([^;}]+)/g)) {
      const rawValue = match[1].replace(/!important/g, "").trim()
      const numeric = rawValue.endsWith("%") ? Number(rawValue.slice(0, -1)) / 100 : Number(rawValue)
      if (Number.isFinite(numeric) && numeric < 1) {
        push(bodyStart + match.index, "opacity on an interactive state")
      }
    }
  })

  if (mode !== "values" && !textField) {
    for (const match of css.matchAll(/(?<![\w-]):focus(?!-)/g)) {
      push(match.index, ":focus without :focus-visible")
    }
  }

  found.push(...scaledTokenHits(fileLabel, raw))

  return found
}

function allowsScaledToken(line) {
  return /\/\*\s*allow scaled-token:\s*\S(?:(?!\*\/)[\s\S])*\*\//.test(line ?? "")
}

function isUnitScale(factor) {
  return /^(?:1px|1ms|1|-1)$/.test(factor)
}

function scaledTokenHits(fileLabel, raw) {
  const hits = []
  const ranges = commentRanges(raw)
  const lines = raw.split("\n")
  const pattern =
    /var\(\s*--[\w-]+(?:\s*,[^)]*)?\)\s*\*\s*(var\(\s*--[\w-]+(?:\s*,[^)]*)?\)|-?(?:\d+\.?\d*|\.\d+)(?:px|ms|em|deg|s|%)?)/g
  for (const match of raw.matchAll(pattern)) {
    const index = match.index ?? 0
    if (inRanges(index, ranges)) continue
    const factor = match[1].replace(/\s+/g, "")
    if (isUnitScale(factor)) continue
    const line = lineAt(raw, index)
    if (allowsScaledToken(lines[line - 1]) || allowsScaledToken(lines[line - 2])) continue
    hits.push({ file: fileLabel, line, rule: "scaled token" })
  }
  return hits
}

function checkComponentCss(file) {
  violations.push(...inspectComponentCss(rel(file), readFileSync(file, "utf8")))
}

function walkRules(css, onRule) {
  const stack = []
  let headerStart = 0
  let i = 0
  while (i < css.length) {
    const ch = css[i]
    if (ch === '"' || ch === "'") {
      i = skipString(css, i)
      continue
    }
    if (ch === "{") {
      const header = css.slice(headerStart, i)
      stack.push({
        at: header.trim().startsWith("@"),
        header,
        bodyStart: i + 1,
      })
      headerStart = i + 1
      i++
      continue
    }
    if (ch === "}") {
      const frame = stack.pop()
      if (frame && !frame.at) onRule(frame.header, css.slice(frame.bodyStart, i), frame.bodyStart)
      headerStart = i + 1
      i++
      continue
    }
    i++
  }
}

function legacyNeedles() {
  const json = JSON.parse(readFileSync(join(root, "tokens/armada-tokens.json"), "utf8"))
  const aliases = Array.isArray(json.legacyAliases) ? json.legacyAliases : []
  return aliases.map((alias) => {
    const name = String(alias.name ?? "")
    const bare = name.replace(/^--/, "")
    const needles = new Set([bare])
    const purple = bare.match(/purple-\d+/)
    if (purple) needles.add(purple[0])
    const radius = bare.match(/borderRadius-(?:xs|sm|md|lg|xl|2xl|3xl)/)
    if (radius) needles.add(radius[0])
    if (bare.includes("surface-item")) needles.add("radius-surface-item")
    return { name, needles: [...needles] }
  })
}

function checkLegacy(file, needles) {
  const text = readFileSync(file, "utf8")
  for (const alias of needles) {
    const lines = new Set()
    for (const needle of alias.needles) {
      const pattern = new RegExp(`(?<![\\w-])${needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "g")
      for (const match of text.matchAll(pattern)) {
        const line = lineAt(text, match.index)
        if (lines.has(line)) continue
        lines.add(line)
        violations.push({
          file: rel(file),
          line,
          rule: `legacy token name ${alias.name}`,
        })
      }
    }
  }
}

function packageComponents(source) {
  const names = new Set()
  const re = /import\s+(type\s+)?([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g
  for (const match of source.matchAll(re)) {
    if (match[1]) continue
    const from = match[3]
    const packageImport =
      from.includes("dist/react") ||
      from.includes("/components/") ||
      from === "@armada/design-system" ||
      from.endsWith("/react.js")
    if (!packageImport) continue
    const spec = match[2]
    const braced = spec.match(/\{([\s\S]*)\}/)
    if (braced) {
      for (const part of braced[1].split(",")) {
        const piece = part.trim()
        if (!piece || piece.startsWith("type ")) continue
        const local = piece.split(/\s+as\s+/).pop().trim()
        if (/^[A-Z]/.test(local)) names.add(local)
      }
    }
  }
  return names
}

function scanJsxTag(source, from) {
  let depth = 0
  let i = from
  while (i < source.length) {
    const ch = source[i]
    if (ch === '"' || ch === "'" || ch === "`") {
      i = skipString(source, i)
      continue
    }
    if (ch === "{") depth++
    else if (ch === "}") depth = Math.max(0, depth - 1)
    else if (ch === ">" && depth === 0) return i
    i++
  }
  return source.length
}

function readBalanced(source, openIndex, open, close) {
  let depth = 0
  let i = openIndex
  while (i < source.length) {
    const ch = source[i]
    if (ch === '"' || ch === "'" || ch === "`") {
      i = skipString(source, i)
      continue
    }
    if (ch === open) depth++
    else if (ch === close) {
      depth--
      if (depth === 0) return i
    }
    i++
  }
  return source.length - 1
}

function styleKeysAreCustom(objectSource) {
  const innerStart = objectSource.indexOf("{")
  const innerEnd = objectSource.lastIndexOf("}")
  const inner = objectSource.slice(innerStart + 1, innerEnd)
  let depth = 0
  let i = 0
  const bad = []
  while (i < inner.length) {
    while (i < inner.length && /[\s,]/.test(inner[i])) i++
    if (i >= inner.length) break
    if (depth === 0 && inner.startsWith("...", i)) {
      bad.push("spread")
      break
    }
    if (inner[i] === "{") {
      depth++
      i++
      continue
    }
    if (inner[i] === "}") {
      depth = Math.max(0, depth - 1)
      i++
      continue
    }
    if (depth !== 0) {
      i++
      continue
    }
    let key = ""
    if (inner[i] === '"' || inner[i] === "'") {
      const end = skipString(inner, i)
      key = inner.slice(i + 1, end - 1)
      i = end
    } else if (inner[i] === "[") {
      bad.push("computed")
      break
    } else {
      const start = i
      while (i < inner.length && /[\w$-]/.test(inner[i])) i++
      key = inner.slice(start, i)
    }
    while (i < inner.length && /\s/.test(inner[i])) i++
    if (inner[i] !== ":") continue
    if (!key.startsWith("--")) bad.push(key || "key")
    i++
  }
  return bad
}

function checkPreviewStyles(file) {
  const source = readFileSync(file, "utf8")
  if (!file.endsWith(".tsx") && !file.endsWith(".jsx")) return
  const names = packageComponents(source)
  for (let i = 0; i < source.length; i++) {
    if (source[i] !== "<" || source[i + 1] === "/" || source[i + 1] === "!") continue
    const name = source.slice(i + 1).match(/^([A-Z][A-Za-z0-9]*)\b/)
    if (!name || !names.has(name[1])) continue
    const attrStart = i + 1 + name[1].length
    const tagEnd = scanJsxTag(source, attrStart)
    const attrs = source.slice(attrStart, tagEnd)
    const style = attrs.match(/(?:^|\s)style\s*=/)
    if (!style) {
      i = tagEnd
      continue
    }
    const eq = attrStart + style.index + style[0].length
    const valueStart = source.slice(eq).search(/\S/)
    const at = eq + valueStart
    if (source[at] !== "{") {
      add(file, at, source, "style prop on a package component")
      i = tagEnd
      continue
    }
    const exprEnd = readBalanced(source, at, "{", "}")
    const expr = source.slice(at, exprEnd + 1).trim()
    const body = expr.slice(1, -1).trim()
    if (!body.startsWith("{")) {
      add(file, at, source, "style prop on a package component")
    } else {
      const objectEnd = readBalanced(source, at + expr.indexOf("{", 1) - 0, "{", "}")
      const objectSource = source.slice(source.indexOf("{", at + 1), objectEnd + 1)
      const bad = styleKeysAreCustom(objectSource)
      if (bad.length > 0) add(file, at, source, "style prop on a package component")
    }
    i = tagEnd
  }
}

function checkPreviewCssImports(file) {
  const source = readFileSync(file, "utf8")
  const re = /(?:import\s+(?:[^'";]*?\s+from\s+)?|import\(\s*)['"]([^'"]+\.module\.css)['"]/g
  for (const match of source.matchAll(re)) {
    const spec = match[1]
    if (spec.includes("/components/") || spec.includes("components\\")) {
      add(file, match.index, source, "import of a component .module.css")
    }
  }
}

function commentRanges(source) {
  const ranges = []
  let i = 0
  while (i < source.length) {
    if (source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2)
      const stop = end === -1 ? source.length : end + 2
      ranges.push([i, stop])
      i = stop
      continue
    }
    if (source.startsWith("//", i)) {
      const end = source.indexOf("\n", i)
      const stop = end === -1 ? source.length : end
      ranges.push([i, stop])
      i = stop
      continue
    }
    if (source[i] === '"' || source[i] === "'" || source[i] === "`") {
      i = skipString(source, i)
      continue
    }
    i++
  }
  return ranges
}

function checkDenylist() {
  const file = join(root, ".names-denylist")
  if (!existsSync(file)) {
    console.log("check:rules: .names-denylist is not present, so that check was skipped.")
    return
  }
  const names = readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
  if (names.length === 0) return

  const docs = walk(join(root, "docs"))
  const cursor = walk(join(root, ".cursor"))
  const roots = [join(root, "AGENTS.md"), join(root, "README.md")].filter(existsSync)
  for (const target of [...docs, ...cursor, ...roots]) {
    if (!isText(target)) continue
    const text = readFileSync(target, "utf8")
    findNames(target, text, names, null)
  }

  for (const target of walk(join(root, "src"))) {
    if (!/\.(?:ts|tsx|js|jsx|mjs|cjs|css)$/.test(target)) continue
    const text = readFileSync(target, "utf8")
    findNames(target, text, names, commentRanges(text))
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function denylistedLines(text, names, only) {
  const lines = []
  const seen = new Set()
  for (const name of names) {
    const pattern = new RegExp(`\\b${escapeRegExp(name)}\\b`, "gi")
    for (const match of text.matchAll(pattern)) {
      const index = match.index ?? 0
      if (only && !only.some(([start, end]) => index >= start && index < end)) continue
      const line = lineAt(text, index)
      if (seen.has(line)) continue
      seen.add(line)
      lines.push(line)
    }
  }
  return lines
}

function findNames(file, text, names, only) {
  for (const line of denylistedLines(text, names, only)) {
    violations.push({ file: rel(file), line, rule: "denylisted name" })
  }
}

function checkCssValues(dir) {
  const needles = legacyNeedles()
  for (const file of walk(dir)) {
    if (!isText(file)) continue
    checkLegacy(file, needles)
    if (file.endsWith(".css")) {
      violations.push(...inspectComponentCss(rel(file), readFileSync(file, "utf8"), "values"))
    }
  }
}

function checkComponentSections() {
  const agents = readFileSync(join(root, "AGENTS.md"), "utf8")
  const names = new Set()
  for (const match of agents.matchAll(/^## \[(?:Brand|Pattern|App)\] (\S+)/gm)) {
    names.add(match[1])
  }
  const dir = join(root, "src/components")
  for (const name of readdirSync(dir)) {
    if (!statSync(join(dir, name)).isDirectory()) continue
    if (names.has(name)) continue
    violations.push({
      file: "AGENTS.md",
      line: 1,
      rule: `component folder ${name} has no section`,
    })
  }
}

function proposalsImportAt(source) {
  const ranges = commentRanges(source)
  const hits = []
  const re = /\bfrom\s+['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]|\bimport\s+['"]([^'"]+)['"]/g
  for (const match of source.matchAll(re)) {
    const index = match.index ?? 0
    if (ranges.some(([start, end]) => index >= start && index < end)) continue
    const spec = match[1] || match[2] || match[3]
    if (/(?:^|\/)proposals(?:\/|$)/.test(spec)) hits.push(index)
  }
  return hits
}

function checkProposalsImports() {
  for (const file of walk(join(root, "src"))) {
    if (!/\.(?:ts|tsx|js|jsx|mjs|cjs)$/.test(file)) continue
    const text = readFileSync(file, "utf8")
    for (const index of proposalsImportAt(text)) {
      add(file, index, text, "import from proposals/")
    }
  }
}

const DEPRECATED_TYPE_VARIANT =
  /armada-text-(?:ui|mono)-|--semantic-typography-(?:ui|mono)-|variant\s*=\s*(?:\{[`'"]|[`'"])(?:ui|mono)-/g

/**
 * A control's text belongs to the control, so these stay on the control's type.
 * Button, Tag, the IconButton caption, SegmentedControl tabs, the keypad digits,
 * the Steps eyebrow, the floating field label, the TextArea counter, and Address.
 */
const DEPRECATED_TYPE_SKIP = new Set([
  "src/components/Button/Button.module.css",
  "src/components/Button/Button.tsx",
  "src/components/Tag/Tag.module.css",
  "src/components/Tag/Tag.tsx",
  "src/components/IconButton/IconButton.tsx",
  "src/components/IconButton/IconButton.module.css",
  "src/components/SegmentedControl/SegmentedControl.module.css",
  "src/components/SegmentedControl/SegmentedControl.tsx",
  "src/components/NumericKeypad/NumericKeypad.module.css",
  "src/components/NumericKeypad/NumericKeypad.tsx",
  "src/components/Steps/Steps.module.css",
  "src/components/Steps/Steps.tsx",
  "src/components/TextField/TextField.module.css",
  "src/components/TextArea/TextArea.module.css",
  "src/components/Address/Address.tsx",
  "src/components/Address/AddressGroups.module.css",
  "src/components/Address/AddressGroups.tsx",
])

function deprecatedTypeHits(text) {
  const ranges = commentRanges(text)
  const hits = []
  for (const match of text.matchAll(DEPRECATED_TYPE_VARIANT)) {
    const index = match.index ?? 0
    if (ranges.some(([start, end]) => index >= start && index < end)) continue
    hits.push(index)
  }
  return hits
}

function checkDeprecatedType(dir) {
  for (const file of walk(dir)) {
    if (!/\.(?:ts|tsx|js|jsx|mjs|cjs|css)$/.test(file)) continue
    const path = rel(file)
    if (DEPRECATED_TYPE_SKIP.has(path)) continue
    const text = readFileSync(file, "utf8")
    for (const index of deprecatedTypeHits(text)) {
      add(file, index, text, "deprecated type variant")
    }
  }
}

function checkPackage() {
  const componentCss = walk(join(root, "src/components")).filter((file) => file.endsWith(".css"))
  for (const file of componentCss) checkComponentCss(file)

  for (const file of walk(join(root, "src/styles"))) {
    if (!file.endsWith(".css")) continue
    violations.push(...scaledTokenHits(rel(file), readFileSync(file, "utf8")))
  }

  const needles = legacyNeedles()
  for (const file of [...walk(join(root, "src")), ...walk(join(root, "preview"))]) {
    if (!isText(file)) continue
    checkLegacy(file, needles)
  }

  for (const file of walk(join(root, "preview"))) {
    if (!isText(file)) continue
    checkPreviewStyles(file)
    checkPreviewCssImports(file)
  }

  checkDenylist()
  checkComponentSections()
  checkProposalsImports()
  checkDeprecatedType(join(root, "src/components"))

  for (const name of ["sandbox", "proposals"]) {
    const dir = join(root, name)
    if (existsSync(dir) && statSync(dir).isDirectory()) {
      checkCssValues(dir)
      checkDeprecatedType(dir)
    }
  }
}

function selfTest() {
  const failures = []
  const mask = inspectComponentCss(
    "fixture.css",
    ".fade { mask-image: linear-gradient(black, transparent); -webkit-mask-image: linear-gradient(black, transparent); }",
  )
  if (mask.length !== 0) failures.push("a mask gradient should pass")

  const background = inspectComponentCss("fixture.css", ".swatch { background: linear-gradient(red, blue); }")
  if (!background.some((hit) => hit.rule === "gradient is not built from the Sunrise tokens")) {
    failures.push("a background gradient with other colours should fail")
  }

  const solid = inspectComponentCss("fixture.css", ".input:disabled { opacity: 1; }")
  if (solid.length !== 0) failures.push("opacity: 1 on :disabled should pass")

  const fade = inspectComponentCss("fixture.css", ".input:disabled { opacity: 0.4; }")
  if (!fade.some((hit) => hit.rule === "opacity on an interactive state")) {
    failures.push("opacity: 0.4 on :disabled should fail")
  }

  const named = denylistedLines("Diego wrote this.\ndiego wrote this.", ["Diego"])
  if (named.length !== 2) failures.push("a name in either case in a doc should fail")

  const inside = denylistedLines("NumericKeypad", ["rick"])
  if (inside.length !== 0) failures.push("a name inside another word should pass")

  const valuesFocus = inspectComponentCss("fixture.css", ".a:focus { color: #fff; }", "values")
  if (valuesFocus.some((hit) => hit.rule === ":focus without :focus-visible")) {
    failures.push("a folder check should not apply the :focus rule")
  }
  if (valuesFocus.some((hit) => hit.rule === "hex colour")) {
    failures.push("a folder check should not apply the hex rule")
  }

  const valuesPx = inspectComponentCss("fixture.css", ".a { width: 8px; }", "values")
  if (!valuesPx.some((hit) => hit.rule === "hardcoded px")) {
    failures.push("a folder check should flag a hardcoded px")
  }

  const valuesFade = inspectComponentCss("fixture.css", ".input:disabled { opacity: 0.4; }", "values")
  if (!valuesFade.some((hit) => hit.rule === "opacity on an interactive state")) {
    failures.push("a folder check should flag opacity on a state")
  }

  if (proposalsImportAt('import { A } from "../proposals/a"').length !== 1) {
    failures.push("an import from proposals should fail")
  }
  if (proposalsImportAt('// import { A } from "../proposals/a"').length !== 0) {
    failures.push("a commented import from proposals should pass")
  }
  if (proposalsImportAt('import { A } from "./components/Button"').length !== 0) {
    failures.push("an import from a component should pass")
  }

  if (scaledTokenHits("fixture.css", ".a { width: calc(var(--t) * 0.5); }").length !== 1) {
    failures.push("a scaled token should fail")
  }
  if (
    scaledTokenHits(
      "fixture.css",
      ".a { width: calc(var(--t) * 0.5); /* allow scaled-token: half a step */ }",
    ).length !== 0
  ) {
    failures.push("an allow comment on the same line should pass")
  }
  if (
    scaledTokenHits(
      "fixture.css",
      "/* allow scaled-token: half a step */\n.a { width: calc(var(--t) * 0.5); }",
    ).length !== 0
  ) {
    failures.push("an allow comment on the line above should pass")
  }
  if (scaledTokenHits("fixture.css", ".a { width: calc(var(--t) * 0.5); /* allow scaled-token: */ }").length !== 1) {
    failures.push("an allow comment without a reason should fail")
  }
  if (scaledTokenHits("fixture.css", ".a { width: calc(var(--t) * 1px); }").length !== 0) {
    failures.push("a unit of 1px should pass")
  }
  if (scaledTokenHits("fixture.css", ".a { width: calc(var(--t) * -1); }").length !== 0) {
    failures.push("a multiplier of -1 should pass")
  }
  if (
    scaledTokenHits("fixture.css", ".a { transform: translateY(calc(-1 * var(--d, 0) * 1em)); }").length !== 1
  ) {
    failures.push("a multiplier of 1em should fail")
  }
  if (scaledTokenHits("fixture.css", ".a { animation-delay: calc(var(--i) * var(--d)); }").length !== 1) {
    failures.push("a multiplier that is another token should fail")
  }

  if (deprecatedTypeHits('variant="ui-body-sm"').length !== 1) {
    failures.push("a ui variant should fail")
  }
  if (deprecatedTypeHits("variant='mono-sm'").length !== 1) {
    failures.push("a mono variant should fail")
  }
  if (deprecatedTypeHits('className="armada-text-ui-label-md"').length !== 1) {
    failures.push("a ui type class should fail")
  }
  if (deprecatedTypeHits("font-size: var(--semantic-typography-mono-sm-font-size);").length !== 1) {
    failures.push("a mono type custom property should fail")
  }
  if (deprecatedTypeHits('variant="role-title"').length !== 0) {
    failures.push("a role should pass")
  }
  if (deprecatedTypeHits('variant="display-hero-lg"').length !== 0) {
    failures.push("a website style should pass")
  }
  if (deprecatedTypeHits('variant="title"').length !== 0) {
    failures.push("the website title style should pass")
  }
  if (deprecatedTypeHits("font-family: ui-monospace").length !== 0) {
    failures.push("the ui-monospace keyword should pass")
  }
  if (deprecatedTypeHits('// variant="ui-body-sm"').length !== 0) {
    failures.push("a commented variant should pass")
  }

  if (failures.length > 0) {
    for (const failure of failures) console.log(`check:rules test failed: ${failure}`)
    process.exit(1)
  }
}

selfTest()

const targets = process.argv.slice(2).filter((arg) => arg !== "--")
if (targets.length === 0) {
  checkPackage()
} else {
  for (const arg of targets) {
    const dir = isAbsolute(arg) ? arg : join(process.cwd(), arg)
    if (!existsSync(dir) || !statSync(dir).isDirectory()) {
      console.log(`check:rules: ${arg} is not a folder`)
      process.exit(1)
    }
    checkCssValues(dir)
  }
}

violations.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule))
for (const hit of violations) {
  console.log(`${hit.file}:${hit.line}  ${hit.rule}`)
}
if (violations.length > 0) process.exit(1)
