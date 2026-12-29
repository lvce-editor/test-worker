import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.get-selections'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/get-selections.txt`
  await FileSystem.writeFile(fileUri, 'alpha\nbeta\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(1, 2)
  const selections = await Editor.getSelections()

  const expected = [1, 2, 1, 2]
  const matches = selections.length === expected.length && expected.every((value, index) => selections[index] === value)
  if (!matches) {
    throw new Error(`expected selections ${JSON.stringify(expected)} but was ${JSON.stringify([...selections])}`)
  }
}
