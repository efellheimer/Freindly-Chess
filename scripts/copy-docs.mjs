import { cp, mkdir, rm, writeFile } from 'node:fs/promises'

await rm('docs', { recursive: true, force: true })
await mkdir('docs', { recursive: true })
await cp('out', 'docs', { recursive: true })
await writeFile('docs/.nojekyll', '')
console.log('Copied static export to docs/')
