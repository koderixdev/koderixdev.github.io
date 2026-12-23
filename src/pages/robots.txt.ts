import type { APIRoute } from 'astro'
import { siteUrl } from '../config/site.js'

/**
 * robots.txt dinámico: la URL del sitemap se deriva de siteUrl
 * (src/config/site.js) para que nunca quede desactualizada.
 */
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

# Sitemap
Sitemap: ${siteUrl}/sitemap-index.xml

# Bloqueo de rutas de desarrollo / assets internos
Disallow: /_astro/
Disallow: /_image
`
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
