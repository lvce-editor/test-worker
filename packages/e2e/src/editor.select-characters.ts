import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.select-characters'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'first\nsecond')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 2)
  await Editor.selectCharacterRight()
  await Editor.shouldHaveSelections(new Uint32Array([0, 2, 0, 3]))

  await Editor.setCursor(0, 2)
  await Editor.selectCharacterLeft()
  await Editor.shouldHaveSelections(new Uint32Array([0, 2, 0, 1]))
}
