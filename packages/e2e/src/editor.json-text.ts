import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.json-text'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/editing.txt`
  await FileSystem.writeFile(fileUri, '{}\n')
  await Main.openUri(fileUri)

  await Editor.setJsonAsText({ language: 'TypeScript', tabs: 2 })

  await Editor.shouldHaveText('{\n  "language": "TypeScript",\n  "tabs": 2\n}\n')
  const result = await Editor.getTextAsJson<{ language: string; tabs: number }>()
  if (result.language !== 'TypeScript' || result.tabs !== 2) {
    throw new Error('Expected to read the language and tab size from the editor')
  }
}
