/**
 * typecheck, check:rules, and check:parity.
 * Parity needs the website and the app checkouts. CI does not have them,
 * and a missing folder is not a failure of this package.
 */
import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import { dirname, isAbsolute, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

function run(script) {
  const result = spawnSync("npm", ["run", script], { cwd: root, stdio: "inherit" })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

run("typecheck")
run("check:rules")

const appDir = process.env.APP_DIR
  ? isAbsolute(process.env.APP_DIR)
    ? process.env.APP_DIR
    : join(root, process.env.APP_DIR)
  : join(root, "../armada-interface-baseline")

const websiteTokens = join(root, "../armada-homepage/src/styles/tokens.css")
const appTokens = join(appDir, "src/design/styles/tokens.css")
const missing = []
if (!existsSync(websiteTokens)) missing.push("the website")
if (!existsSync(appTokens)) missing.push("the app")

if (process.env.CI || missing.length > 0) {
  const why = process.env.CI ? "running in CI" : `missing ${missing.join(" and ")}`
  console.log(`check:parity skipped (${why}). Product tokens are not compared.`)
} else {
  run("check:parity")
}
