/**
 * Writes the landing pages as complete HTML, so people and crawlers get the
 * content before any JavaScript runs. Every other address keeps receiving the
 * empty shell (app.html), which renders in the browser as before.
 */
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const inDist = path => fileURLToPath(new URL(`dist/${path}`, root))

const HEAD_BLOCK = /<!-- page-head:start[\s\S]*?page-head:end -->/
const APP_CONTAINER = '<div id="app"></div>'
const PAGE_FONTS = ['/assets/fonts/funnel-display.woff2', '/assets/fonts/funnel-sans.woff2']

const template = await readFile(inDist('index.html'), 'utf8')
const filesByModule = JSON.parse(await readFile(inDist('.vite/ssr-manifest.json'), 'utf8'))
const chunks = JSON.parse(await readFile(inDist('.vite/manifest.json'), 'utf8'))

/** Chunks loaded by a script, so the browser fetches them all at once instead of one after another. */
const importsOf = script => {
  const chunk = Object.values(chunks).find(({ file }) => `/${file}` === script)
  return (chunk?.imports ?? []).map(name => `/${chunks[name].file}`)
}

/** Style and script files used by the modules of a page, without the ones already in the template. */
const assetLinks = modules => {
  const files = new Set(modules.flatMap(module => filesByModule[module] ?? []))
  files.forEach(file => importsOf(file).forEach(dependency => files.add(dependency)))
  return [...files]
    .filter(file => !template.includes(file))
    .flatMap(file => {
      if (file.endsWith('.css')) return `<link rel="stylesheet" crossorigin href="${file}">`
      if (file.endsWith('.js')) return `<link rel="modulepreload" crossorigin href="${file}">`
      return []
    })
}

const fontLinks = PAGE_FONTS.map(
  font => `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin>`
)

const composePage = ({ path, head, body, modules }) => {
  if (!HEAD_BLOCK.test(template) || !template.includes(APP_CONTAINER)) {
    throw new Error('index.html no longer has the markers used to write the static pages')
  }
  return template
    .replace(HEAD_BLOCK, () => [head, ...fontLinks].join('\n    '))
    .replace('</head>', () => `  ${assetLinks(modules).join('\n    ')}\n  </head>`)
    .replace(APP_CONTAINER, () => `<div id="app" data-page="${path}">${body}</div>`)
}

const { renderStaticPages } = await import(new URL('dist-ssr/entry-server.js', root).href)
const pages = await renderStaticPages()

await rename(inDist('index.html'), inDist('app.html'))
for (const page of pages) {
  const file = inDist(`${page.path.slice(1)}/index.html`.replace(/^\//, ''))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, composePage(page))
  console.log(`Static page written: ${page.path}`)
}

await rm(inDist('.vite'), { recursive: true, force: true })
await rm(fileURLToPath(new URL('dist-ssr', root)), { recursive: true, force: true })
