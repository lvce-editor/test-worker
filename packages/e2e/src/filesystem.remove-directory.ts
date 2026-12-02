import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'filesystem.remove-directory'

export const test: Test = async ({ FileSystem }) => {
  const directory = await FileSystem.getTmpDir()
  const child = `${directory}/child`
  const uri = `${child}/nested.txt`
  await FileSystem.mkdir(child)
  await FileSystem.writeFile(uri, 'nested content')
  await FileSystem.shouldHaveFile(uri, 'nested content')

  await FileSystem.remove(child)

  const entries = await FileSystem.readDir(directory)
  if (entries.some(({ name }) => name === 'child')) {
    throw new Error('Expected the entire child directory to be removed')
  }
}
