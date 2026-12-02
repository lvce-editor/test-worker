import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.copy-line-up'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'first\nsecond\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(1, 2)
  await Editor.copyLineUp()

  await Editor.shouldHaveText('first\nsecond\nsecond\n')
}
