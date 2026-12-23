/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DEL SITIO — KODERIX
 *  ------------------------------------------------------------
 *  Todo dato "editable" (contacto, redes, dominio) vive acá.
 *  Reemplazá los PLACEHOLDER antes de publicar en producción.
 * ============================================================
 */

/**
 * Dominio publicado del sitio.
 * Hoy: GitHub Pages de la organización (repo Koderix/koderix.github.io).
 * Para migrar al dominio propio (ej: https://www.koderix.com) cambiar acá
 * y agregar un archivo CNAME en public/ + el registro DNS correspondiente.
 * Se usa en: canonical, Open Graph, sitemap.xml y robots.txt.
 */
export const siteUrl = 'https://koderix.github.io'

/** Información básica de la marca. */
export const site = {
  name: 'Koderix',
  legalName: 'Koderix',
  tagline: 'Desarrollo de software y soluciones tecnológicas',
  description:
    'Koderix desarrolla software, sistemas de gestión, automatización de procesos e integraciones para negocios y empresas. Resolvemos problemas reales con tecnología a medida.',
  locale: 'es_AR',
  language: 'es-AR',
  /** Localización referencial para SEO local (no es dirección física). */
  location: {
    city: 'Capital Federal',
    region: 'Buenos Aires',
    country: 'Argentina',
    countryCode: 'AR',
  },
}

/**
 * CONTACTO — PLACEHOLDER: confirmar / actualizar antes de producción.
 * WhatsApp formato internacional sin "+" ni espacios.
 */
export const contact = {
  whatsapp: {
    /** PLACEHOLDER — número de WhatsApp de atención. */
    number: '5491162680777',
    display: '+54 9 11 6268-0777',
  },
  /** PLACEHOLDER — correo comercial de atención de consultas. */
  email: 'kevin.deritis@hotmail.com',
  /** Redes configuradas. Dejar array vacío si no hay perfiles activos. */
  social: [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/koderixdev',
      handle: '@koderixdev',
    },
  ],
  /**
   * Endpoint para envío del formulario (Formspree, Basin, API propia, etc.).
   * null => el formulario usa fallback por correo (mailto) hasta configurarlo.
   */
  formEndpoint: null,
}

export const whatsappUrl = `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(
  'Hola Koderix, quiero contarles qué necesito desarrollar.',
)}`

export const mailUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
  'Consulta desde la web — Koderix',
)}`

/** Navegación principal (usada en header y footer). */
export const nav = [
  { label: 'Problemas', href: '#problemas' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Ejemplos', href: '#ejemplos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Por qué Koderix', href: '#por-que' },
  { label: 'Contacto', href: '#contacto' },
]
