import type { PagesFunction } from '@cloudflare/workers-types'
import { sites } from '../config/sites'
import { localizedFiles } from '../config/pages'

export const onRequest: PagesFunction = async ({ request, env }) => {
  const url = new URL(request.url)
  const site = sites.find(({ hostname, code }) =>
    url.hostname === hostname || url.hostname === `${code}.localhost`
  ) ?? sites[0]

  // Keep the internal build directories out of public URLs.
  if (url.pathname === '/index.html') {
    url.pathname = '/'
    return Response.redirect(url.href, 308)
  }
  if (url.pathname !== '/' && !localizedFiles.includes(url.pathname.slice(1))) {
    return new Response('Not found', { status: 404 })
  }

  url.pathname = `/${site.code}${url.pathname}`
  return env.ASSETS.fetch(url, request)
}
