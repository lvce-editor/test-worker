import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'main.save'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/save.txt`
  await FileSystem.writeFile(uri, 'initial text\n')
  await Main.openUri(uri)
  await Editor.setCursor(0, 7)
  await Editor.type(' draft')
  await FileSystem.shouldHaveFile(uri, 'initial text\n')

  await Main.save()

  await FileSystem.shouldHaveFile(uri, 'initial draft text\n')
}
