import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.select-down'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/select-down.txt`
  await FileSystem.writeFile(fileUri, 'one\ntwo\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 1)
  await Editor.selectDown()

  await Editor.shouldHaveSelections(new Uint32Array([0, 1, 1, 1]))
}
