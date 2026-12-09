import type { MetadataRoute } from 'next'

/**
 * Keeps crawlers on the real pages. Filter and search URLs make an endless number of variants,
 * and each one is a fresh server render plus new image transformations.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/sok', '/handlekurv', '/kassen', '/min-side', '/logg-inn', '/*?'],
    },
  }
}
