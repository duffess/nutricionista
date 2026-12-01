// Gera o HTML final de cada página no build, para o Google ler tudo e a página abrir sem esperar o JS.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr', 'entry-server.js')

const FONTES = [/dm-serif-display-latin-400-(normal|italic).*\.woff2$/, /dm-sans-latin-opsz-normal.*\.woff2$/]
const { render } = await import(pathToFileURL(ssr).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
let html = template.replace('<!--app-html-->', render())
// CSS dentro do HTML: some a requisição que bloqueia a primeira pintura no 4G.
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (tag, href) => {
  const css = fs.readFileSync(path.join(dist, href), 'utf8')
  return `<style>${css}</style>`
})
// Pré-carrega as fontes do título e do texto (latin), que o hero usa logo de cara.
const fontes = fs.readdirSync(path.join(dist, 'assets')).filter((f) => FONTES.some((r) => r.test(f)))
const preloads = fontes.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
html = html.replace('</title>', '</title>' + preloads.join(''))
fs.writeFileSync(path.join(dist, 'index.html'), html)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerender ok: dist/index.html')
