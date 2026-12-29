import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-word-left'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/delete-word-left.txt`
  await FileSystem.writeFile(fileUri, 'alpha beta\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 10)
  await Editor.deleteWordLeft()

  await Editor.shouldHaveText('alpha \n')
}
