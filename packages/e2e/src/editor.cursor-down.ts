import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.cursor-down'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/cursor-down.txt`
  await FileSystem.writeFile(fileUri, 'one\ntwo\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 1)
  await Editor.cursorDown()

  await Editor.shouldHaveSelections(new Uint32Array([1, 1, 1, 1]))
}
