import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { get } from 'node:http'
import { sites } from '../config/sites.ts'

async function check(host, path, file) {
  const response = await new Promise((resolve, reject) => {
    get({ hostname: '127.0.0.1', port: 8788, path, headers: { host } }, resolve)
      .on('error', reject)
  })
  const chunks = []
  for await (const chunk of response) chunks.push(chunk)
  assert.equal(response.statusCode, file ? 200 : 404, `${host}${path}: ${response.statusCode}`)
  if (file) assert.ok(readFileSync(file).equals(Buffer.concat(chunks)), `Wrong content for ${host}${path}`)
}

for (const { code, hostname } of sites) {
  const root = `.cache/sites/${code}`
  for (const path of readdirSync(root, { recursive: true })) {
    if (['404.html', '200.html'].includes(path)) continue
    const file = `${root}/${path}`
    if (!statSync(file).isFile()) continue
    await check(hostname, path === 'index.html' ? '/?test=1' : `/${path}`, file)
  }
  await check(`${code}.localhost:8788`, '/', `${root}/index.html`)
  await check(hostname, `/${code}/`)
  await check(hostname, '/_nuxt/missing.js')
  console.log(`Verified ${hostname}`)
}
await check('preview.pages.dev', '/', '.cache/sites/en/index.html')
