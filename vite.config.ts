/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

/** Remove do dist os arquivos de public/ que nenhuma página, JS ou CSS referencia. */
function prunePublic(): Plugin {
  return {
    name: 'prune-unused-public',
    apply: 'build',
    closeBundle() {
      const dist = join(process.cwd(), 'dist')
      const files = walk(dist)
      const code = files
        .filter((f) => /\.(html|js|css)$/.test(f))
        .map((f) => readFileSync(f, 'utf8'))
        .join('\n')
      const used = new Set(code.match(/assets\/[\w\-./]+?\.(?:webp|png|jpe?g|pdf|svg)/g) ?? [])
      let removed = 0
      for (const f of files) {
        const rel = relative(dist, f).split(sep).join('/')
        if ((rel.startsWith('assets/') || rel.startsWith('dados/')) && !used.has(rel)) {
          rmSync(f)
          removed++
        }
      }
      console.log(`prune-unused-public: ${used.size} arquivos mantidos, ${removed} removidos`)
    },
  }
}

export default defineConfig({
  base: './', // funciona na raiz do domínio ou em subpasta
  plugins: [react(), tailwindcss(), prunePublic()],
  build: { assetsDir: 'static' },
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/test-setup.ts'], css: false },
})
