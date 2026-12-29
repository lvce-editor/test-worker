import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.cursor-up'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/cursor-up.txt`
  await FileSystem.writeFile(fileUri, 'one\ntwo\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(1, 2)
  await Editor.cursorUp()

  await Editor.shouldHaveSelections(new Uint32Array([0, 2, 0, 2]))
}
