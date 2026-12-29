import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.cursor-end'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/cursor-end.txt`
  await FileSystem.writeFile(fileUri, 'hello world\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 2)
  await Editor.cursorEnd()

  await Editor.shouldHaveSelections(new Uint32Array([0, 11, 0, 11]))
}
