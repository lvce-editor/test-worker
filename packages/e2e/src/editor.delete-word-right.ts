import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-word-right'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/delete-word-right.txt`
  await FileSystem.writeFile(fileUri, 'alpha beta\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 0)
  await Editor.deleteWordRight()

  await Editor.shouldHaveText(' beta\n')
}
