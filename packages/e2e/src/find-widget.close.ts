import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'find-widget.close'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  const workspaceUrl = await Workspace.openTmpDir()
  const uri = `${workspaceUrl}/find.txt`
  await FileSystem.writeFile(uri, 'alpha beta')
  await Main.openUri(uri)
  await Editor.openFindWidget()

  const widget = Locator('.FindWidget')
  await expect(widget).toBeVisible()

  await FindWidget.close()

  await expect(widget).toBeHidden()
}
