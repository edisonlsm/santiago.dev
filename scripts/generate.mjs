import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { localizedFiles } from '../config/pages.ts'
import { sites } from '../config/sites.ts'

// Nuxt normally links dist to .output/public. Use a real directory for Pages.
if (lstatSync('dist', { throwIfNoEntry: false })?.isSymbolicLink()) {
  unlinkSync('dist')
}
mkdirSync('dist', { recursive: true })

for (const site of sites) {
  console.log(`Generating ${site.hostname}`)
  execFileSync(process.execPath, ['node_modules/nuxt/bin/nuxt.mjs', 'generate'], {
    env: { ...process.env, SITE_LOCALE: site.code },
    stdio: 'inherit'
  })
}

// Assemble one Pages deployment from the two standalone exports.
rmSync('dist', { recursive: true, force: true })
for (const { code } of sites) {
  const root = join('.cache/sites', code)
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue
    const source = join(entry.parentPath, entry.name)
    const path = source.slice(root.length + 1).replaceAll('\\', '/')
    if (path === '200.html' || path === '404.html') continue

    const target = join('dist', localizedFiles.includes(path) ? code : '', path)
    if (existsSync(target)) {
      if (!readFileSync(source).equals(readFileSync(target))) {
        throw new Error(`Conflicting static asset: ${path}. Add it to localizedFiles.`)
      }
      continue
    }
    mkdirSync(dirname(target), { recursive: true })
    copyFileSync(source, target)
  }
}

// A top-level 404 prevents Pages from serving the homepage for missing assets.
writeFileSync('dist/404.html', '<!doctype html><title>404</title><h1>404</h1>')
const routes = {
  version: 1,
  include: [
    '/',
    ...localizedFiles.map(path => `/${path}`),
    ...sites.flatMap(({ code }) => [`/${code}`, `/${code}/*`])
  ],
  exclude: []
}
writeFileSync('dist/_routes.json', JSON.stringify(routes, null, 2) + '\n')
