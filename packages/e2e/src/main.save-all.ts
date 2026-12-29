import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'main.save-all'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const firstUri = `${workspaceUrl}/save-all-first.txt`
  const secondUri = `${workspaceUrl}/save-all-second.txt`
  await FileSystem.setFiles([
    { content: 'a\n', uri: firstUri },
    { content: 'b\n', uri: secondUri },
  ])

  await Main.openUri(firstUri)
  await Editor.setCursor(0, 1)
  await Editor.type('1')
  await Main.openUri(secondUri)
  await Editor.setCursor(0, 1)
  await Editor.type('2')
  await FileSystem.shouldHaveFile(firstUri, 'a\n')
  await FileSystem.shouldHaveFile(secondUri, 'b\n')

  await Main.saveAll()

  await FileSystem.shouldHaveFile(firstUri, 'a1\n')
  await FileSystem.shouldHaveFile(secondUri, 'b2\n')
}
