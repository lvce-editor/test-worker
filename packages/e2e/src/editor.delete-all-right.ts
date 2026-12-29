import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-all-right'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/delete-all-right.txt`
  await FileSystem.writeFile(fileUri, 'one two\nthree\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 4)
  await Editor.deleteAllRight()

  await Editor.shouldHaveText('one \nthree\n')
}
