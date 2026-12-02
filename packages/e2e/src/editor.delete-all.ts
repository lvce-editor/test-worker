import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.delete-all'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'first\nsecond\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(1, 3)
  await Editor.deleteAll()

  await Editor.shouldHaveText('')
  await Editor.shouldHaveSelections(new Uint32Array([0, 0, 0, 0]))
}
