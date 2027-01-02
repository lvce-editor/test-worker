import { execa } from 'execa'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { root } from './root.ts'
import { getActualApiTypesContent } from './getActualApiTypesContent.ts'

export const generateApiTypes = async (): Promise<void> => {
  // Keep referenced types exported and validate the temporary bundles with the worker compiler options.
  const generateBundle = (outputFile: string, entryPoint: string) =>
    execa('dts-bundle-generator', ['--export-referenced-types', '--check-project', 'tsconfig.json', '-o', outputFile, entryPoint], {
      cwd: join(root, 'packages', 'test-worker'),
      localDir: join(root, 'packages', 'build'),
      preferLocal: true,
    })

  await Promise.all([
    generateBundle('../../.tmp/api-types/api.d.ts', 'src/parts/TestFrameWorkComponent/TestFrameWorkComponent.ts'),
    generateBundle('../../.tmp/api-types/expect.d.ts', 'src/parts/LocatorExpect/LocatorExpect.ts'),
    generateBundle('../../.tmp/api-types/locator.d.ts', 'src/parts/Locator/Locator.ts'),
  ])
  const content = await readFile(join(root, '.tmp', 'api-types', 'api.d.ts'), 'utf8')
  const contentExpect = await readFile(join(root, '.tmp', 'api-types', 'expect.d.ts'), 'utf8')
  const contentLocator = await readFile(join(root, '.tmp', 'api-types', 'locator.d.ts'), 'utf8')
  const actual = getActualApiTypesContent(content, contentExpect, contentLocator)
  await writeFile(join(root, '.tmp', 'dist', 'dist', 'api.d.ts'), actual)
  // assumeChangesOnlyAffectDirectDependencies keeps stale e2e errors cached when the generated api types change.
  await rm(join(root, 'packages', 'e2e', 'tsconfig.tsbuildinfo'), { force: true })
}
