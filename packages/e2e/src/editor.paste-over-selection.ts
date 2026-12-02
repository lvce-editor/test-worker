import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.paste-over-selection'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, 'start old end\n')
  await Main.openUri(fileUri)

  await Editor.setSelections(new Uint32Array([0, 6, 0, 9]))
  await Editor.pasteText('new\ntext')

  await Editor.shouldHaveText('start new\ntext end\n')
}
