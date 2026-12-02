import { spawn } from 'node:child_process'
import { cp, mkdir, rm } from 'node:fs/promises'

const root = '/tmp/friendly-chess-preview'
await rm(root, { recursive: true, force: true })
await mkdir(`${root}/Freindly-Chess`, { recursive: true })
await cp('docs', `${root}/Freindly-Chess`, { recursive: true })

const port = process.env.PORT || '4173'
console.log(`Preview at http://127.0.0.1:${port}/Freindly-Chess/`)
const child = spawn('python3', ['-m', 'http.server', port, '--bind', '127.0.0.1', '--directory', root], {
  stdio: 'inherit',
})
child.on('exit', (code) => process.exit(code ?? 0))
