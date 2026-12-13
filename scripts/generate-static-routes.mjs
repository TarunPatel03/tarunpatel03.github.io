import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { projects } from '../src/shared/portfolioContent.js'
const routes = ['cv', 'cover-letter', 'reflections', 'portfolio', 'connect', 'contact', 'experience', 'research', 'about', ...projects.map(p => `projects/${p.slug}`)]
const titles = { cv: 'Curriculum Vitae', 'cover-letter': 'Cover Letter', reflections: 'Professional Practice Reflections', portfolio: 'Engineering Work', connect: 'Contact', contact: 'Contact', experience: 'Experience', research: 'Research & Writing', about: 'About' }
const outputDirectory = resolve('dist')
const appShell = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
await Promise.all(routes.map(async route => {
  const project = projects.find(p => route === `projects/${p.slug}`)
  const title = escape(`${project?.title || titles[route]} | Tarun Patel`)
  const description = escape(project?.description || 'Tarun Patel is a multidisciplinary engineering student working across electronics, embedded systems, software and systems integration in Sydney.')
  const html = appShell.replace(/<title>.*?<\/title>/, `<title>${title}</title>`).replace(/(<meta name="description" content=")[^"]*/, `$1${description}`).replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`).replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`).replace(/(<meta property="og:url" content=")[^"]*/, `$1https://tarunpatel03.github.io/${route}`)
  const dir = resolve(outputDirectory, route)
  await mkdir(dir, { recursive: true })
  await writeFile(resolve(dir, 'index.html'), html)
}))
const urls = ['', ...routes].map(route => `  <url><loc>https://tarunpatel03.github.io/${route}</loc></url>`).join('\n')
await writeFile(resolve(outputDirectory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
