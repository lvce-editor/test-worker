import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'main.select-tab'

export const test: Test = async ({ Editor, FileSystem, Main, Workspace }) => {
  const workspaceUrl = await FileSystem.loadFixture(import.meta.resolve('../fixtures/workspace.basic'))
  await Workspace.setUri(workspaceUrl)
  await Main.openUri(`${workspaceUrl}/one.txt`)
  await Main.openUri(`${workspaceUrl}/two.txt`)
  await Editor.shouldHaveText('two\n')

  await Main.selectTab(0, 0)

  await Editor.shouldHaveText('one\n')
}
