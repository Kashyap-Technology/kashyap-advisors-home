import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = path.join(root, 'dist')
// The current build contains the same public page set for both hosts. Until the
// Italy host has distinct page content, consolidate each URL to its matching
// path on the corporate host rather than pointing every URL at the homepage.
const canonicalOrigin = 'https://www.kashyapadvisors.com'
const htmlTemplate = await readFile(path.join(dist, 'index.html'), 'utf8')
const vite = await createServer({
  configFile: false,
  root,
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@': path.join(root, 'src') } },
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
})

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

const normalizePath = (pathname) => {
  if (pathname === '/') return '/'
  return `/${pathname.split('/').filter(Boolean).join('/')}/`
}

const listFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map((entry) => {
    const entryPath = path.join(directory, entry.name)
    return entry.isDirectory() ? listFiles(entryPath) : [entryPath]
  }))
  return nested.flat()
}

try {
  const [{ default: App }, { countriesData }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/data/countriesData.js'),
  ])
  const builtAssets = await listFiles(path.join(dist, 'assets'))
  const sourceAssets = await listFiles(path.join(root, 'src/assets'))
  const assetRewrites = (await Promise.all(sourceAssets.map(async (sourcePath) => {
    const { name, ext } = path.parse(sourcePath)
    const builtPath = builtAssets.find((assetPath) => {
      const assetName = path.basename(assetPath)
      return assetName.startsWith(`${name}-`) && path.extname(assetName) === ext
    })
    let outputUrl
    if (builtPath) {
      outputUrl = `/${path.relative(dist, builtPath).split(path.sep).join('/')}`
    } else {
      const mediaType = {
        '.avif': 'image/avif',
        '.jpeg': 'image/jpeg',
        '.jpg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
      }[ext]
      if (!mediaType) return null
      const contents = await readFile(sourcePath)
      outputUrl = `data:${mediaType};base64,${contents.toString('base64')}`
    }

    const sourceUrl = `/src/assets/${path.relative(path.join(root, 'src/assets'), sourcePath).split(path.sep).join('/')}`
    return [sourceUrl, outputUrl]
  }))).filter(Boolean)

  const routes = [
    { path: '/', title: 'Study in Italy from Nepal | Kashyap Advisors', description: 'Get guidance for studying in Italy from Nepal, including university selection, admissions, scholarship information, and visa application support.' },
    ...Object.entries(countriesData).map(([slug, country]) => ({
      path: `/country/${slug}/`,
      title: `Study in ${country.name} | Kashyap Advisors`,
      description: country.description,
    })),
    { path: '/guides/italy/', staticPage: true },
    { path: '/guides/italy/apply-from-nepal/', staticPage: true },
    { path: '/guides/italy/student-visa-from-nepal/', staticPage: true },
    { path: '/guides/italy/dsu-scholarships/', staticPage: true },
  ]

  for (const route of routes) {
    if (route.staticPage) continue

    const canonical = `${canonicalOrigin}${normalizePath(route.path)}`
    const title = escapeHtml(route.title)
    const description = escapeHtml(route.description)
    let renderedApp = renderToString(
      React.createElement(
        StaticRouter,
        { location: route.path },
        React.createElement(App),
      ),
    )
    for (const [sourceUrl, builtUrl] of assetRewrites) {
      renderedApp = renderedApp.replaceAll(sourceUrl, builtUrl)
    }

    const document = htmlTemplate
      .replace('<!--app-html-->', renderedApp)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${description}" />`)

    const outputPath = route.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.path, 'index.html')

    await mkdir(path.dirname(outputPath), { recursive: true })
    await writeFile(outputPath, document)
  }

  for (const route of routes) {
    const outputPath = route.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.path, 'index.html')
    const html = await readFile(outputPath, 'utf8')
    const canonicalTags = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?\s*>/g)]
    const expectedCanonical = `${canonicalOrigin}${normalizePath(route.path)}`
    if (canonicalTags.length !== 1 || canonicalTags[0][1] !== expectedCanonical) {
      throw new Error(`Expected one canonical ${expectedCanonical} in ${outputPath}`)
    }
  }

  const sitemapEntries = routes.map(({ path: routePath }) => {
    const location = `${canonicalOrigin}${normalizePath(routePath)}`
    return `  <url><loc>${location}</loc></url>`
  }).join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
  console.log(`Prerendered ${routes.length} public routes and generated sitemap.xml`)
} finally {
  await vite.close()
}
