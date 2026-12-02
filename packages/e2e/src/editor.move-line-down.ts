import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.move-line-down'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'first\nsecond\nthird\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 2)
  await Editor.moveLineDown()

  await Editor.shouldHaveText('second\nfirst\nthird\n')
}
