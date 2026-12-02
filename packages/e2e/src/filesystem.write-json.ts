import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'filesystem.write-json'

export const test: Test = async ({ FileSystem }) => {
  const directory = await FileSystem.getTmpDir()
  const uri = `${directory}/settings.json`
  await FileSystem.writeJson(uri, { enabled: true, languages: ['typescript'] })

  await FileSystem.shouldHaveFile(uri, '{\n  "enabled": true,\n  "languages": [\n    "typescript"\n  ]\n}\n')
}
