import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.set-text'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/set-text.txt`
  await FileSystem.writeFile(fileUri, 'original\n')
  await Main.openUri(fileUri)

  await Editor.setText('replaced text')

  await Editor.shouldHaveText('replaced text')
}
