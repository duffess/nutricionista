// Converte a arte gerada do prato (PNG com fundo transparente) para WebP leve em src/assets/prato/.
// Uso: node scripts/prato-arte.mjs <pasta-com-os-png>
import sharp from 'sharp'
import path from 'node:path'
import fs from 'node:fs'

const pasta = process.argv[2]
const MAPA = {
  'exec-0d2fd6d3-39ba-4310-8e34-3e8fa1cc2ef1.png': ['prato-vazio', 1000],
  'exec-222bf517-f31b-4609-90cb-1efcf1f197ae.png': ['feijao', 560],
  'exec-64195242-d0bb-4782-be40-c18a368ceaa2.png': ['arroz', 560],
  'exec-df5db609-05eb-452e-967f-1ca2d2771a2c.png': ['salada', 560],
  'exec-31ec7e13-2959-4009-ad19-a3552c0d7289.png': ['frango', 560],
}
const saida = path.resolve('src/assets/prato')
fs.mkdirSync(saida, { recursive: true })
for (const [arq, [nome, w]] of Object.entries(MAPA)) {
  const img = sharp(path.join(pasta, arq))
  const m = await img.metadata()
  const out = path.join(saida, `${nome}.webp`)
  await img.trim({ threshold: 1 }).resize(w, w, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 72, alphaQuality: 90 }).toFile(out)
  console.log(nome, `${m.width}x${m.height}`, 'alpha:', m.hasAlpha, '->', Math.round(fs.statSync(out).size / 1024) + ' KB')
}
