import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'filesystem.create-folder'

export const test: Test = async ({ FileSystem }) => {
  const directory = await FileSystem.getTmpDir()
  const child = `${directory}/child`
  await FileSystem.mkdir(child)
  await FileSystem.shouldHaveFolder(child)

  const entries = await FileSystem.readDir(child)
  if (entries.length > 0) {
    throw new Error('Expected the new folder to be empty')
  }
}
