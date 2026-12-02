import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'filesystem.rename-file'

export const test: Test = async ({ FileSystem }) => {
  const directory = await FileSystem.getTmpDir()
  const original = `${directory}/original.txt`
  const renamed = `${directory}/renamed.txt`
  await FileSystem.writeFile(original, 'preserve this text')

  await FileSystem.rename(original, renamed)

  await FileSystem.shouldHaveFile(renamed, 'preserve this text')
  const entries = await FileSystem.readDir(directory)
  if (entries.some(({ name }) => name === 'original.txt')) {
    throw new Error('Renaming the file should remove its original directory entry')
  }
}
