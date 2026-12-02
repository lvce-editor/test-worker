import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.sort-selected-lines'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'header\nzulu\nalpha\nbravo\nfooter')
  await Main.openUri(fileUri)

  await Editor.setSelections(new Uint32Array([1, 0, 3, 5]))
  await Editor.sortLinesAscending()

  await Editor.shouldHaveText('header\nalpha\nbravo\nzulu\nfooter')
}
