import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // The nightly demo reset runs inside the Payload API route and re-uploads seed images if they are missing.
  outputFileTracingIncludes: {
    '/api/[...slug]': ['./src/seed/images/**/*'],
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
    // Media is served from Vercel Blob in production.
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
    // Fewer variants per image = fewer transformations. Payload already pre-sizes uploads (240/640/1600 px).
    deviceSizes: [640, 828, 1080, 1600],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    formats: ['image/webp'],
    // Media filenames never change in place (Payload adds a suffix on re-upload), so cached results can live long.
    minimumCacheTTL: 2678400, // 31 days
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
