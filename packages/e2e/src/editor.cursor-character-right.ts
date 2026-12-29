import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.cursor-character-right'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/cursor-right.txt`
  await FileSystem.writeFile(fileUri, 'abcdef\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 3)
  await Editor.cursorCharacterRight()

  await Editor.shouldHaveSelections(new Uint32Array([0, 4, 0, 4]))
}
