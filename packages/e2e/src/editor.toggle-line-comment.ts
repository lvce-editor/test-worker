import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'editor.toggle-line-comment'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const fileUri = `${workspaceUrl}/toggle-line-comment.js`
  await FileSystem.writeFile(fileUri, 'const value = 1\n')
  await Main.openUri(fileUri)

  await Editor.setCursor(0, 0)
  await Editor.toggleLineComment()

  await Editor.shouldHaveText('// const value = 1\n')
}
