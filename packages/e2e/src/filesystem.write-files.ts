import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'filesystem.write-files'

export const test: Test = async ({ FileSystem }) => {
  const directory = await FileSystem.getTmpDir()
  const first = `${directory}/first.txt`
  const second = `${directory}/second.txt`
  await FileSystem.writeFile(first, 'old content')

  await FileSystem.writeFiles([
    { content: 'replacement content', uri: first },
    { content: 'café\nこんにちは\n', uri: second },
  ])

  await FileSystem.shouldHaveFiles([
    { content: 'replacement content', uri: first },
    { content: 'café\nこんにちは\n', uri: second },
  ])
}
