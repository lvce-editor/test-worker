import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-all-left'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/delete-all-left.txt`
  await FileSystem.writeFile(fileUri, 'one two\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 4)
  await Editor.deleteAllLeft()

  await Editor.shouldHaveText('two\n')
}
