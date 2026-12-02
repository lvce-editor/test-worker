import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-character-right'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'ab\ncd\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 2)
  await Editor.deleteCharacterRight()

  await Editor.shouldHaveText('abcd\n')
}
