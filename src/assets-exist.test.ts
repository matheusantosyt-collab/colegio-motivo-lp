import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = join(__dirname, '..')
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

describe('arquivos referenciados', () => {
  it('toda imagem/PDF citada no código e no colegio.json existe em public/', () => {
    const sources = [
      ...walk(join(root, 'src')).filter((f) => /\.tsx?$/.test(f) && !f.includes('.test.')),
      join(root, 'index.html'),
      join(root, 'public/dados/colegio.json'),
    ]
    const refs = new Set(
      sources.flatMap((f) => readFileSync(f, 'utf8').match(/assets\/[\w\-./]+?\.(?:webp|png|jpe?g|pdf|svg)/g) ?? []),
    )
    const missing = [...refs].filter((r) => !existsSync(join(root, 'public', r)))
    expect(missing).toEqual([])
    expect(refs.size).toBeGreaterThan(20)
  })
})
