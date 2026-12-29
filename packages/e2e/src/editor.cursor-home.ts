import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.cursor-home'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/cursor-home.txt`
  await FileSystem.writeFile(fileUri, 'hello world\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 5)
  await Editor.cursorHome()

  await Editor.shouldHaveSelections(new Uint32Array([0, 0, 0, 0]))
}
