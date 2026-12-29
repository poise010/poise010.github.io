import { cpSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
const dir = mkdtempSync(join(tmpdir(), 'winograd-'))
try {
  for (const file of [
    'app',
    'components',
    'public',
    'package.json',
    'tsconfig.json',
    'site.config.ts',
    'validate.ts',
    'next.config.mjs',
    'postcss.config.mjs',
    'tailwind.config.ts',
    '.env.local',
    '.env.production',
    '.env',
  ]) {
    if ((await import('node:fs')).existsSync(file))
      cpSync(file, join(dir, file), { recursive: true })
  }
  rmSync(join(dir, 'app/api'), { recursive: true })
  symlinkSync(resolve('node_modules'), join(dir, 'node_modules'), 'junction')
  execFileSync(
    process.execPath,
    [resolve('node_modules/next/dist/bin/next'), 'build', '--webpack'],
    { cwd: dir, stdio: 'inherit', env: { ...process.env, STATIC_EXPORT: '1' } },
  )
  rmSync('out', { recursive: true, force: true })
  cpSync(join(dir, 'out'), 'out', { recursive: true })
} finally {
  rmSync(dir, { recursive: true, force: true })
}
