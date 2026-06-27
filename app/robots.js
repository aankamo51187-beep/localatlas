import { MetadataRoute } from 'next'

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://localatlas.com/sitemap.xml',
  }
}
