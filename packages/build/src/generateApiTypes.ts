import { execa } from 'execa'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { root } from './root.ts'
import { getActualApiTypesContent } from './getActualApiTypesContent.ts'

export const generateApiTypes = async (): Promise<void> => {
  const bundleGenerator = execa({
    cwd: join(root, 'packages', 'test-worker'),
    localDir: join(root, 'packages', 'build'),
    preferLocal: true,
  })
  // Keep referenced types exported and validate the temporary bundles with the worker compiler options.
  const generateBundle = (outputFile: string, entryPoint: string) =>
    bundleGenerator('dts-bundle-generator', ['--export-referenced-types', '--check-project', 'tsconfig.json', '-o', outputFile, entryPoint])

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
}
