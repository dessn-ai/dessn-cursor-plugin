#!/usr/bin/env node
// Writes the plugin Cursor's Marketplace and cursor.directory read, github.com/dessn-ai/dessn-cursor-plugin (public, MIT),
// into a folder: the full plugin (repo/plugins/dessn: use_dessn and the one-job tools on the plain /mcp, the skills) as a
// single plugin at the repository's root, the layout Cursor's plugin template names for one plugin:
//
//   .cursor-plugin/plugin.json   the Cursor manifest, its repository this one
//   .mcp.json                    the Dessn MCP (Cursor reads it through the manifest; cursor.directory finds it by name)
//   skills/                      the full plugin's skills, as Dessn's MCP serves them
//   assets/                      the logos; the manifest's logo is logo-square.png from the kit (cursor/logo-square.png,
//                                www.dessn.com/brand/dessn-icon-512.png: the square mark on its orange plate, 512 px). A PNG,
//                                because Grok's directory (which reads this manifest) shows the SVG teal with black strokes;
//                                the served plugin carries text only, so the PNG rides in the kit.
//   README.md                    cursor/README.md with the store copy's blocks from the full plugin's README
//   LICENSE                      MIT
//   .github/                     this script, cursor/README.md, cursor/logo-square.png and cursor/sync.yml, the workflow that keeps the
//                                repository in step by itself
//   grok-bot-directory.txt       not written here: the repository's own (CURSOR_KEEP), kept as it is by every rebuild
//
// Only these are copied, so the Claude Code session hook (session-fact.sh, session-start.md) and the Claude Code and
// Codex manifests never reach it.
//
// The repository keeps itself in step: its workflow (cursor/sync.yml) runs this script every hour on the plugin Dessn's
// MCP serves (https://mcp.dessn.ai/plugins.git, the release production runs, the same layout as repo/) and commits what
// changed, with the repository's own token, so no dessn secret reaches GitHub. A change to this script, the README or the
// workflow reaches it with `sh sync-repo.sh cursor` (sync-repo.sh mirrors the folder from a dessn checkout).
//
//   node packages/dessn-agent-plugin/cursor-repo.mjs <out> [--from <plugin dir>] [--kit <dir>]
//     writes the tree into <out> (made if missing; empty but for .git and CURSOR_KEEP's files); --from is the full plugin (default
//     release/plugins/dessn, the approved version every package ships; build.mjs's header),
//     --kit the folder with README.md and sync.yml (default cursor/; in the repository, .github/sync)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SELF = fileURLToPath(import.meta.url)
const here = path.dirname(SELF)
export const CURSOR_REPOSITORY = 'https://github.com/dessn-ai/dessn-cursor-plugin'
/** The listing's logo, in the kit beside README.md and sync.yml (see the header). The manifest's logo is always this PNG. */
const LOGO_PNG = 'logo-square.png'
/**
 * Files at the repository's root that no build makes and every rebuild keeps as they are (sync-repo.sh, cursor/sync.yml):
 * grok-bot-directory.txt is grok-bot.directory's claim proof for the listing.
 */
export const CURSOR_KEEP = ['grok-bot-directory.txt']

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const jsonText = (value) => `${JSON.stringify(value, null, 2)}\n`

/** The text between `<!-- copy:<name> -->` and `<!-- /copy:<name> -->` in a README. */
function copyBlock(text, name, from) {
  const open = `<!-- copy:${name} -->\n`
  const close = `\n<!-- /copy:${name} -->`
  const start = text.indexOf(open)
  const end = text.indexOf(close, start)
  if (start < 0 || end < 0) throw new Error(`${from}: no ${open.trim()} ... ${close.trim()} block`)
  return { start: start + open.length, end, value: text.slice(start + open.length, end) }
}

/** The kit's README.md with the intro and quotes the full plugin's README carries (build.mjs writes the listing copy there). */
function readme(plugin, kit) {
  const full = fs.readFileSync(path.join(plugin, 'README.md'), 'utf8')
  let text = fs.readFileSync(path.join(kit, 'README.md'), 'utf8')
  for (const name of ['intro', 'quotes']) {
    const { value } = copyBlock(full, name, `${plugin}/README.md`)
    const at = copyBlock(text, name, `${kit}/README.md`)
    text = text.slice(0, at.start) + value + text.slice(at.end)
  }
  return text
}

/**
 * Every file of the Cursor plugin as { path, text } (text a string or bytes; paths relative to the repository's root).
 * `plugin` is the full plugin's folder, `kit` the folder holding the Cursor README template and the sync workflow.
 */
export function cursorRepoFiles({ plugin = path.join(here, 'release', 'plugins', 'dessn'), kit = path.join(here, 'cursor') } = {}) {
  const PLUGIN = plugin
  const manifest = readJson(path.join(PLUGIN, '.cursor-plugin', 'plugin.json'))
  // The full plugin's manifest names the Claude mirror and the folder's own .mcp.json; this one is its own repository.
  Object.assign(manifest, { repository: CURSOR_REPOSITORY, skills: './skills/', mcpServers: './.mcp.json', logo: `assets/${LOGO_PNG}` })
  const logoPng = fs.readFileSync(path.join(kit, LOGO_PNG))
  const mcp = readJson(path.join(PLUGIN, '.mcp.json'))
  // Cursor tells the transport from the url; the full plugin's "type": "http" is Claude Code's spelling.
  const servers = Object.fromEntries(Object.entries(mcp.mcpServers).map(([name, server]) => [name, { url: server.url }]))
  const files = [
    { path: '.cursor-plugin/plugin.json', text: jsonText(manifest) },
    { path: '.mcp.json', text: jsonText({ mcpServers: servers }) },
    { path: 'README.md', text: readme(PLUGIN, kit) },
    { path: 'LICENSE', text: fs.readFileSync(path.join(PLUGIN, 'LICENSE'), 'utf8') },
    // What the repository's workflow runs to rebuild itself from the served plugin.
    { path: '.github/workflows/sync.yml', text: fs.readFileSync(path.join(kit, 'sync.yml'), 'utf8') },
    { path: '.github/sync/sync.yml', text: fs.readFileSync(path.join(kit, 'sync.yml'), 'utf8') },
    { path: '.github/sync/README.md', text: fs.readFileSync(path.join(kit, 'README.md'), 'utf8') },
    { path: '.github/sync/cursor-repo.mjs', text: fs.readFileSync(SELF, 'utf8') },
    { path: `.github/sync/${LOGO_PNG}`, text: logoPng },
    { path: `assets/${LOGO_PNG}`, text: logoPng },
  ]
  for (const dir of ['skills', 'assets']) {
    for (const entry of fs.readdirSync(path.join(PLUGIN, dir), { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || entry.name === '.DS_Store') continue
      const abs = path.join(entry.parentPath, entry.name)
      // Bytes, not text: a PNG logo copies whole.
      files.push({ path: path.relative(PLUGIN, abs).split(path.sep).join('/'), text: fs.readFileSync(abs) })
    }
  }
  const logo = manifest.logo && path.posix.normalize(manifest.logo)
  if (logo !== `assets/${LOGO_PNG}`) throw new Error(`the manifest's logo is ${manifest.logo}: the listing's is assets/${LOGO_PNG}`)
  if (!files.some((file) => file.path === logo)) throw new Error(`the manifest's logo ${manifest.logo} is not in the plugin`)
  const kept = files.find((file) => CURSOR_KEEP.includes(file.path))
  if (kept) throw new Error(`${kept.path} is the repository's own (CURSOR_KEEP): the build never writes it`)
  return files.sort((a, b) => a.path.localeCompare(b.path))
}

// Real paths on both sides: through a symlinked folder argv[1] is the link's path and import.meta.url the target's (as in claude-repo.mjs).
if (process.argv[1] && fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(SELF)) {
  let [out, ...flags] = process.argv.slice(2)
  const opts = {}
  for (let i = 0; i < flags.length; i += 2) {
    const key = { '--from': 'plugin', '--kit': 'kit' }[flags[i]]
    if (!key || !flags[i + 1]) {
      console.error(`unknown or empty flag ${flags[i]}`)
      out = undefined
      break
    }
    opts[key] = path.resolve(flags[i + 1])
  }
  if (!out || out.startsWith('--')) {
    console.error('usage: node cursor-repo.mjs <out> [--from <plugin dir>] [--kit <dir>]')
    process.exit(2)
  }
  fs.mkdirSync(out, { recursive: true })
  const present = fs.readdirSync(out).filter((name) => name !== '.git' && !CURSOR_KEEP.includes(name))
  if (present.length) {
    console.error(`${out} is not empty (${present.slice(0, 5).join(', ')}): give an empty folder or a clone with only .git (and ${CURSOR_KEEP.join(', ')})`)
    process.exit(2)
  }
  const files = cursorRepoFiles(opts)
  for (const file of files) {
    const abs = path.join(out, file.path)
    fs.mkdirSync(path.dirname(abs), { recursive: true })
    fs.writeFileSync(abs, file.text)
  }
  console.log(`dessn-cursor-plugin: wrote ${files.length} files to ${out}`)
}
