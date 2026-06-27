export default function sitemap() {
  const base = 'https://localatlas.com'
  const routes = ['', '/categories', '/states', '/cities', '/add-business', '/blog', '/about', '/contact']
  return routes.map(r => ({ url: `${base}${r}`, lastModified: new Date() }))
}
